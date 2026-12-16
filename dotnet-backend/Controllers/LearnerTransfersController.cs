using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using dotnet_backend.Models;
using Npgsql;

namespace dotnet_backend.Controllers;

[ApiController]
[Route("api/LearnerTransfers")]
[Authorize]
public class LearnerTransfersController : ControllerBase
{
    private const string PendingLearnerIndexName = "IX_LearnerTransfers_PendingLearner";
    private readonly ApplicationDbContext _context;

    public LearnerTransfersController(ApplicationDbContext context)
    {
        _context = context;
    }

    //0. To search for a Learner by uli
    [HttpGet("{uli}")]
    public async Task<IActionResult> GetUniqueLearner(string uli)
    {
        var learner = await _context.Learners.FirstOrDefaultAsync(l => l.uli == uli);
        if (learner == null) return NotFound();
        return Ok(learner);
    }

  //1. Create a Learner Transfer Request
    [HttpPost("CreateATransfer")]
    public async Task<ActionResult<LearnerTransferResponse>> Create(
        [FromBody] CreateLearnerTransferRequest request,
        CancellationToken cancellationToken)
    {
        var currentUser = await GetCurrentHoiAsync(cancellationToken);
        if (currentUser == null) return Unauthorized();
        if (currentUser.institutionId is not int destinationInstitutionId)
            return Conflict("The HOI account is not linked to an institution.");

        var destination = await _context.BasicEducations
            .SingleOrDefaultAsync(s => s.institutionId == destinationInstitutionId && s.isActive, cancellationToken);
        if (destination == null) return Conflict("The destination institution is not active.");

        var uli = request.Uli.Trim();
        var learner = await _context.Learners
            .SingleOrDefaultAsync(l => l.uli == uli && l.status == "active", cancellationToken);
        if (learner == null) return NotFound("No active learner was found with that ULI.");
        if (learner.institutionId == destinationInstitutionId)
            return Conflict("The learner is already enrolled at this institution.");

        var source = await _context.BasicEducations
            .SingleOrDefaultAsync(s => s.institutionId == learner.institutionId && s.isActive, cancellationToken);
        if (source == null) return Conflict("The learner's current institution is not active.");

       //TODO: Check if the source and destination are of the same level (Primary, JSS, SSS)
       //Done
        if (source.institutionLevel != destination.institutionLevel)
        {
            return BadRequest($"Transfer rejected. You cannot transfer a learner from a {source.institutionLevel} to a {destination.institutionLevel}. Transfers are only allowed within the same school level.");
        }

        var hasPendingRequest = await _context.LearnerTransfers
            .AnyAsync(t => t.learnerId == learner.learnerId && (t.status == "Pending" || t.awaitingAcceptance), cancellationToken);
        if (hasPendingRequest) return Conflict("A transfer request is already pending for this learner.");

        var transfer = new LearnerTransfer
        {
            learnerId = learner.learnerId,
            fromInstitutionId = source.institutionId,
            toInstitutionId = destination.institutionId,
            initiatedByUserId = currentUser.userId,
            requestComments = string.IsNullOrWhiteSpace(request.Comments) ? null : request.Comments.Trim()
        };

        _context.LearnerTransfers.Add(transfer);
        try
        {
            await _context.SaveChangesAsync(cancellationToken);
        }
        catch (DbUpdateException exception) when (IsPendingLearnerConflict(exception))
        {
            return Conflict("A transfer request is already pending for this learner.");
        }

        var response = await TransferResponseQuery(
                _context.LearnerTransfers.Where(t => t.transferId == transfer.transferId))
            .SingleAsync(cancellationToken);

        return CreatedAtAction(nameof(GetById), new { id = transfer.transferId }, response);
    }

//2. Get all incoming transfer requests for the current HOI's institution
    [HttpGet("Incoming")]
    public async Task<ActionResult<IReadOnlyList<LearnerTransferResponse>>> GetIncoming(
        [FromQuery] bool includeDecided, CancellationToken cancellationToken)
    {
        var currentUser = await GetCurrentHoiAsync(cancellationToken);
        if (currentUser == null) return Unauthorized();
        if (currentUser.institutionId is not int institutionId)
            return Conflict("The HOI account is not linked to an institution.");

        var transfers = await TransferResponseQuery(_context.LearnerTransfers
                .Where(t => t.fromInstitutionId == institutionId && (includeDecided || t.status == "Pending"))
                .OrderByDescending(t => t.requestedAt))
            .ToListAsync(cancellationToken);

        return Ok(transfers);
    }

 //3(a). See all requests send to other institutions by logged in HOI
    [HttpGet("Outgoing")]
    public async Task<ActionResult<IReadOnlyList<LearnerTransferResponse>>> GetOutgoing(
        CancellationToken cancellationToken)
    {
        var currentUser = await GetCurrentHoiAsync(cancellationToken);
        if (currentUser == null) return Unauthorized();
        if (currentUser.institutionId is not int institutionId)
            return Conflict("The HOI account is not linked to an institution.");

        var transfers = await TransferResponseQuery(_context.LearnerTransfers
                .Where(t => t.toInstitutionId == institutionId)
                .OrderByDescending(t => t.requestedAt))
            .ToListAsync(cancellationToken);

        return Ok(transfers);
    }

    //3(b). CDE and SCDE Dashboard to see all requests
    [HttpGet("Approvals/{id:int?}")]
    public async Task<IActionResult> GetApprovals(int? id, CancellationToken cancellationToken)
    {
        var official = await CurrentOfficial(cancellationToken);
        if (official == null) return Forbid();
        var transfers = VisibleTransfers(official).AsNoTracking();

        if (id.HasValue)
            transfers = transfers.Where(t => t.transferId == id.Value);

        var results = transfers.OrderByDescending(t => t.requestedAt)
            .ThenByDescending(t => t.transferId)
            .Select(t => new
            {
                requestId = t.transferId,
                t.learner.uli,
                learnerName = (t.learner.firstName + " " +
                    (t.learner.middleName == null || t.learner.middleName == "" ? "" : t.learner.middleName + " ") +
                    t.learner.lastName).Trim(),
                releasingSchool = t.fromInstitution.institutionName,
                requestedSchool = t.toInstitution.institutionName,
                releasingSchoolDetails = new
                {
                    t.fromInstitution.county, t.fromInstitution.subCounty, t.fromInstitution.institutionType
                },
                requestingSchoolDetails = new
                {
                    t.toInstitution.county, t.toInstitution.subCounty, t.toInstitution.institutionType
                },
                requestDate = t.requestedAt,
                t.status, t.requestComments, t.decisionComments, t.appealReason,
                t.awaitingAcceptance, t.acceptedAt, t.assignedToUserId,
                assignedTo = t.assignedToUser == null ? null : t.assignedToUser.fullName
            });

        if (!id.HasValue) return Ok(await results.ToListAsync(cancellationToken));
        var transfer = await results.SingleOrDefaultAsync(cancellationToken);
        if (transfer == null) return NotFound();
        var activities = await _context.Set<TransferActivity>().AsNoTracking()
            .Where(a => a.transferId == transfer.requestId)
            .OrderByDescending(a => a.activityId)
            .Select(a => new { a.action, a.note, a.createdAt, author = a.author.fullName })
            .ToListAsync(cancellationToken);
        var schoolPair = await transfers.Include(t => t.fromInstitution).Include(t => t.toInstitution)
            .SingleAsync(cancellationToken);
        var reviewers = await Reviewers(official, schoolPair)
            .OrderBy(u => u.fullName).Select(u => new { u.userId, u.fullName, u.role, u.county, u.subCounty })
            .ToListAsync(cancellationToken);
        return Ok(new { transfer, activities, reviewers });
    }

    private const string Cde = "County Director of Education (CDE)";
    private const string Scde = "Sub-County Director of Education (SCDE)";

    private async Task<User?> CurrentOfficial(CancellationToken ct)
    {
        if (!int.TryParse(User.FindFirstValue(ClaimTypes.NameIdentifier), out var id)) return null;
        var user = await _context.Users.AsNoTracking().SingleOrDefaultAsync(u =>
            u.userId == id && u.status == "active" && u.deletedAt == null, ct);
        if (user == null || string.IsNullOrWhiteSpace(user.county)) return null;
        return user.role == Cde || (user.role == Scde && !string.IsNullOrWhiteSpace(user.subCounty))
            ? user : null;
    }

    private IQueryable<LearnerTransfer> VisibleTransfers(User official)
    {
        var county = official.county.Trim().ToUpperInvariant();
        var sub = official.subCounty?.Trim().ToUpperInvariant();
        var countyWide = official.role == Cde;
        return _context.LearnerTransfers.Where(t =>
            (t.fromInstitution.county.Trim().ToUpper() == county &&
             (countyWide || t.fromInstitution.subCounty.Trim().ToUpper() == sub)) ||
            (t.toInstitution.county.Trim().ToUpper() == county &&
             (countyWide || t.toInstitution.subCounty.Trim().ToUpper() == sub)));
    }

    private IQueryable<User> Reviewers(User official, LearnerTransfer transfer)
    {
        var role = official.role == Cde ? Scde : Cde;
        var county = official.county.Trim().ToUpperInvariant();
        var from = transfer.fromInstitution;
        var to = transfer.toInstitution;
        var fromSub = from.county.Trim().ToUpperInvariant() == county ? from.subCounty.Trim().ToUpperInvariant() : "";
        var toSub = to.county.Trim().ToUpperInvariant() == county ? to.subCounty.Trim().ToUpperInvariant() : "";
        return _context.Users.AsNoTracking().Where(u => u.role == role && u.status == "active" &&
            u.deletedAt == null && u.county.Trim().ToUpper() == county &&
            (role == Cde || (u.subCounty.Trim() != "" &&
                (u.subCounty.Trim().ToUpper() == fromSub || u.subCounty.Trim().ToUpper() == toSub))));

    }

//4. View a specific transfer request
    [HttpGet("{id:int}")]
    public async Task<ActionResult<LearnerTransferResponse>> GetById(
        int id,
        CancellationToken cancellationToken)
    {
        var currentUser = await GetCurrentHoiAsync(cancellationToken);
        if (currentUser == null) return Unauthorized();
        if (currentUser.institutionId is not int institutionId)
            return Conflict("The HOI account is not linked to an institution.");

        var transfer = await TransferResponseQuery(_context.LearnerTransfers.Where(t => t.transferId == id))
            .SingleOrDefaultAsync(cancellationToken);
        if (transfer == null) return NotFound("Transfer request not found.");
        if (transfer.FromInstitutionId != institutionId && transfer.ToInstitutionId != institutionId)
            return Forbid();

        return Ok(transfer);
    }

    [HttpPost("{id:int}/Decision")]
    public Task<IActionResult> Decide(int id, ReviewLearnerTransferRequest request, CancellationToken ct) =>
        Review(id, ct, decision: request);

    [HttpPost("{id:int}/Comments")]
    public Task<IActionResult> Comment(int id, TransferNote request, CancellationToken ct) =>
        Review(id, ct, comment: request.Comments.Trim());

    [HttpPost("{id:int}/Assign")]
    public Task<IActionResult> Assign(int id, TransferAssignment request, CancellationToken ct) =>
        Review(id, ct, assignment: request);

    private async Task<IActionResult> Review(int id, CancellationToken ct,
        ReviewLearnerTransferRequest? decision = null, string? comment = null, TransferAssignment? assignment = null)
    {
        var official = await CurrentOfficial(ct);
        if (official == null) return Forbid();
        var transfer = await VisibleTransfers(official)
            .Include(t => t.fromInstitution).Include(t => t.toInstitution)
            .SingleOrDefaultAsync(t => t.transferId == id, ct);
        if (transfer == null) return NotFound();

        var entry = new TransferActivity { authorId = official.userId, action = "Comment", note = comment };
        if (decision != null || assignment != null)
        {
            if (transfer.status != "Pending") return Conflict("This request is already decided.");
        }
        if (assignment != null)
        {
            var reviewer = await Reviewers(official, transfer).SingleOrDefaultAsync(u => u.userId == assignment.UserId, ct);
            if (reviewer == null) return BadRequest("Choose an eligible director for this transfer.");
            transfer.assignedToUserId = reviewer.userId;
            entry.action = "Assigned";
            entry.note = reviewer.fullName;
        }
        else if (decision != null)
        {
            transfer.status = decision.Decision;
            transfer.awaitingAcceptance = decision.Decision == "Approved";
            transfer.decidedByUserId = official.userId;
            transfer.decidedAt = DateTimeOffset.UtcNow;
            transfer.decisionComments = decision.Comments?.Trim();
            entry.action = transfer.status;
            entry.note = transfer.decisionComments;
        }
        transfer.activities.Add(entry);
        return await SaveTransfer(transfer, ct);
    }

    [HttpPost("{id:int}/Appeal")]
    public Task<IActionResult> Appeal(int id, TransferNote request, CancellationToken ct) =>
        SchoolAction(id, request.Comments.Trim(), ct);

    [HttpPost("{id:int}/Accept")]
    public Task<IActionResult> Accept(int id, CancellationToken ct) => SchoolAction(id, null, ct);

    private async Task<IActionResult> SchoolAction(int id, string? appeal, CancellationToken cancellationToken)
    {
        var hoi = await GetCurrentHoiAsync(cancellationToken);
        if (hoi?.institutionId is not int schoolId) return Forbid();
        var transfer = await _context.LearnerTransfers.Include(t => t.learner)
            .SingleOrDefaultAsync(t => t.transferId == id, cancellationToken);
        if (transfer == null) return NotFound();
        if (appeal != null)
        {
            if (schoolId != transfer.toInstitutionId) return Forbid();
            if (transfer.status != "Rejected") return Conflict("Only rejected requests can be appealed.");
            if (transfer.learner.institutionId != transfer.fromInstitutionId)
                return Conflict("The learner has changed schools.");
            transfer.status = "Pending";
            transfer.appealReason = appeal;
            transfer.decidedByUserId = null;
            transfer.decidedAt = null;
            transfer.decisionComments = null;
        }
        else
        {
            if (schoolId != transfer.fromInstitutionId) return Forbid();
            if (transfer.status != "Approved" || !transfer.awaitingAcceptance)
                return Conflict("Only an outstanding approval can be accepted.");
            if (transfer.learner.institutionId != transfer.fromInstitutionId)
                return Conflict("The learner's current institution has changed since this request was created.");

            var destination = await _context.BasicEducations
                .SingleOrDefaultAsync(s => s.institutionId == transfer.toInstitutionId && s.isActive, cancellationToken);
            if (destination == null) return Conflict("The destination institution is no longer active.");

            transfer.learner.institutionId = destination.institutionId;
            transfer.learner.institutionName = destination.institutionName;
            transfer.learner.county = destination.county;
            transfer.learner.subCounty = destination.subCounty;
            transfer.learner.cluster = destination.cluster ?? "Unclassified";
            transfer.learner.status = "active";
            transfer.learner.updatedAt = DateTime.UtcNow.ToString("o");
            transfer.awaitingAcceptance = false;
            transfer.acceptedAt = DateTimeOffset.UtcNow;
        }
        transfer.activities.Add(new TransferActivity
        {
            authorId = hoi.userId, action = appeal == null ? "Accepted" : "Appealed", note = appeal
        });
        return await SaveTransfer(transfer, cancellationToken);
    }

    private async Task<IActionResult> SaveTransfer(LearnerTransfer transfer, CancellationToken ct)
    {
        try
        {
            await _context.SaveChangesAsync(ct);
        }
        catch (DbUpdateConcurrencyException)
        {
            return Conflict("The transfer changed. Refresh and try again.");
        }
        catch (DbUpdateException ex) when (IsPendingLearnerConflict(ex))
        {
            return Conflict("Another transfer is open for this learner.");
        }
        return Ok(await TransferResponseQuery(_context.LearnerTransfers.Where(t => t.transferId == transfer.transferId))
            .SingleAsync(ct));
    }

    //6. View a HOI. Debating if this is redundant or not because this is visible on Users part
    private async Task<User?> GetCurrentHoiAsync(CancellationToken cancellationToken)
    {
        if (!int.TryParse(User.FindFirstValue(ClaimTypes.NameIdentifier), out var userId))
            return null;

        return await _context.Users.SingleOrDefaultAsync(
            u => u.userId == userId &&
                 u.role == "Head of Institution (HOI)" &&
                 u.status == "active" &&
                 u.deletedAt == null,
            cancellationToken);
    }

    //7. Query Transer decision from database
    private static IQueryable<LearnerTransferResponse> TransferResponseQuery(IQueryable<LearnerTransfer> transfers) =>
        transfers
            .AsNoTracking()
            .Select(t => new LearnerTransferResponse(
                t.transferId,
                t.learnerId,
                t.learner.uli,
                t.learner.firstName,
                t.learner.middleName,
                t.learner.lastName,
                t.fromInstitutionId,
                t.fromInstitution.institutionName,
                t.toInstitutionId,
                t.toInstitution.institutionName,
                t.initiatedByUserId,
                t.initiatedByUser.fullName,
                t.requestedAt,
                t.status,
                t.decidedByUserId,
                t.decidedByUser == null ? null : t.decidedByUser.fullName,
                t.decidedAt,
                t.requestComments,
                t.decisionComments, t.awaitingAcceptance, t.acceptedAt, t.appealReason));

//8. See if there is a pending learner conflict when creating a transfer request. Not sure if this
//  is necessary but saw on StackOverflow such an exception helps with user account status conflict
    private static bool IsPendingLearnerConflict(DbUpdateException exception) =>
        exception.InnerException is PostgresException postgresException &&
        postgresException.SqlState == PostgresErrorCodes.UniqueViolation &&
        postgresException.ConstraintName == PendingLearnerIndexName;
}

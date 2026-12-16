using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using dotnet_backend.Models;
using Npgsql;

namespace dotnet_backend.Controllers;

[ApiController]
[Route("api/LearnerTransfers")]
//[Authorize(Roles = "Head of Institution (HOI)")]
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
            .AnyAsync(t => t.learnerId == learner.learnerId && t.status == "Pending", cancellationToken);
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
    [Authorize]
    [HttpGet("Approvals/{id:int?}")]
    public async Task<IActionResult> GetApprovals(int? id, CancellationToken cancellationToken)
    {
        if (!int.TryParse(User.FindFirstValue(ClaimTypes.NameIdentifier), out var userId))
            return Unauthorized();

        var official = await _context.Users.AsNoTracking()
            .Where(u => u.userId == userId && u.status == "active" && u.deletedAt == null)
            .Select(u => new { u.role, u.county, u.subCounty })
            .SingleOrDefaultAsync(cancellationToken);
        if (official == null || string.IsNullOrWhiteSpace(official.county))
            return Forbid();

        var county = official.county.Trim().ToUpperInvariant();
        var transfers = _context.LearnerTransfers.AsNoTracking();
        if (official.role == "County Director of Education (CDE)")
        {
            transfers = transfers.Where(t =>
                t.fromInstitution.county.Trim().ToUpper() == county ||
                t.toInstitution.county.Trim().ToUpper() == county);
        }
        else if (official.role == "Sub-County Director of Education (SCDE)" &&
                 !string.IsNullOrWhiteSpace(official.subCounty))
        {
            var subCounty = official.subCounty.Trim().ToUpperInvariant();
            transfers = transfers.Where(t =>
                (t.fromInstitution.county.Trim().ToUpper() == county &&
                 t.fromInstitution.subCounty.Trim().ToUpper() == subCounty) ||
                (t.toInstitution.county.Trim().ToUpper() == county &&
                 t.toInstitution.subCounty.Trim().ToUpper() == subCounty));
        }
        else return Forbid();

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
                t.status, t.requestComments, t.decisionComments
            });

        if (!id.HasValue) return Ok(await results.ToListAsync(cancellationToken));
        var transfer = await results.SingleOrDefaultAsync(cancellationToken);
        return transfer == null ? NotFound() : Ok(transfer);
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

//5. See final decision (Approval/Rejection) on a transfer request and update the learner's institution if approved
    [HttpPost("{id:int}/Decision")]
    public async Task<ActionResult<LearnerTransferResponse>> Decide(
        int id,
        [FromBody] ReviewLearnerTransferRequest request,
        CancellationToken cancellationToken)
    {
        var currentUser = await GetCurrentHoiAsync(cancellationToken);
        if (currentUser == null) return Unauthorized();
        if (currentUser.institutionId is not int institutionId)
            return Conflict("The HOI account is not linked to an institution.");

        var transfer = await _context.LearnerTransfers
            .Include(t => t.learner)
            .SingleOrDefaultAsync(t => t.transferId == id, cancellationToken);
        if (transfer == null) return NotFound("Transfer request not found.");
        if (transfer.fromInstitutionId != institutionId) return Forbid();
        if (transfer.status != "Pending") return Conflict("This transfer request has already been decided.");

        var approved = request.Decision == "Approved";
        if (approved)
        {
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
        }

        transfer.status = approved ? "Approved" : "Rejected";
        transfer.decidedByUserId = currentUser.userId;
        transfer.decidedAt = DateTimeOffset.UtcNow;
        transfer.decisionComments = string.IsNullOrWhiteSpace(request.Comments) ? null : request.Comments.Trim();

        try
        {
            await _context.SaveChangesAsync(cancellationToken);
        }
        catch (DbUpdateConcurrencyException)
        {
            return Conflict("This transfer request has already been decided.");
        }

        var response = await TransferResponseQuery(
                _context.LearnerTransfers.Where(t => t.transferId == transfer.transferId))
            .SingleAsync(cancellationToken);

        return Ok(response);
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
                t.decisionComments));

//8. See if there is a pending learner conflict when creating a transfer request. Not sure if this
//  is necessary but saw on StackOverflow such an exception helps with user account status conflict
    private static bool IsPendingLearnerConflict(DbUpdateException exception) =>
        exception.InnerException is PostgresException postgresException &&
        postgresException.SqlState == PostgresErrorCodes.UniqueViolation &&
        postgresException.ConstraintName == PendingLearnerIndexName;
}

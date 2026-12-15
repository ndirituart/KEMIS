using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using dotnet_backend.Models;
using dotnet_backend.Services;
using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;

namespace dotnet_backend.Controllers;

[ApiController]
[Route("api/Learners")]
public class LearnersController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public LearnersController(ApplicationDbContext context)
    {
        _context = context;
    }

    // 1. CREATE LEARNER (Auto-fills School Data by Fetching from the logged in school)
    [HttpPost("CreateALearner")]
    public async Task<IActionResult> CreateLearner([FromForm] CreateLearnerRequest req)
    {
        if (req == null) return BadRequest("Invalid data.");

        // 1. Fetch the school
        var school = await _context.BasicEducations.FindAsync(req.institutionId);
        if (school == null) return NotFound("Institution not found.");

        // 2. Setup Upload Folder
        var uploadsFolder = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "uploads", "learners");
        if (!Directory.Exists(uploadsFolder)) Directory.CreateDirectory(uploadsFolder);

        // 3. Helper to save files
        async Task<string?> SaveFile(IFormFile? file)
        {
            if (file == null || file.Length == 0) return null;
            var uniqueName = Guid.NewGuid().ToString() + "_" + file.FileName;
            var filePath = Path.Combine(uploadsFolder, uniqueName);
            using (var stream = new FileStream(filePath, FileMode.Create))
            {
                await file.CopyToAsync(stream);
            }
            return $"/uploads/Learners/{uniqueName}";
        }

        // 4. Save Files. The Controller takes the DTO, saves the files to the server, 
        // takes the file paths, and maps everything into the Learner entity.
        var photoUrl = await SaveFile(req.studentPhoto);
        var certUrl = await SaveFile(req.studentBirthCert);
        var parentIdUrl = await SaveFile(req.parentIdFile);

        // 5. Map to Database Entity
        var learner = new Learner
        {
            institutionId = req.institutionId,
            institutionName = school.institutionName,
            county = school.county,
            subCounty = school.subCounty,
            cluster = school.cluster ?? "Unclassified",
            
            firstName = req.firstName,
            middleName = req.middleName,
            lastName = req.lastName,
            knecAssessmentNumber = req.knecAssessmentNumber,
            countyOfBirth = req.countyOfBirth,
            subCountyOfBirth = req.subCountyOfBirth,
            locationOfBirth = req.locationOfBirth,
            learnerInterest = req.learnerInterest,
            medicalCondition = req.medicalCondition,
            religion = req.religion,
            gender = req.gender,
            dateOfBirth = req.dateOfBirth,
            isOrphan = req.isOrphan,
            isSne = req.isSne,
            nationality = req.nationality,
            identificationDocumentType = req.identificationDocumentType,
            birthCertificateNumber = req.birthCertificateNumber,
            grade = req.grade,
            
            parentFirstName = req.parentFirstName,
            parentLastName = req.parentLastName,
            parentRelationship = req.parentRelationship,
            parentNationalId = req.parentNationalId,
            parentMobileNo = req.parentMobileNo,
            parentEmailId = req.parentEmailId,

            // Save File URLs
            studentPhotoUrl = photoUrl,
            studentBirthCertUrl = certUrl,
            parentIdUrl = parentIdUrl,

            uli = GenerateUniqueLearnerIdentifier(req.isSne),
            createdAt = DateTime.UtcNow.ToString("o"),
            status = "active"
        };

        _context.Learners.Add(learner);
        await _context.SaveChangesAsync();

        return Ok(new { message = "Learner created successfully!", learner });
    }

    private static string GenerateUniqueLearnerIdentifier(bool isSne)
    {
        string typeCode = isSne ? "SPE" : "REG";
        return $"KEN-{typeCode}-{Guid.NewGuid():N}";
    }

  // 2(a) GET: api/Learners/{id}
  [HttpGet("{id:int}")]
  public async Task<IActionResult> GetLearner(int id)
  {
    var learner = await _context.Learners.FindAsync(id);
    if (learner == null) return NotFound();
    return Ok(learner);
  }

  //2(b). GET a Learner by uli for Transfer
  [HttpGet("uli/{uli}")]
  public async Task<IActionResult> GetUniqueLearner(string uli)
  {
    var learner = await _context.Learners.FirstOrDefaultAsync(l => l.uli == uli);
    if (learner == null) return NotFound();
    return Ok(learner);
  }



  // 3. UPDATE DETAILS
  [HttpPut("update/{id:int}")]
  public async Task<IActionResult> UpdateLearner(int id, [FromBody] Learner updateData)
  {
    var learner = await _context.Learners.FindAsync(id);
    if (learner == null) return NotFound("Learner not found.");

    // Update ONLY personal information as requested (No Guardian updates)
    if (!string.IsNullOrWhiteSpace(updateData.firstName)) learner.firstName = updateData.firstName;
    if (!string.IsNullOrWhiteSpace(updateData.middleName)) learner.middleName = updateData.middleName;
    if (!string.IsNullOrWhiteSpace(updateData.lastName)) learner.lastName = updateData.lastName;
    if (!string.IsNullOrWhiteSpace(updateData.grade)) learner.grade = updateData.grade;
    if (!string.IsNullOrWhiteSpace(updateData.gender)) learner.gender = updateData.gender;
    if (!string.IsNullOrWhiteSpace(updateData.dateOfBirth)) learner.dateOfBirth = updateData.dateOfBirth;
    if (!string.IsNullOrWhiteSpace(updateData.countyOfBirth)) learner.countyOfBirth = updateData.countyOfBirth;
    if (!string.IsNullOrWhiteSpace(updateData.subCountyOfBirth)) learner.subCountyOfBirth = updateData.subCountyOfBirth;
    if (!string.IsNullOrWhiteSpace(updateData.learnerInterest)) learner.learnerInterest = updateData.learnerInterest;
    if (!string.IsNullOrWhiteSpace(updateData.medicalCondition)) learner.medicalCondition = updateData.medicalCondition;
    if (!string.IsNullOrWhiteSpace(updateData.religion)) learner.religion = updateData.religion;
    if (!string.IsNullOrWhiteSpace(updateData.identificationDocumentType)) learner.identificationDocumentType = updateData.identificationDocumentType;
    if (!string.IsNullOrWhiteSpace(updateData.birthCertificateNumber)) learner.birthCertificateNumber = updateData.birthCertificateNumber;
    if (!string.IsNullOrWhiteSpace(updateData.boardingStatus)) learner.boardingStatus = updateData.boardingStatus;

    // TO-DO: If they are 18+ and change to an ID, update these:
    if (!string.IsNullOrWhiteSpace(updateData.nationality)) learner.nationality = updateData.nationality;

    learner.updatedAt = DateTime.UtcNow.ToString("o");
    await _context.SaveChangesAsync();

    return Ok(new { message = "Learner updated successfully", learner });
  }

  // TRANSFER SCHOOL (Updates Classification) 
  //Moved to a new file, model, controller and table
  // [HttpPut("Transfer/{id:int}")]
  // public async Task<IActionResult> TransferLearner(int id, [FromQuery] int newInstitutionId)
  // {
  //     var learner = await _context.Learners.FindAsync(id);
  //     if (learner == null) return NotFound("Learner not found.");

  //     var newSchool = await _context.BasicEducations.FindAsync(newInstitutionId);
  //     if (newSchool == null) return NotFound("New institution not found.");

  //     // Update the school and re-classify the learner automatically!
  //     learner.institutionId = newSchool.institutionId;
  //     learner.institutionName = newSchool.institutionName;
  //     learner.county = newSchool.county;
  //     learner.subCounty = newSchool.subCounty;
  //     learner.cluster = newSchool.cluster ?? "Unclassified";

  //     learner.status = "transferred"; 
  //     learner.updatedAt = DateTime.UtcNow.ToString("o");

  //     await _context.SaveChangesAsync();
  //     return Ok(new { message = $"Successfully transferred to {newSchool.institutionName}.", learner });
  // }


  //4. DEACTIVATE LEARNER (Mark as Inactive instead of deleting, allows auditing)
  [HttpPut("Deactivate/{id:int}")]
  public async Task<IActionResult> DeactivateLearner(int id)
  {
    var learner = await _context.Learners.FindAsync(id);
    if (learner == null) return NotFound("Learner not found.");

    learner.status = "inactive";
    learner.updatedAt = DateTime.UtcNow.ToString("o");

    await _context.SaveChangesAsync();
    return Ok(new { message = "Learner has been marked as inactive.", learner });
  }


    // 5. DASHBOARD QUERIES (Filtered by Role)
    
        // ==========================================
    // DASHBOARD ENDPOINTS FOR PRINCIPAL (HOI)
    // ==========================================
    //5 (a). Get ALL Learners in a School
        [HttpGet("institution/{institutionId:int}")]
    public async Task<IActionResult> GetByInstitution(int institutionId)
    {
        var learners = await _context.Learners
            .Where(l => l.institutionId == institutionId && l.status == "active")
            .ToListAsync();
        return Ok(learners);
    }
    
    // 5(b). Gender Distribution (Boys vs Girls)
    [HttpGet("institution/{institutionId:int}/gender-stats")]
    public async Task<IActionResult> GetGenderStats(int institutionId)
    {
        var learners = await _context.Learners
            .Where(l => l.institutionId == institutionId && l.status == "active")
            .ToListAsync();

        var boys = learners.Count(l => l.gender?.ToLower() == "male");
        var girls = learners.Count(l => l.gender?.ToLower() == "female");
        var total = boys + girls;

        // Prevent division by zero
        var boysPercentage = total > 0 ? Math.Round((double)boys / total * 100, 1) : 0;
        var girlsPercentage = total > 0 ? Math.Round((double)girls / total * 100, 1) : 0;

        return Ok(new
        {
            totalLearners = total,
            boys = boys,
            girls = girls,
            boysPercentage = boysPercentage,
            girlsPercentage = girlsPercentage
        });
    }

  //5(c). Learners per Grade
  [HttpGet("institution/{institutionId:int}/by-grade")]
  public async Task<IActionResult> GetLearnersPerGrade(int institutionId)
  {
    var gradeStats = await _context.Learners
        .Where(l => l.institutionId == institutionId && l.status == "active")
        .GroupBy(l => l.grade)
        .Select(g => new
        {
          Grade = g.Key ?? "Unassigned",
          Count = g.Count()
        })
        .OrderBy(g => g.Grade) // Sort alphabetically or create a custom sort logic for PP1, PP2, Grade 1-12
        .ToListAsync();

    return Ok(gradeStats);
  }

    //5(d). Get Learners by Grade (Filtered)
    [HttpGet("institution/{institutionId:int}/grade/{gradeName}")]
    public async Task<IActionResult> GetLearnersByGrade(int institutionId, string gradeName)
    {
        var query = _context.Learners
            .Where(l => l.institutionId == institutionId && l.status == "active");

        // If a specific grade is selected, filter by it
        if (gradeName != "All")
        {
            query = query.Where(l => l.grade == gradeName);
        }

        var learners = await query.ToListAsync();
        return Ok(learners);
    }

    // 5(e). Orphan Learners
    [HttpGet("institution/{institutionId:int}/orphans")]
    public async Task<IActionResult> GetOrphanLearners(int institutionId, [FromQuery] string? grade, [FromQuery] string? gender)
    {
        var query = _context.Learners
            .Where(l => l.institutionId == institutionId && l.status == "active" && l.isOrphan == true);

        if (!string.IsNullOrEmpty(grade) && grade != "All")
            query = query.Where(l => l.grade == grade);
            
        if (!string.IsNullOrEmpty(gender) && gender != "All")
            query = query.Where(l => l.gender == gender);

        var learners = await query.ToListAsync();
        return Ok(learners);
    }

    // 5(f). Special Education Learners (SNE)
    [HttpGet("institution/{institutionId:int}/sne")]
    public async Task<IActionResult> GetSneLearners(int institutionId, [FromQuery] string? grade)
    {
        var query = _context.Learners
            .Where(l => l.institutionId == institutionId && l.status == "active" && l.isSne == true);

        if (!string.IsNullOrEmpty(grade) && grade != "All")
            query = query.Where(l => l.grade == grade);

        var learners = await query.ToListAsync();
        return Ok(learners);
    }

    // 5(g). Inactive Learners
    [HttpGet("institution/{institutionId:int}/inactive")]
    public async Task<IActionResult> GetInactiveLearners(int institutionId, [FromQuery] string? grade, [FromQuery] string? gender)
    {
        // Notice we are looking for status = "inactive" here
        var query = _context.Learners
            .Where(l => l.institutionId == institutionId && l.status.ToLower() == "inactive");

        if (!string.IsNullOrEmpty(grade) && grade != "All")
            query = query.Where(l => l.grade == grade);

        if (!string.IsNullOrEmpty(gender) && gender != "All")
            query = query.Where(l => l.gender == gender);

        var learners = await query.ToListAsync();
        return Ok(learners);
    }

    //5(h). Get by County (CDE)
    [HttpGet("county/{county}")]
    public async Task<IActionResult> GetByCounty(string county, [FromQuery] bool report = false)
    {
        var query = _context.Learners
            .Where(l => l.county == county && l.status == "active");
        return report ? await LearnerReport(query, HttpContext.RequestAborted) : Ok(await query.ToListAsync());
    }

    // 5(i). Get by SubCounty (SCDE)
    [HttpGet("subCounty/{subCounty}")]
    public async Task<IActionResult> GetBySubCounty(string subCounty, [FromQuery] bool report = false)
    {
        //Using "contains" in case tat is why the dashboard on UI fails, mayebe it gets 
        // spaces or other characters, so let me use "contains" to be more flexible
        var learners = await _context.Learners
        .Where(l => l.subCounty.ToLower().Contains(subCounty.ToLower()) && l.status == "active")
        .ToListAsync();
        return Ok(learners);
      }

    // [Authorize(Roles = "Sub-County Director of Education (SCDE)")]
    [HttpGet("subCounty/{subCountyName}/orphans")]
    public async Task<IActionResult> GetOrphansBySubCounty(
        string subCountyName, [FromServices] InstitutionWorkflowService workflow, CancellationToken ct)
    {
        if (!int.TryParse(User.FindFirstValue(ClaimTypes.NameIdentifier), out var userId))
            return Unauthorized();

        var profile = await workflow.GetScdeProfileAsync(userId, ct);
        if (profile == null || !string.Equals(profile.subCounty.Trim(), subCountyName.Trim(),
                StringComparison.OrdinalIgnoreCase))
            return Forbid();

        var county = profile.county.Trim().ToLowerInvariant();
        var subCounty = profile.subCounty.Trim().ToLowerInvariant();
        var query = _context.Learners.Where(l => l.isOrphan && l.status == "active"
            && l.county.Trim().ToLower() == county && l.subCounty.Trim().ToLower() == subCounty);
        var rows = await query.OrderBy(l => l.learnerId)
            .Select(l => new
            {
                l.learnerId, l.uli, l.institutionName, l.firstName, l.lastName, l.grade, l.gender,
                l.parentRelationship, l.parentFirstName, l.parentLastName,
                parentMobileNumber = l.parentMobileNo, l.parentEmailId, l.status, l.createdAt
            }).ToListAsync(ct);
        return Ok(rows);
    }

    private async Task<IActionResult> LearnerReport(IQueryable<Learner> query, CancellationToken ct)
    {
        var rows = await (
            from l in query
            join institution in _context.BasicEducations on l.institutionId equals institution.institutionId into schools
            from school in schools.DefaultIfEmpty()
            orderby l.learnerId
            select new
            {
                l.learnerId, l.uli, l.knecAssessmentNumber, l.firstName, l.middleName, l.lastName,
                l.institutionName, l.cluster, l.grade, l.gender, l.isSne, l.assistiveDeviceType,
                l.dateOfBirth, l.createdAt, l.subCounty,
                institutionLevel = school == null ? l.educationLevel : school.institutionLevel,
                constituency = school == null ? null : school.constituency
            }).ToListAsync(ct);
        return Ok(rows);
    }

    //5(j).  Get by Cluster
    [HttpGet("cluster/{clusterName}")]
    public async Task<IActionResult> GetByCluster(string clusterName)
    {
        var learners = await _context.Learners
            .Where(l => l.cluster != null && l.cluster.ToLower() == clusterName.ToLower() && l.status == "active")
            .ToListAsync();

        return Ok(learners);
    }

        // 5(k). Get by Cluster and County (For CDE Dashboard)
    [HttpGet("cluster/county/{countyName}")]
    public async Task<IActionResult> GetByClusterAndCounty(string countyName, [FromQuery] string clusterName, [FromQuery] bool report = false)
    {
        var query = _context.Learners
            .Where(l => l.county != null && l.county.ToLower() == countyName.ToLower() 
                     && l.cluster != null && l.cluster.ToLower() == clusterName.ToLower() 
                     && l.status == "active");
        return report ? await LearnerReport(query, HttpContext.RequestAborted) : Ok(await query.ToListAsync());
    }

    // 5(l). Get by Cluster and SubCounty (For SCDE Dashboard)
    [HttpGet("cluster/subcounty/{subCountyName}")]
    public async Task<IActionResult> GetByClusterAndSubCounty(string subCountyName, [FromQuery] string clusterName, [FromQuery] bool report = false)
    {
        var query = _context.Learners
            .Where(l => l.subCounty != null && l.subCounty.ToLower() == subCountyName.ToLower() 
                     && l.cluster != null && l.cluster.ToLower() == clusterName.ToLower() 
                     && l.status == "active");
        return report ? await LearnerReport(query, HttpContext.RequestAborted) : Ok(await query.ToListAsync());
    }
}

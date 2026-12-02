using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using dotnet_backend.Models;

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
    public async Task<IActionResult> CreateLearner([FromBody] Learner learner)
    {
        if (learner == null) return BadRequest("Invalid data.");

        // 1. Fetch the school to get its details
        var school = await _context.BasicEducations.FindAsync(learner.institutionId);
        if (school == null) return NotFound("Institution not found.");

        // 2. Automatically classify the learner based on the school
        learner.institutionName = school.institutionName;
        learner.county = school.county;
        learner.subCounty = school.subCounty;
        learner.cluster = school.cluster ?? "Unclassified";

        // 3. Generate the ULI
        learner.uli = await GenerateUniqueLearnerIdentifier(learner.isSne);
        
        // 4. Set defaults
        learner.createdAt = DateTime.UtcNow.ToString("o");
        learner.status = "active";

        _context.Learners.Add(learner);
        await _context.SaveChangesAsync();

        return Ok(new { message = "Learner created and classified successfully!", learner });
    }

        [HttpPost("CreateALearner")]
    public async Task<IActionResult> CreateLearner([FromForm] CreateLearnerRequest req)
    {
        if (req == null) return BadRequest("Invalid data.");

        var school = await _context.BasicEducations.FindAsync(req.institutionId);
        if (school == null) return NotFound("Institution not found.");

        // 1. Setup Upload Folder
        var uploadsFolder = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "uploads", "learners");
        if (!Directory.Exists(uploadsFolder)) Directory.CreateDirectory(uploadsFolder);

        // 2. Helper function to save files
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

        // 3. Save the files and get their paths
        var photoUrl = await SaveFile(req.studentPhoto);
        var certUrl = await SaveFile(req.studentBirthCert);
        var parentIdUrl = await SaveFile(req.parentIdFile);

        // 4. Map the Request to the actual Database Model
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
            gender = req.gender,
            dateOfBirth = req.dateOfBirth,
            isOrphan = req.isOrphan,
            isSne = req.isSne,
            grade = req.grade,
            identificationDocumentType = req.identificationDocumentType,
            birthCertificateNumber = req.birthCertificateNumber,
            
            parentFirstName = req.parentFirstName,
            parentLastName = req.parentLastName,
            parentRelationship = req.parentRelationship,
            parentNationalId = req.parentNationalId,
            parentMobileNo = req.parentMobileNo,
            parentEmailId = req.parentEmailId,

            // 🔥 Save File URLs
            studentPhotoUrl = photoUrl,
            studentBirthCertUrl = certUrl,
            parentIdUrl = parentIdUrl,

            uli = await GenerateUniqueLearnerIdentifier(req.isSne),
            createdAt = DateTime.UtcNow.ToString("o"),
            status = "active"
        };

        _context.Learners.Add(learner);
        await _context.SaveChangesAsync();

        return Ok(new { message = "Learner created successfully!", learner });
    }

    //Generate ULI
    private async Task<string> GenerateUniqueLearnerIdentifier(bool isSne)
    {
        string typeCode = isSne ? "SPE" : "REG"; //special students 
        const string chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
        var random = new Random();
        string randomChars = new string(Enumerable.Repeat(chars, 3)
            .Select(s => s[random.Next(s.Length)]).ToArray());

        // Get the max ID to ensure a unique sequence
        int maxId = await _context.Learners.AnyAsync() ? await _context.Learners.MaxAsync(l => l.learnerId) : 0;
        string sequence = (maxId + 1).ToString("D3");

        return $"KEN-{typeCode}-{randomChars}-{sequence}";
    }

    // GET: api/Learners/{id}
    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetLearner(int id)
    {
        var learner = await _context.Learners.FindAsync(id);
        if (learner == null) return NotFound();
        return Ok(learner);
    }


    // 2. UPDATE DETAILS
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

    // 3. TRANSFER SCHOOL (Updates Classification)
    [HttpPut("Transfer/{id:int}")]
    public async Task<IActionResult> TransferLearner(int id, [FromQuery] int newInstitutionId)
    {
        var learner = await _context.Learners.FindAsync(id);
        if (learner == null) return NotFound("Learner not found.");

        var newSchool = await _context.BasicEducations.FindAsync(newInstitutionId);
        if (newSchool == null) return NotFound("New institution not found.");

        // Update the school and re-classify the learner automatically!
        learner.institutionId = newSchool.institutionId;
        learner.institutionName = newSchool.institutionName;
        learner.county = newSchool.county;
        learner.subCounty = newSchool.subCounty;
        learner.cluster = newSchool.cluster ?? "Unclassified";
        
        learner.status = "transferred"; 
        learner.updatedAt = DateTime.UtcNow.ToString("o");

        await _context.SaveChangesAsync();
        return Ok(new { message = $"Successfully transferred to {newSchool.institutionName}.", learner });
    }

    // 4. DEACTIVATE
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
    
    // Get by School (HOI)
    [HttpGet("institution/{institutionId:int}")]
    public async Task<IActionResult> GetByInstitution(int institutionId)
    {
        var learners = await _context.Learners
            .Where(l => l.institutionId == institutionId && l.status == "active")
            .ToListAsync();
        return Ok(learners);
    }

    // Get by County (CDE)
    [HttpGet("county/{county}")]
    public async Task<IActionResult> GetByCounty(string county)
    {
        var learners = await _context.Learners
            .Where(l => l.county == county && l.status == "active")
            .ToListAsync();
        return Ok(learners);
    }

    // Get by SubCounty (SCDE)
    [HttpGet("subCounty/{subCounty}")]
    public async Task<IActionResult> GetBySubCounty(string subCounty)
    {
        var learners = await _context.Learners
            .Where(l => l.subCounty == subCounty && l.status == "active")
            .ToListAsync();
        return Ok(learners);
    }

        // Get by Cluster
    [HttpGet("cluster/{clusterName}")]
    public async Task<IActionResult> GetByCluster(string clusterName)
    {
        var learners = await _context.Learners
            .Where(l => l.cluster != null && l.cluster.ToLower() == clusterName.ToLower() && l.status == "active")
            .ToListAsync();

        return Ok(learners);
    }

        // 1. Get by Cluster and County (For CDE Dashboard)
    [HttpGet("cluster/county/{countyName}")]
    public async Task<IActionResult> GetByClusterAndCounty(string countyName, [FromQuery] string clusterName)
    {
        var learners = await _context.Learners
            .Where(l => l.county != null && l.county.ToLower() == countyName.ToLower() 
                     && l.cluster != null && l.cluster.ToLower() == clusterName.ToLower() 
                     && l.status == "active")
            .ToListAsync();

        return Ok(learners);
    }

    // 2. Get by Cluster and SubCounty (For SCDE Dashboard)
    [HttpGet("cluster/subcounty/{subCountyName}")]
    public async Task<IActionResult> GetByClusterAndSubCounty(string subCountyName, [FromQuery] string clusterName)
    {
        var learners = await _context.Learners
            .Where(l => l.subCounty != null && l.subCounty.ToLower() == subCountyName.ToLower() 
                     && l.cluster != null && l.cluster.ToLower() == clusterName.ToLower() 
                     && l.status == "active")
            .ToListAsync();

        return Ok(learners);
    }
}
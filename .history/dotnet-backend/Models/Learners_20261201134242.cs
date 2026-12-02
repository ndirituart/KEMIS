using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace dotnet_backend.Models;

[Table("Learners")]
public class Learner
{
    [Key]
    // [DatabaseGenerated(DatabaseGeneratedOption.None)] 
    // public int learnerId { get; set; }
    public int learnerId { get; set; }
    
    public int institutionId { get; set; }
    public string institutionName { get; set; } = string.Empty;
    public string? cluster {get; set;} // The ? makes it nullable //later for classification
    public string county {get; set;} = string.Empty; //later for CDE access
    public string subCounty {get; set;} = string.Empty; //later for SCDE access
    public string uli { get; set; } = string.Empty;
    
    // (A) Personal Details
    public string firstName { get; set; } = string.Empty;
    public string? middleName { get; set; }
    public string lastName { get; set; } = string.Empty;
    public string? countryOfResidence { get; set; }
    public string? countyOfBirth { get; set; }
    public string? subCountyOfBirth { get; set; }
    public string? locationOfBirth { get; set; }
    public string? knecAssessmentNumber { get; set; }
    public string? learnerInterest { get; set; }
    public string? medicalCondition { get; set; }
    public string? religion { get; set; }
    public string? educationLevel { get; set; }
    
    // Biographical Info
    public string? gender { get; set; }
    public string? dateOfBirth { get; set; }
    public bool isOrphan { get; set; } = false;
    public bool isSne { get; set; } = false;
    public string? nationality { get; set; } = "Kenyan";
    public string? citizenshipStatus { get; set; }
    public string? identificationDocumentType { get; set; }
    public string? birthCertificateNumber { get; set; }
    public string? grade { get; set; }
    public string? boardingStatus { get; set; }
    
    // Assistive Devices
    public string? assistiveDeviceRequired { get; set; }
    public string? assistiveDeviceName { get; set; }
    public string? assistiveDeviceType { get; set; }
    
    // (B) Parent/Guardian Details
    public string? parentFirstName { get; set; }
    public string? parentMiddleName { get; set; }
    public string? parentLastName { get; set; }
    public string? parentRelationship { get; set; }
    public string? parentIdType { get; set; }
    public string? parentNationalId { get; set; }
    public string? parentCountry { get; set; }
    public string? parentMobileNo { get; set; }
    public string? parentEmailId { get; set; }

    // File Paths (Stored in Database)
    //  Difference between the files and stored URLs
    public string? studentPhotoUrl { get; set; }
    public string? studentBirthCertUrl { get; set; }
    public string? parentIdUrl { get; set; }
    
    // Auditing & Status
    [AllowedValues("active", "inactive", "transferred")]
    public string status { get; set; } = "active";
    public string createdAt { get; set; } = DateTime.UtcNow.ToString("o");
    public string? updatedAt { get; set; }
    public string? deletedAt { get; set; }
}
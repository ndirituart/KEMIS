using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace dotnet_backend.Models;

[Table("LearnerTransfers")]
public class LearnerTransfer
{
    [Key]
    public int transferId { get; set; }
        public int learnerId { get; set; }
    public Learner learner { get; set; } = null!;

    public int fromInstitutionId { get; set; }
    public BasicEducation fromInstitution { get; set; } = null!;

    public int toInstitutionId { get; set; }
    public BasicEducation toInstitution { get; set; } = null!;

    public int initiatedByUserId { get; set; }
    public User initiatedByUser { get; set; } = null!;

    public DateTimeOffset requestedAt { get; set; } = DateTimeOffset.UtcNow;

    [Required]
    [MaxLength(20)]
    [AllowedValues("Pending", "Approved", "Rejected")]
    public string status { get; set; } = "Pending";

    public int? decidedByUserId { get; set; }
    public User? decidedByUser { get; set; }
    public DateTimeOffset? decidedAt { get; set; }

    [MaxLength(2000)]
    public string? requestComments { get; set; }

    [MaxLength(2000)]
    public string? decisionComments { get; set; }
}


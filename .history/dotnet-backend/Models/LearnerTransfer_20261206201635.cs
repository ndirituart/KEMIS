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

/// <summary>Data for initiating a learner transfer using the learner's ULI.</summary>
public sealed record CreateLearnerTransferRequest
{
    /// <summary>The ULI of the learner to transfer.</summary>
    [Required]
    [MaxLength(50)]
    public required string Uli { get; init; }

    /// <summary>Optional note from the requesting institution.</summary>
    [MaxLength(2000)]
    public string? Comments { get; init; }
}

/// <summary>Decision and optional note from the learner's current institution.</summary>
public sealed record ReviewLearnerTransferRequest
{
    /// <summary>Either Approved or Rejected.</summary>
    [Required]
    [RegularExpression("^(Approved|Rejected)$", ErrorMessage = "Decision must be Approved or Rejected.")]
    public required string Decision { get; init; }

    /// <summary>Optional note explaining the decision.</summary>
    [MaxLength(2000)]
    public string? Comments { get; init; }
}

/// <summary>Transfer request details, including the learner ULI and decision audit fields.</summary>
public sealed record LearnerTransferResponse(
    int TransferId,
    int LearnerId,
    string Uli,
    string FirstName,
    string? MiddleName,
    string LastName,
    int FromInstitutionId,
    string FromInstitutionName,
    int ToInstitutionId,
    string ToInstitutionName,
    int InitiatedByUserId,
    string InitiatedByName,
    DateTimeOffset RequestedAt,
    string Status,
    int? DecidedByUserId,
    string? DecidedByName,
    DateTimeOffset? DecidedAt,
    string? RequestComments,
    string? DecisionComments);

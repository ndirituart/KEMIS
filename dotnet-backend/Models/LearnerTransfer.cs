using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace dotnet_backend.Models;

[Table("LearnerTransfers")]
//The transfer object itself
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

    [Timestamp]
    public uint Version { get; set; }
    public bool awaitingAcceptance { get; set; }
    public DateTimeOffset? acceptedAt { get; set; }
    public int? assignedToUserId { get; set; }
    public User? assignedToUser { get; set; }
    public string? appealReason { get; set; }
    public List<TransferActivity> activities { get; set; } = new();

    public int? decidedByUserId { get; set; }
    public User? decidedByUser { get; set; }
    public DateTimeOffset? decidedAt { get; set; }

    [MaxLength(2000)]
    public string? requestComments { get; set; }

    [MaxLength(2000)]
    public string? decisionComments { get; set; }
}
//The transfer request object that is sent to the SCDE for approval
public sealed record CreateLearnerTransferRequest
{
    [Required]
    [MaxLength(50)]
    public required string Uli { get; init; }

    [MaxLength(2000)]
    public string? Comments { get; init; }
}

public sealed record ReviewLearnerTransferRequest
{
    [Required]
    [RegularExpression("^(Approved|Rejected)$", ErrorMessage = "Decision must be Approved or Rejected.")]
    public required string Decision { get; init; }

    [MaxLength(2000)]
    public string? Comments { get; init; }
}

/// Transfer request details, including the learner ULI 
/// and decision audit fields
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
    string? DecisionComments,
    bool AwaitingAcceptance,
    DateTimeOffset? AcceptedAt,
    string? AppealReason);

//This is a separate object that tracks the Transfer journey for the HOI
//CDE assigning an SCDE who may approve/reject and then goes back to new HOI
[Table("TransferActivities")]
public class TransferActivity
{
    [Key] public int activityId { get; set; }
    public int transferId { get; set; }
    [ForeignKey(nameof(transferId))] public LearnerTransfer transfer { get; set; } = null!;
    public int authorId { get; set; }
    public User author { get; set; } = null!;
    public DateTimeOffset createdAt { get; set; } = DateTimeOffset.UtcNow;
    public string action { get; set; } = "";
    public string? note { get; set; }
}

public sealed record TransferNote([Required, MaxLength(2000)] string Comments);
public sealed record TransferAssignment(int UserId);
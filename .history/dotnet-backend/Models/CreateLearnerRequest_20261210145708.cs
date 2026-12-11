//This is a DTO to handle creating a new learner, the box that carries the Payload to backend
//Previously the Model + Controller method independently was failing :(
using Microsoft.AspNetCore.Http;
using System;

namespace dotnet_backend.Models;

public class CreateLearnerRequest
{
    public int institutionId { get; set; }
    public string firstName { get; set; } = string.Empty;
    public string? middleName { get; set; }
    public string lastName { get; set; } = string.Empty;
    public string? knecAssessmentNumber { get; set; }
    public string? countyOfBirth { get; set; }
    public string? subCountyOfBirth { get; set; }
    public string? locationOfBirth { get; set; }
    public string? learnerInterest { get; set; }
    public string? medicalCondition { get; set; }
    public string? religion { get; set; }
    public string? gender { get; set; }
    public string? dateOfBirth { get; set; }
    public bool isOrphan { get; set; }
    public bool isSne { get; set; }
    public string? nationality { get; set; }
    public string? identificationDocumentType { get; set; }
    public string? birthCertificateNumber { get; set; }
    public string? grade { get; set; }
    
    public string? parentFirstName { get; set; }
    public string? parentLastName { get; set; }
    public string? parentRelationship { get; set; }
    public string? parentNationalId { get; set; }
    public string? parentMobileNo { get; set; }
    public string? parentEmailId { get; set; }

     // The DTO Handles Files (Received from Angular)
    public IFormFile? studentPhoto { get; set; }
    public IFormFile? studentBirthCert { get; set; }
    public IFormFile? parentIdFile { get; set; }
}
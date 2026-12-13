using System.ComponentModel.DataAnnotations;
using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Cors;
using dotnet_backend.Models;
using dotnet_backend.Services;
using Microsoft.EntityFrameworkCore;

namespace dotnet_backend.Controllers;

[ApiController]
[Route("api/[controller]")]
[EnableCors("allowCors")]
public class UserController : ControllerBase
{
    private const string PasswordHashPrefix = "identity:";
    private static readonly PasswordHasher<User> PasswordHasher = new();
    private readonly UserDbContext _context;
    private readonly TokenService _tokenService; 

    // Injected Dependency Injection constructor
    public UserController(UserDbContext context, TokenService tokenService)
    {
        _context = context;
        _tokenService = tokenService;
    }

//to handle date ISO
    private static string NowIso()
    {
        return DateTime.UtcNow.ToString("o");
    }
    

    [Authorize]
    [HttpPost("CreateNewUser")]
    public async Task<IActionResult> CreateUser([FromBody] User obj, CancellationToken ct)
    {
        var creator = await FindCurrentUserAsync(ct);
        if (creator == null) return Unauthorized();
        var schoolRole = obj.role is "IT Officer" or "Teacher" or "Deputy Principal";
        if (!schoolRole && obj.role != "Sub-County Director of Education (SCDE)" &&
            obj.role != InstitutionWorkflowService.ScqasoRole)
            return BadRequest(new { message = "Select a valid role." });

        obj.emailId = obj.emailId.Trim();
        if (!new EmailAddressAttribute().IsValid(obj.emailId) || obj.fullName.Trim().Length < 3 ||
            string.IsNullOrWhiteSpace(obj.mobileNo) || obj.password.Length < 8 ||
            !obj.password.Any(char.IsLetter) || !obj.password.Any(char.IsDigit) ||
            !obj.password.Any(c => !char.IsLetterOrDigit(c) && !char.IsWhiteSpace(c)))
            return BadRequest(new { message = "Check the contact details and password requirements." });

        if (await _context.Users.AnyAsync(u => u.emailId == obj.emailId, ct))
            return Conflict(new { message = "An account already uses this email address." });

        obj.userId = 0;
        obj.institutionId = schoolRole ? creator.institutionId : null;
        obj.status = "active";
        obj.createdDate = NowIso();
        obj.updatedAt = obj.deletedAt = null;
        SetPassword(obj, obj.password);
        _context.Users.Add(obj);
        await _context.SaveChangesAsync(ct);
        return CreatedAtAction(nameof(GetUser), new { id = obj.userId }, ProfileDetails(obj));
    }

    // 2. Login Endpoint
    [HttpPost("Login")]
  public IActionResult Login([FromBody] UserLogin userLogin)
  {

    //To allow console debugging
     Console.WriteLine($"Login attempt for: {userLogin.emailId}");
      // Check if email address exists and edited to check institutionId too
      var user = _context.Users.AsNoTracking().FirstOrDefault(u => u.emailId == userLogin.emailId);
      
      // Authentication
      if (user == null || !PasswordMatches(user, userLogin.password)) 
      {
        //Allow console debugging
          Console.WriteLine("User not found or password mismatch.");
          return Unauthorized(new { message = "Invalid email or password." });
      }

      //Check if the user is active
      if (user.status != "active")
      {
          return Unauthorized(new { message = "Account is pending approval or inactive." });
      }

      // Generate the JWT
      var token = _tokenService.CreateToken(user);

     
      // Carrying the token alongside the password + emailID
      //Replacing the initial logic because I need HOI to go to school dashboard, CDE to go to county dashboard, 
      // SCDE  and SCQASOto go to sub-scounty dashboard
       var actualinstitutionId = _context.Users
        .Where(u => u.userId == user.userId)
        .Select(u => u.institutionId)
        .FirstOrDefault();

        
      return Ok(new { 
        token = token,
        role = user.role,
        userId = user.userId,
        emailId = user.emailId,
        institutionId = user.institutionId
    });
    }

    [Authorize]
    [HttpGet("me")]
    public async Task<IActionResult> GetMyProfile(CancellationToken ct)
    {
        var user = await FindCurrentUserAsync(ct);
        return user == null ? Unauthorized() : Ok(ProfileDetails(user));
    }

    [Authorize]
    [HttpPut("me")]
    public async Task<IActionResult> UpdateMyProfile(UpdateMyProfileRequest request, CancellationToken ct)
    {
        var user = await FindCurrentUserAsync(ct);
        if (user == null) return Unauthorized();

        var email = request.EmailId.Trim();
        if (await _context.Users.AnyAsync(u => u.userId != user.userId && u.emailId == email, ct))
            return Conflict(new { message = "That email address is already in use." });

        user.fullName = request.FullName.Trim();
        user.emailId = email;
        user.mobileNo = request.MobileNo.Trim();
        user.updatedAt = NowIso();
        await _context.SaveChangesAsync(ct);
        return Ok(ProfileDetails(user));
    }

    [Authorize]
    [HttpPut("me/password")]
    public async Task<IActionResult> ChangeMyPassword(ChangePassword request, CancellationToken ct)
    {
        var user = await FindCurrentUserAsync(ct);
        if (user == null) return Unauthorized();

        if (!PasswordMatches(user, request.currentPassword))
            return BadRequest(new { message = "Current password is incorrect." });
        if (string.IsNullOrWhiteSpace(request.newPassword) || request.newPassword.Length < 8)
            return BadRequest(new { message = "Use at least eight characters for your new password." });
        if (request.newPassword == request.currentPassword)
            return BadRequest(new { message = "Choose a password different from your current password." });

        SetPassword(user, request.newPassword);
        user.updatedAt = NowIso();
        await _context.SaveChangesAsync(ct);
        return NoContent();
    }

    private static bool PasswordMatches(User user, string password)
    {
        if (!user.password.StartsWith(PasswordHashPrefix, StringComparison.Ordinal))
            return user.password == password;

        var hash = user.password[PasswordHashPrefix.Length..];
        return PasswordHasher.VerifyHashedPassword(user, hash, password) != PasswordVerificationResult.Failed;
    }

    private static void SetPassword(User user, string password)
    {
        user.password = PasswordHashPrefix + PasswordHasher.HashPassword(user, password);
    }

    private async Task<User?> FindCurrentUserAsync(CancellationToken ct)
    {
        if (!int.TryParse(User.FindFirstValue(ClaimTypes.NameIdentifier), out var userId))
            return null;

        return await _context.Users.SingleOrDefaultAsync(
            u => u.userId == userId && u.status == "active" && u.deletedAt == null, ct);
    }

    private static object ProfileDetails(User user) => new
    {
        user.userId, user.fullName, user.emailId, user.mobileNo, user.role, user.nationalId,
        user.county, user.subCounty, user.constituency, user.institutionId, user.status,
        user.createdDate, user.updatedAt, user.deletedAt
    };

    // 3. Get All Users Endpoint
    [HttpGet("GetUsers")]
    public IActionResult GetUsers()
    {
        var list = _context.Users.ToList();
        return Ok(list);
    }

    // 4 (a). Get User by ID Endpoint
    [HttpGet("{id:int}")]
    public IActionResult GetUser(int id)
    {
        var user = _context.Users.FirstOrDefault(u => u.userId == id);
        if (user == null)
        {
            return NotFound();
        }
        return Ok(user);
    }

    // 4(b). Get Users by Role Endpoint
    [HttpGet("role/{role}")]
    public IActionResult GetByRole(string role)
    {
        var users = _context.Users
            .Where(u => u.role == role && u.status == "active" && u.deletedAt == null)
            .ToList();

        return Ok(users);
    }

    // 5(a). Update User Endpoint
    [HttpPut("{id:int}")]
    public IActionResult UpdateUser(int id, [FromBody] User user)
    {
    var existingUser = _context.Users.FirstOrDefault(u => u.userId == id);
    if (existingUser == null) return NotFound();

    // Only update if the incoming value is provided
    if (!string.IsNullOrWhiteSpace(user.fullName)) 
        existingUser.fullName = user.fullName;
        
    if (!string.IsNullOrWhiteSpace(user.emailId)) 
        existingUser.emailId = user.emailId;

    if (!string.IsNullOrWhiteSpace(user.mobileNo)) 
        existingUser.mobileNo = user.mobileNo;

    if (!string.IsNullOrWhiteSpace(user.role) && user.role != existingUser.role && !User.IsInRole("Admin")) return Forbid();
    if (!string.IsNullOrWhiteSpace(user.role)) existingUser.role = user.role;

    if (!string.IsNullOrWhiteSpace(user.county)) 
        existingUser.county = user.county;

    if (!string.IsNullOrWhiteSpace(user.subCounty)) 
        existingUser.subCounty = user.subCounty;

    if (!string.IsNullOrWhiteSpace(user.constituency)) 
        existingUser.constituency = user.constituency;

    //to make a user active after soft delete
     if (user.status != null) 
        existingUser.status = user.status;

    //to link to a school
     if (!string.IsNullOrWhiteSpace(user.institutionId.ToString())) 
        existingUser.institutionId = user.institutionId;

    //always update this column
    existingUser.updatedAt = DateTime.UtcNow.ToString("o");

    _context.SaveChanges();
    return Ok(existingUser);
    }

//    //5(b). Update user password 
    [HttpPut("{id:int}/password")]
    public async Task<IActionResult> ChangePassword(int id, [FromBody] ChangePassword payload)
    {
        var user = await _context.Users.FindAsync(id);
        if (user is null) return NotFound("User not found.");

        if (!PasswordMatches(user, payload.currentPassword))
        {
            return Unauthorized(new { message = "Current password is incorrect." });
        }

        // Update to the new password
        SetPassword(user, payload.newPassword); 
        
        // Stamp the time
        user.updatedAt = DateTime.UtcNow.ToString("o");

        await _context.SaveChangesAsync();
        return NoContent(); // 204 Success
    }


    // 6(a). Soft delete User Endpoint
    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var user = await _context.Users.FindAsync(id);
        if (user is null) return NotFound();
        if (user.deletedAt != null)
            return NoContent();              // already deleted, idempotent

        user.updatedAt = DateTime.UtcNow.ToString("o");
        user.deletedAt = DateTime.UtcNow.ToString("o");
        user.status    = "inactive";

        await _context.SaveChangesAsync();
        return NoContent();
    }

    // 6(b).Delete User Endpoint

   [HttpDelete("{id:int}/permanent")]
    public IActionResult DeleteUser(int id)
    {
        var user = _context.Users.FirstOrDefault(u => u.userId == id);
        if (user == null)
        {
            return NotFound();
        }

        _context.Users.Remove(user);
        _context.SaveChanges();
        return NoContent();
    }

    //7. Superadmin
    [HttpGet("SuperAdmin")]
    // [Authorize(Role = "Admin")] // Only users with 'Admin' role in their JWT can access this
    public IActionResult GetSecretData()
    {
        return Ok("You are an admin!");
    }
    
}
public sealed record UpdateMyProfileRequest(
    [Required] string FullName,
    [Required, EmailAddress] string EmailId,
    [Required] string MobileNo);

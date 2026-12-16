using Microsoft.EntityFrameworkCore; //important import
using dotnet_backend.Models; //important import

public class ApplicationDbContext : DbContext
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options) { }

    //1. System users
    public DbSet<User> Users => Set<User>();
    //2. Schools
    public DbSet<BasicEducation> BasicEducations => Set<BasicEducation>();
    //3. County Director of Education (CDE) 
    public DbSet<CountyEducation> CountyEducations => Set<CountyEducation>();
    //4.Sub County Director of Education (SCDE) 
   public DbSet<SubCountyEducation> SubCountyEducation { get; set; }
   //5. Schools assigned to an SCDE by a CDE
    public DbSet<InstitutionAssignment> InstitutionAssignments => Set<InstitutionAssignment>();
   //6. Sub County Quality Assurance Officer (SCQASO)
   public DbSet<SubCountyQualityAssurance> SubCountyQualityAssurances { get; set; }
    //7. Schools assigned to an SCQASO by an SCDE
    public DbSet<AssignedSchool> AssignedSchools {get; set;}
    //6. Object six Institution Comments
    public DbSet<InstitutionComment> InstitutionComments => Set<InstitutionComment>();
    //7. Object seven Institution Decisions
    public DbSet<InstitutionDecision> InstitutionDecisions => Set<InstitutionDecision>();
    //8. Object eight Reports by SCQASO, SCDE and CDE
    public DbSet<Report> Reports { get; set; } 
    //10. Object ten Learners
    public DbSet<Learner> Learners { get; set; }
    //11. Learner Transfers
     public DbSet<LearnerTransfer> LearnerTransfers { get; set; } 

  
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // Table names in the database
        modelBuilder.Entity<User>().ToTable("Users");
        var schools = modelBuilder.Entity<BasicEducation>().ToTable("BasicEducation");
        schools.Property(s => s.status).IsConcurrencyToken();
        schools.Property(s => s.updatedAt).IsConcurrencyToken();

        modelBuilder.Entity<LearnerTransfer>()
        .Property(t => t.Version)
        .IsRowVersion(); // Npgsql maps this to xmin    


    }

}
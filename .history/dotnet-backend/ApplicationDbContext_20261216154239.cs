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

        modelBuilder.Entity<LearnerTransfer>(e =>
            {
                e.HasKey(t => t.transferId);

                e.Property(t => t.Version).IsRowVersion(); //Track version control of the same request

                e.Property(t => t.status)
                    .HasMaxLength(20)
                    .HasDefaultValue("Pending");

                e.Property(t => t.awaitingAcceptance)
                    .HasDefaultValue(true);

                e.HasOne(t => t.learner)
                    .WithMany()
                    .HasForeignKey(t => t.learnerId)
                    .OnDelete(DeleteBehavior.Cascade);

                e.HasOne(t => t.fromInstitution)
                    .WithMany()
                    .HasForeignKey(t => t.fromInstitutionId)
                    .OnDelete(DeleteBehavior.Restrict);

                e.HasOne(t => t.toInstitution)
                    .WithMany()
                    .HasForeignKey(t => t.toInstitutionId)
                    .OnDelete(DeleteBehavior.Restrict);

                e.HasOne(t => t.initiatedByUser)
                    .WithMany()
                    .HasForeignKey(t => t.initiatedByUserId)
                    .OnDelete(DeleteBehavior.Restrict);

                e.HasOne(t => t.decidedByUser)
                    .WithMany()
                    .HasForeignKey(t => t.decidedByUserId)
                    .OnDelete(DeleteBehavior.SetNull);

                e.HasOne(t => t.assignedToUser)
                    .WithMany()
                    .HasForeignKey(t => t.assignedToUserId)
                    .OnDelete(DeleteBehavior.SetNull);

                e.HasMany(t => t.activities)
                    .WithOne(a => a.transfer)
                    .HasForeignKey(a => a.transferId)
                    .OnDelete(DeleteBehavior.Cascade);
            });

        modelBuilder.Entity<TransferActivity>(e =>
        {
            e.HasKey(a => a.activityId);
            e.Property(a => a.action).HasMaxLength(100).IsRequired();
            e.Property(a => a.note).HasMaxLength(2000);
            e.HasOne(a => a.author)
                .WithMany()
                .HasForeignKey(a => a.authorId)
                .OnDelete(DeleteBehavior.Restrict);
        });   


    }

}
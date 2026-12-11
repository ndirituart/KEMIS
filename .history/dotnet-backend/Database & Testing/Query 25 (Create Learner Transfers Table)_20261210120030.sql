CREATE TABLE IF NOT EXISTS "LearnerTransfers" (
    "transferId" SERIAL PRIMARY KEY,
    -- 1. The Learner
    "learnerId" INT NOT NULL,
    -- 2. Institutions involved
    "fromInstitutionId" INT NOT NULL,
    "toInstitutionId" INT NOT NULL,
    -- 3. Request Details
    "initiatedByUserId" INT NOT NULL,
    "requestedAt" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    -- 4. Status (Pending, Approved, Rejected)
    "status" VARCHAR(20) NOT NULL DEFAULT 'Pending',
    -- 5. Decision Details (Null until the receiving school acts)
    "decidedByUserId" INT NULL,
    "decidedAt" TIMESTAMPTZ NULL,
    -- 6. Comments
    "requestComments" VARCHAR(2000) NULL,
    "decisionComments" VARCHAR(2000) NULL,
    -- Foreign Key Constraints
    CONSTRAINT "FK_Transfers_Learner" FOREIGN KEY ("learnerId") REFERENCES "Learners"("learnerId") ON DELETE CASCADE,
    CONSTRAINT "FK_Transfers_FromInstitution" FOREIGN KEY ("fromInstitutionId") REFERENCES "BasicEducation"("institutionId") ON DELETE RESTRICT,
    CONSTRAINT "FK_Transfers_ToInstitution" FOREIGN KEY ("toInstitutionId") REFERENCES "BasicEducation"("institutionId") ON DELETE RESTRICT,
    CONSTRAINT "FK_Transfers_InitiatedBy" FOREIGN KEY ("initiatedByUserId") REFERENCES "Users"("userId") ON DELETE RESTRICT,
    CONSTRAINT "FK_Transfers_DecidedBy" FOREIGN KEY ("decidedByUserId") REFERENCES "Users"("userId") ON DELETE
    SET NULL,
        -- CHECK Constraint to match the C# [AllowedValues]
        CONSTRAINT "CHK_Transfer_Status" CHECK ("status" IN ('Pending', 'Approved', 'Rejected'))
);
-- Indexes for fast lookups (since the dashboard will query by these columns frequently)
CREATE INDEX IF NOT EXISTS "IX_Transfers_Learner" ON "LearnerTransfers" ("learnerId");
CREATE INDEX IF NOT EXISTS "IX_Transfers_FromInstitution" ON "LearnerTransfers" ("fromInstitutionId");
CREATE INDEX IF NOT EXISTS "IX_Transfers_ToInstitution" ON "LearnerTransfers" ("toInstitutionId");
CREATE INDEX IF NOT EXISTS "IX_Transfers_Status" ON "LearnerTransfers" ("status");
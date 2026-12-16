CREATE INDEX IF NOT EXISTS "IX_Transfers_AssignedTo"
    ON "LearnerTransfers" ("assignedToUserId");

-- Partial index: only pending rows awaiting acceptance are hot
CREATE INDEX IF NOT EXISTS "IX_Transfers_AwaitingAcceptance"
    ON "LearnerTransfers" ("toInstitutionId")
    WHERE "awaitingAcceptance" = TRUE AND "status" = 'Pending';

-- Composite for the "my institution's pending queue"
CREATE INDEX IF NOT EXISTS "IX_Transfers_ToInstitution_Status"
    ON "LearnerTransfers" ("toInstitutionId", "status");
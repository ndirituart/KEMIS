ALTER TABLE "LearnerTransfers"
    ADD COLUMN IF NOT EXISTS "awaitingAcceptance" BOOLEAN NOT NULL DEFAULT FALSE,
    ADD COLUMN IF NOT EXISTS "acceptedAt"         TIMESTAMPTZ NULL,
    ADD COLUMN IF NOT EXISTS "assignedToUserId"   INT NULL,
    ADD COLUMN IF NOT EXISTS "appealReason"       TEXT NULL;

-- Backfill: rows that are Pending and not yet accepted should await acceptance
UPDATE "LearnerTransfers"
SET "awaitingAcceptance" = TRUE
WHERE "status" = 'Pending' AND "acceptedAt" IS NULL;

ALTER TABLE "LearnerTransfers"
    ADD CONSTRAINT "FK_Transfers_AssignedTo"
    FOREIGN KEY ("assignedToUserId") REFERENCES "Users"("userId")
    ON DELETE SET NULL;
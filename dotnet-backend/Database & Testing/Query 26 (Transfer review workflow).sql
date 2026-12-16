BEGIN;
ALTER TABLE "LearnerTransfers"
    ADD COLUMN IF NOT EXISTS "assignedToUserId" int REFERENCES "Users"("userId"),
    ADD COLUMN IF NOT EXISTS "appealReason" varchar(2000),
    ADD COLUMN IF NOT EXISTS "acceptedAt" timestamptz,
    -- Existing approvals already moved the learner.
    ADD COLUMN IF NOT EXISTS "awaitingAcceptance" boolean NOT NULL DEFAULT false;

CREATE UNIQUE INDEX IF NOT EXISTS "IX_LearnerTransfers_PendingLearner"
    ON "LearnerTransfers" ("learnerId") WHERE status = 'Pending' OR "awaitingAcceptance";

CREATE TABLE IF NOT EXISTS "TransferActivities" (
    "activityId" serial PRIMARY KEY,
    "transferId" int NOT NULL REFERENCES "LearnerTransfers"("transferId") ON DELETE CASCADE,
    "authorId" int NOT NULL REFERENCES "Users"("userId"),
    "createdAt" timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,
    action text NOT NULL,
    note text
);
CREATE INDEX IF NOT EXISTS "IX_TransferActivities_Transfer"
    ON "TransferActivities" ("transferId", "activityId");
COMMIT;

CREATE TABLE IF NOT EXISTS "TransferActivities" (
-- This is the journey of the TransferRequest from CDE to SCDE
    "activityId"  SERIAL PRIMARY KEY,
    "transferId"  INT NOT NULL,
    "authorId"    INT NOT NULL,
    "createdAt"   TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "action"      VARCHAR(100) NOT NULL DEFAULT '',
    "note"        VARCHAR(2000) NULL,
    CONSTRAINT "FK_Activities_Transfer"
        FOREIGN KEY ("transferId") REFERENCES "LearnerTransfers"("transferId")
        ON DELETE CASCADE,
    CONSTRAINT "FK_Activities_Author"
        FOREIGN KEY ("authorId") REFERENCES "Users"("userId")
        ON DELETE RESTRICT
);

CREATE INDEX IF NOT EXISTS "IX_Activities_Transfer" ON "TransferActivities" ("transferId");
CREATE INDEX IF NOT EXISTS "IX_Activities_Author"   ON "TransferActivities" ("authorId");
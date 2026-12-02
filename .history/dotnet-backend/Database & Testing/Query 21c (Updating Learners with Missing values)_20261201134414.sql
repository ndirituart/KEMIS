-- 1. Fix the Cluster NULL issue
UPDATE "Learners" 
SET "cluster" = 'Cluster 3' 
WHERE "cluster" IS NULL AND "institutionId" = 18;

-- 2. Fill missing County and SubCounty of Birth based on the Location
UPDATE "Learners" SET "countyOfBirth" = 'Kwale', "subCountyOfBirth" = 'Kinango' WHERE "learnerId" = 1;
UPDATE "Learners" SET "countyOfBirth" = 'Nairobi', "subCountyOfBirth" = 'Westlands' WHERE "learnerId" = 2;
UPDATE "Learners" SET "countyOfBirth" = 'Kisumu', "subCountyOfBirth" = 'Kisumu Central' WHERE "learnerId" = 3;
UPDATE "Learners" SET "countyOfBirth" = 'Nakuru', "subCountyOfBirth" = 'Nakuru Town East' WHERE "learnerId" = 4;
UPDATE "Learners" SET "countyOfBirth" = 'Machakos', "subCountyOfBirth" = 'Machakos Town' WHERE "learnerId" = 5;
UPDATE "Learners" SET "countyOfBirth" = 'Kiambu', "subCountyOfBirth" = 'Ruiru' WHERE "learnerId" = 6;
UPDATE "Learners" SET "countyOfBirth" = 'Nyeri', "subCountyOfBirth" = 'Nyeri Town' WHERE "learnerId" = 7;
UPDATE "Learners" SET "countyOfBirth" = 'Siaya', "subCountyOfBirth" = 'Bondo' WHERE "learnerId" = 8;
UPDATE "Learners" SET "countyOfBirth" = 'Kericho', "subCountyOfBirth" = 'Ainamoi' WHERE "learnerId" = 9;
UPDATE "Learners" SET "countyOfBirth" = 'Murang''a', "subCountyOfBirth" = 'Kiharu' WHERE "learnerId" = 10;

-- ANOTHER QUERY To differenciate county from "countyOfBirth" and subCounty from "subCountyOfBirth"
UPDATE "Learners"
SET 
    "county" = 'Nairobi',
    "subCounty" = 'Embakasi'
WHERE "institutionId" = 18;


--ANOTHER QUERY To fix indexing issue
SELECT setval(pg_get_serial_sequence('"Learners"', 'learnerId'), coalesce(max("learnerId"), 1), max("learnerId") IS NOT NULL) FROM "Learners";
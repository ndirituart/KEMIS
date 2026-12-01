-- 1. Find the highest userId currently in the table
-- 2. Reset the sequence to start after that number
SELECT setval(pg_get_serial_sequence('"Users"', 'userId'), coalesce(max("userId"), 1), max("userId") IS NOT NULL) FROM "Users";
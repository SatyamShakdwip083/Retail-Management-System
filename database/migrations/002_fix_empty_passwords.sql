-- Fix customers with no or invalid password: set to BCrypt hash of 'password'
-- Run once: mysql -u root -p fashionhub_retail < database/migrations/002_fix_empty_passwords.sql
USE fashionhub_retail;

UPDATE customers
SET password = '$2a$10$dXJ3SW6G7P50lGmMkkmwe.20cQQubK3.HZWzG3YB1tlRy.fqvM/BG'
WHERE password IS NULL OR password = '' OR LENGTH(password) < 59;

SELECT ROW_COUNT() AS updated_count;

-- Add image_url column to products (for existing databases)
-- Run this if you already have the schema and need to add image support
USE fashionhub_retail;
ALTER TABLE products ADD COLUMN image_url VARCHAR(500) NULL AFTER brand;

-- Set placeholder images (picsum.photos - consistent image per product ID)
UPDATE products SET image_url = CONCAT('https://picsum.photos/seed/', id, '/400/400') WHERE image_url IS NULL;

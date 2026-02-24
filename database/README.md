# FashionHub Retail — Database Setup

## Requirements

- **MySQL 8.0+** (or MariaDB 10.5+)

## Quick setup

1. **Create database and load schema** (run once per environment):

   **From project root (PowerShell):**
   ```powershell
   cd "C:\Users\satya\Downloads\Enterprise Software Module Development for a Retail Management System"
   Get-Content "database\schema.sql" -Raw | mysql -u root -proot
   ```

   **Or from MySQL shell:**
   ```sql
   source C:/path/to/Enterprise Software Module Development for a Retail Management System/database/schema.sql
   ```

   The script will:
   - Create database `fashionhub_retail` if it doesn't exist
   - Create all tables (stores, products, customers, orders, order_items, inventory, shipping)
   - Insert sample data (USA + India stores, products, customers, inventory)

2. **Backend configuration**

   Edit `backend/src/main/resources/application.properties` if needed:

   - `spring.datasource.url` — JDBC URL (default uses `fashionhub_retail` and can create DB)
   - `spring.datasource.username` — MySQL user (default `root`)
   - `spring.datasource.password` — MySQL password (default `root`; change for production)

## Product images (real photos, no AI — one per product)

Each product has **exactly one unique image** (no duplicate image_url). Images are matched to product name/category where possible (Unsplash); some use Picsum for uniqueness. Replace any URL with your own from Unsplash/Chrome for a better name match.

**Verify image matches product name and no duplicates:**
```sql
USE fashionhub_retail;
-- List all products with their image (check name vs image)
SELECT id, name, category, LEFT(image_url, 60) AS image_preview FROM products ORDER BY id;
-- Confirm no duplicate image_url (result should be 0)
SELECT COUNT(*) - COUNT(DISTINCT image_url) AS duplicate_count FROM products WHERE id BETWEEN 1 AND 46;
```

**To use your own image (search by product name in Chrome/Unsplash):**
1. Search for the product (e.g. "Banarasi silk saree" or [Unsplash](https://unsplash.com) "Indian saree").
2. Right‑click the image → "Copy image address".
3. Update the product:
   ```sql
   USE fashionhub_retail;
   UPDATE products SET image_url = 'YOUR_IMAGE_URL' WHERE id = 1;
   ```

The app uses a backend image proxy at `GET /api/products/{id}/image` so the frontend loads images from your API (no CORS issues).

## Resetting the database

To start fresh (drops all data):

```sql
DROP DATABASE IF EXISTS fashionhub_retail;
```

Then run the schema again as in step 1. The script recreates the database and tables.

## Tables

| Table        | Purpose                          |
|-------------|-----------------------------------|
| stores      | Store locations (USA + India)     |
| products    | Product catalog                   |
| customers   | Customer details                  |
| orders      | Order headers                     |
| order_items | Order line items (product + qty)  |
| inventory   | Stock per product per store       |
| shipping    | Shipping/tracking per order       |

## Notes

- **Products** and **customers** use `INSERT IGNORE` for seed data, so re-running the schema will not duplicate them (unique SKU / email).
- **Stores** and **inventory** use normal `INSERT`; for a clean reset, drop the database and run the schema again.
- Ensure MySQL is running before starting the Spring Boot backend.

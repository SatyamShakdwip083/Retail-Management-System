# FashionHub Retail — Testing Guide

## 1. Backend tests (unit)

```bash
cd backend
mvn test
```

- **RetailApplicationTests**: Spring context loads with H2 (no MySQL required).
- All tests should pass.

---

## 2. Database

1. **Start MySQL** (ensure the server is running).
2. **Load schema** (from project root):

   **PowerShell:**
   ```powershell
   Get-Content "database\schema.sql" -Raw | mysql -u root -proot
   ```

3. **Verify**: In MySQL, `USE fashionhub_retail;` then `SELECT COUNT(*) FROM products;` — should show 12+ rows.

---

## 3. Backend (manual)

1. Set MySQL password in `backend/src/main/resources/application.properties` if needed (`spring.datasource.password=root`).
2. Start backend:
   ```bash
   cd backend
   mvn spring-boot:run
   ```
3. **Check**:
   - **http://localhost:8080/api** — JSON with `"status":"running"`.
   - **http://localhost:8080/api/products** — JSON with `"content":[...]` (product list).
   - **http://localhost:8080/api/stores** — array of stores.
   - **http://localhost:8080/api/customers** — paginated customers.

---

## 4. Frontend (manual)

1. Start dev server:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
2. Open **http://localhost:5173** and test:

| Page        | What to test |
|------------|----------------|
| **Dashboard** | Stats and recent orders load; “View all” goes to Orders. |
| **Products**   | Product list shows; search by name/category works. |
| **Orders**     | Order list; filter by status; Process / Mark Shipped / Cancel. |
| **New Order**  | Select customer, add items, submit; redirects to Orders. |
| **Inventory**  | Select store, see inventory; Edit qty, Save. |
| **Track Order**| Enter order number or tracking number; order + shipping details show. |
| **Analytics**  | Order summary and product performance; change “Last N days”. |

---

## 5. End-to-end (happy path)

1. **Create order**: New Order → pick customer → add product(s) → shipping (optional) → Create Order.
2. **Orders**: Find the new order; use Process → Mark Shipped → Delivered.
3. **Track Order**: Use the order number from step 1; confirm status and shipping.
4. **Inventory**: Pick a store; confirm quantities; edit one and Save.
5. **Analytics**: Confirm order summary and product performance update.

---

## 6. Error cases (optional)

- **Products**: Stop backend, reload Products page — error message should appear.
- **New Order**: Submit with no customer or no items — validation message.
- **Track Order**: Invalid order number — “not found” or error message.
- **Orders**: Cancel an order — confirm it moves to Cancelled and (if applicable) inventory is restored.

---

## 7. Fixes applied (for reference)

- **API query params**: `undefined`/empty not sent (fixes “No products found” when backend is fine).
- **Frontend error handling**: Dashboard, CreateOrder, Inventory, Orders use `.catch()` and safe defaults (empty arrays, empty summary).
- **Stores list**: Response normalized to array so dropdown never breaks.
- **Validation errors**: API client shows field errors from backend (e.g. `items: Add at least one product`).

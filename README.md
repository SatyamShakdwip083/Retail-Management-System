# FashionHub Retail Management System


---

### Demo login credentials

All seeded users use password: **`password`**. Use these to log in as each role:

| Role (display)   | Email (Login ID)           | Password   |
|------------------|----------------------------|------------|
| **Admin**        | arjun.mehta@gmail.com      | `password` |
| **Store Manager**| satyamshakdwip@gmail.com   | `password` |
| **Customer**     | priyanka.sharma@gmail.com  | `password` |
| **Sales Team**   | demo@fashionhub.in         | `password` |
| **Warehouse**    | rahul.kapoor@yahoo.co.in   | `password` |
| **Top Management** | meera.desai@yahoo.in     | `password` |

**Copy-paste list:**
```
Admin:            arjun.mehta@gmail.com      / password
Store Manager:    satyamshakdwip@gmail.com   / password
Customer:         priyanka.sharma@gmail.com  / password
Sales Team:       demo@fashionhub.in         / password
Warehouse:        rahul.kapoor@yahoo.co.in   / password
Top Management:   meera.desai@yahoo.in       / password
```



**Case Study: Enterprise Software Module Development for a Retail Management System**

FashionHub Retailers operates a chain of fashion stores and an online e-commerce platform. This solution provides real-time inventory tracking, order management, shipping, and analytics for Store Managers, Sales Team, Warehouse Team, and Customers.

---

## Solution Overview

| Component | Technology | Purpose |
|-----------|------------|---------|
| **Database** | MySQL 8+ | System of records: products, orders, inventory, shipping, customers |
| **Backend** | Spring Boot 3.2 (Java 17) | REST APIs, business logic, order processing, inventory updates |
| **Front-end** | React 18 + Vite | Responsive UI for Sales, Warehouse, and Customers |

---

## Features

- **Real-time inventory**: Track stock by product and store; update quantities (Warehouse).
- **Order processing**: Create orders, validate inventory, auto-update stock and shipping (Sales).
- **Shipping**: Tracking, status updates, estimated/actual delivery.
- **Analytics**: Order summary, sales trends, product performance (Store Managers).
- **Customer portal**: Track order by order number or tracking number. Orders are created by the Sales team on behalf of customers; customers use **Track Order** to view status and shipping. Customer profiles and order history support customer-support workflows.

---

## Prerequisites

- **Java 17**
- **Maven 3.8+**
- **MySQL 8+** (local or remote)
- **Node.js 18+** and npm (for front-end)

---

## Quick Start

### Full run (all steps in order)

From the **project root** (`Enterprise Software Module Development for a Retail Management System`), run these in order. Use **two separate terminals** for backend and frontend.

**Step 1 — Database (PowerShell, from project root)**  
Replace `root` with your MySQL user and add password (e.g. `-proot` or `-p` then type password):
```powershell
cmd /c "mysql -u root -p < database\schema.sql"
```
Or with inline password (no space after `-p`):
```powershell
cmd /c "mysql -u root -proot < database\schema.sql"
```

**Step 2 — Backend (Terminal 1)**
```powershell
cd backend
mvn spring-boot:run
```
Wait until you see something like “Started RetailApplication”.

**Step 3 — Frontend (Terminal 2)**
```powershell
cd frontend
npm install
npm run dev
```

**Step 4 — Open app**  
Browser: **http://localhost:5173**  
Use any demo login from the table below (password for all: **password**).

---

### 1. Database (MySQL) — details

The schema file **drops existing tables**, creates the database and all tables, then loads **fresh** Indian-style seed data (stores, products with product-matched images, customers). Run it for a clean slate:

**Windows (PowerShell)** — from project root:
```powershell
Get-Content "database\schema.sql" -Raw | mysql -u root -proot
```
Or (redirection via cmd):
```powershell
cmd /c "mysql -u root -p < database\schema.sql"
```
(Replace `-proot` with your MySQL password, or use `-p` and type it when prompted.)

**Linux/macOS:**
```bash
mysql -u root -p < database/schema.sql
```

**Or from MySQL shell:**
```sql
source C:/full/path/to/database/schema.sql
```

See **database/README.md** for more options. **Demo login:** use any customer from seed data (e.g. `demo@fashionhub.in` / `password`, or the account you configured). Product images are real (Unsplash) and match each product type (saree, lehenga, sherwani, etc.).

### 2. Backend (Spring Boot)

Edit `backend/src/main/resources/application.properties` if needed:

- `spring.datasource.url` — JDBC URL (default: `jdbc:mysql://localhost:3306/fashionhub_retail?...`)
- `spring.datasource.username` / `spring.datasource.password` — your MySQL credentials

Run:

```bash
cd backend
mvn spring-boot:run
```

**Verify the API is running:**

- Open **http://localhost:8080/api** in your browser — you should see JSON: `{"message":"FashionHub Retail API","status":"running",...}`
- Or try **http://localhost:8080/api/products** — you should see a list of products (or `{"content":[],...}` if empty)

If you see "Connection refused" or "This site can’t be reached", the backend is not running — start it with `mvn spring-boot:run` from the `backend` folder.  
**Note:** Opening **http://localhost:8080** (without `/api`) shows a blank/error page; the app only serves under `/api/*`.

### 3. Front-end (React)

```bash
cd frontend
npm install
npm run dev
```

App: **http://localhost:5173**. The dev server proxies `/api` to the backend.

---

## Project Structure

```
├── database/
│   └── schema.sql              # MySQL schema + sample data
├── backend/                    # Spring Boot
│   ├── src/main/java/com/fashionhub/retail/
│   │   ├── entity/             # JPA entities
│   │   ├── repository/        # JPA repositories
│   │   ├── dto/               # Request/response DTOs
│   │   ├── service/           # Business logic
│   │   ├── controller/        # REST controllers
│   │   ├── config/            # CORS, etc.
│   │   └── exception/         # Global exception handling
│   ├── src/test/              # Unit tests (JUnit, H2 for tests)
│   └── pom.xml
├── frontend/                   # React + Vite
│   ├── src/
│   │   ├── pages/             # Dashboard, Orders, Inventory, Track, Analytics
│   │   ├── api.js             # API client
│   │   ├── App.jsx, Layout.jsx
│   │   └── index.css
│   └── package.json
├── docs/
│   ├── API.md                 # API documentation
│   ├── USER_GUIDE.md          # User guide (Sales, Warehouse, Customers)
│   └── WIREFRAMES.md          # UI wireframes / screen structure
└── README.md
```

---

## User Roles & UI

| Role | Pages | Actions |
|------|--------|--------|
| **Sales** | Products, Orders, New Order | View availability, process orders, update order status |
| **Warehouse** | Inventory | Select store, view/edit stock levels |
| **Customers** | Track Order | Look up by order number or tracking number |
| **Store Managers** | Dashboard, Analytics | Order summary, product performance, trends |

---

## API Summary

See **docs/API.md** for full API documentation. Summary:

- `GET/POST/PUT/DELETE /api/products` — Products
- `GET/POST/PUT/DELETE /api/customers` — Customers
- `GET /api/stores` — Stores
- `GET/POST /api/orders`, `PATCH /api/orders/{id}/status`, `POST /api/orders/{id}/cancel` — Orders
- `GET /api/inventory/product/{id}`, `GET /api/inventory/store/{id}`, `PUT /api/inventory/product/{id}/store/{sid}` — Inventory
- `GET /api/shipping/order/{id}`, `GET /api/shipping/tracking/{num}` — Shipping
- `GET /api/analytics/sales-trends`, `GET /api/analytics/product-performance`, `GET /api/analytics/order-summary` — Analytics

---

## Testing (Backend)

Unit tests use H2 in-memory (no MySQL required for tests):

```bash
cd backend
mvn test
```

Tests include context load (`RetailApplicationTests`) and run with profile `test` (see `application-test.properties`).

---

## Case Study Deliverables

| Week | Deliverable | Location |
|------|-------------|----------|
| 1 | Database schema | `database/schema.sql` |
| 1 | Wireframes | `docs/WIREFRAMES.md` |
| 2–3 | Backend APIs & business logic | `backend/` + `docs/API.md` |
| 4–5 | Front-end (Sales, Warehouse, Customer) | `frontend/` |
| 6–7 | Integrated system | Run backend + frontend together |
| 8–9 | Unit tests, edge cases, validation | `backend/src/test/`, exception handling in `backend/` |
| 10 | Documentation, user guide | `README.md`, `docs/API.md`, `docs/USER_GUIDE.md` |

---

## Evaluation Alignment

- **Business understanding**: Addresses inventory tracking, sales data, and delivery; improves operations for all stakeholders. “Customers place orders” is fulfilled by Sales creating orders on behalf of customers; customers track orders and use the portal for status and shipping—supporting customer-support communication.
- **Database**: Normalized schema, relationships (products ↔ orders, inventory ↔ stores/products), indexes for retrieval. Sensitive data (e.g. passwords) handled with hashing; customer communication preferences stored where needed.
- **Backend**: REST APIs, order processing with inventory updates, shipping status, validation and error handling.
- **Front-end**: Responsive layout, role-based flows (Sales, Warehouse, Customer), integration with backend. All main screens (Login, Dashboard, Products, Orders, Create Order, Inventory, Track Order, Analytics, Customers) are covered in wireframes and implemented.
- **Documentation**: README, API doc, user guide, wireframes (including Login and Customers), and inline comments where useful.

---

## License

This project is for educational/case study use.

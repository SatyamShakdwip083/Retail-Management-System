# RBAC (Role-Based Access Control) - FashionHub Retail

## Roles

| Role | Description |
|------|-------------|
| `CUSTOMER` | Online shopper; browse, order, track own orders |
| `STORE_MANAGER` | Monitor inventory, sales analytics, restock, discounts |
| `SALES_TEAM` | Create orders, check stock, update order status |
| `WAREHOUSE_TEAM` | Receive shipments, update inventory, pack & ship |
| `IT_ADMIN` | Full system access |
| `TOP_MANAGEMENT` | Business dashboards and analytics |

## Test Users (password: `password`)

| Email | Role |
|-------|------|
| satyamshakdwip@gmail.com | STORE_MANAGER |
| demo@fashionhub.in | SALES_TEAM |
| priyanka.sharma@gmail.com | CUSTOMER (default) |

## Database

- `customers.role` stores the role (CUSTOMER, STORE_MANAGER, etc.)
- `user_store_assignments` links users to stores for store-scoped access

Run the main `database/schema.sql` to create tables and seed data.

## Backend

- **Role enum**: `com.fashionhub.retail.security.Role`
- **UserPrincipal**: Holds userId, role, assignedStoreIds
- **SecurityConfig**: Path-based rules per role
- **Controllers**: Resource-level checks (e.g. CUSTOMER sees only own orders)

## Frontend

- **config/roles.js**: `ROLE_NAV`, `canAccess(feature, role)`
- **Sidebar / Navbar**: Filter nav items by role
- **ProtectedRoute**: `feature` prop restricts routes

## API Access Summary

| Endpoint | CUSTOMER | STORE_MANAGER | SALES_TEAM | WAREHOUSE | IT_ADMIN | TOP_MGMT |
|----------|----------|---------------|------------|-----------|----------|----------|
| GET /products | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| POST/PUT/DELETE /products | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ |
| GET /inventory | ❌ | ✅ | ✅ | ✅ | ✅ | ❌ |
| PUT /inventory | ❌ | ✅ | ❌ | ✅ | ✅ | ❌ |
| GET /orders | own only | ✅ | ✅ | ✅ | ✅ | ❌ |
| POST /orders | own only | ❌ | ✅ | ❌ | ✅ | ❌ |
| PATCH /orders (status) | ❌ | ✅ | ✅ | ✅ | ✅ | ❌ |
| GET /analytics | ❌ | ✅ | ❌ | ❌ | ✅ | ✅ |
| GET /customers (list) | ❌ | ✅ | ✅ | ❌ | ✅ | ❌ |
| GET /customers/:id | own only | ✅ | ✅ | ❌ | ✅ | ❌ |

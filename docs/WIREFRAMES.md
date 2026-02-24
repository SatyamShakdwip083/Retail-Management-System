# FashionHub Retail — Wireframes / UI Structure

*Week 1 deliverable: Screen layouts and navigation for all user interfaces.*

---

## 1. Global layout

- **Header**: Logo “FashionHub Retail” (left), horizontal nav (right): Dashboard, Products, Orders, New Order, Inventory, Track Order, Analytics, Customers. User name/role (e.g. “Satyam Shakdwip — CUSTOMER”) on far right when logged in.
- **Main**: Full-width content area; max-width container with padding for readability.
- **Footer**: Short line “FashionHub Retail Management System — Sales, Warehouse & Customer Portal”.

All screens use this shell. Layout is responsive: nav can wrap on small screens.

---

## 2. Dashboard (Store Managers / Home)

- **Page title**: “Dashboard” + short subtitle.
- **Summary cards** (4): Total Orders, Delivered, In Progress, Pending (each with a number).
- **Section**: “Recent Orders” with table columns — Order #, Customer, Status, Total, action “View” linking to Orders. “View all” link to Orders list.
- **Shortcuts** (2 cards): “Create Order” (→ New Order), “Inventory” (→ Inventory).

---

## 3. Products (Sales & Warehouse)

- **Page title**: “Products” + subtitle.
- **Filters**: Search by name (text), Category (text), in one row.
- **Table**: Columns — SKU, Name, Category, Price, Size / Color. Rows = products. Read-only list.

---

## 4. Orders (Sales)

- **Page title**: “Orders” + subtitle; **primary button** “New Order” (top right).
- **Filter**: Dropdown “Filter by status” (All, Pending, Confirmed, Processing, Shipped, Delivered, Cancelled).
- **Table**: Order #, Customer, Date, Status (badge), Total, **Actions** (Process / Mark Shipped / Delivered / Cancel depending on status).

---

## 5. New Order (Sales)

- **Page title**: “Create Order” + subtitle.
- **Form**:
  - **Customer**: Required dropdown (name and email).
  - **Order items**: Rows of [Product dropdown, Qty]. “Add line” and per-row “Remove”.
  - **Shipping address**: Line 1, Line 2, City, State, ZIP, Country (optional).
  - **Notes**: Optional text area.
  - **Buttons**: “Create Order” (primary), “Cancel” (secondary → back to Orders).

Validation: customer and at least one item with qty required. Errors shown above form.

---

## 6. Inventory (Warehouse)

- **Page title**: “Inventory” + subtitle.
- **Store selector**: Single dropdown “Store” (name and city).
- **Table** (when store selected): Product (SKU), Quantity, Reserved, Available, **Actions** (Edit).  
  In edit mode: quantity input + “Save” and “Cancel”.

---

## 7. Track Order (Customers)

- **Page title**: “Track Order” + subtitle (customer portal).
- **Search**: “Look up by” — Order number | Tracking number; text input; “Search” button.
- **Result — Order**: Card with Order #, Customer, Date, Status, Total, list of items (name × qty — line total).
- **Result — Shipping**: Card with Carrier, Tracking #, Status, Estimated delivery, Delivered (if applicable).

---

## 8. Analytics (Store Managers)

- **Page title**: “Analytics” + subtitle; **dropdown** “Last N days” (7, 30, 90).
- **Section**: “Order summary” — key-value list (Total orders, Pending, Confirmed, Processing, Shipped, Delivered, Cancelled).
- **Section**: “Product performance (revenue)” — table: Product (SKU), Quantity sold, Revenue. Top entries only.

---

## 9. Login (All users)

- **Page title**: “Login” or “Sign in”.
- **Form**: Email (required), Password (required). Optional “Remember me”. Buttons: “Login”, “Sign up” (if registration is enabled).
- **Errors**: Inline message for invalid credentials or network errors. Redirect to Dashboard (or home) on success.

---

## 10. Customers (Sales / Admin)

- **Page title**: “Customers” + subtitle (e.g. “Add and view customers. New customers can be selected when creating an order.”).
- **Add customer**: Form with First name, Last name, Email, Phone, Address (Line 1, Line 2, City, State, ZIP, Country). “Add customer” button.
- **All customers**: Table — Name, Email, Phone, City (or key fields). Optional actions: Edit, Delete. Empty state: “No customers yet” with prompt to add one.

---

## Navigation summary

| User role      | Primary screens                              |
|----------------|----------------------------------------------|
| Sales          | Products, Orders, New Order, Customers      |
| Warehouse      | Inventory, Products                         |
| Customers      | Track Order (after Login)                   |
| Store Managers | Dashboard, Orders, Analytics                |

**Login** is required for all users; after login, role may be shown in the header. All roles use the same app; access can be restricted later by role-based routing or backend permissions.

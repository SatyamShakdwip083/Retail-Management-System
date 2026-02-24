# FashionHub Retail — User Guide

This guide explains how to use the FashionHub Retail Management System for **Sales Team**, **Warehouse Team**, and **Customers**.

---

## Sales Team

### View product availability
1. Open **Products** from the top menu.
2. Use **Search by name** or **Category** to find items.
3. The list shows SKU, name, category, price, and size/color. Use this to recommend products and check availability before taking orders.

### Process orders
1. Go to **New Order**.
2. Select the **Customer** (required).
3. Add **Order items**: choose product and quantity for each line. Add more lines with **Add line**.
4. Enter **Shipping address** (optional if same as customer default).
5. Add **Notes** if needed (e.g. gift message).
6. Click **Create Order**. The system checks inventory, creates the order, reduces stock, and creates a shipping record. You’ll be taken to the Orders list.

### Track customer orders
1. Go to **Orders**.
2. Use **Filter by status** (Pending, Confirmed, Processing, Shipped, Delivered, Cancelled).
3. Use **Process** / **Mark Shipped** / **Delivered** to move the order through the workflow.
4. Use **Cancel** to cancel an order (only before it is shipped); inventory is restored automatically.

---

## Warehouse Team

### Monitor and update inventory
1. Go to **Inventory**.
2. Select a **Store** from the dropdown.
3. The table shows each product at that store: **Quantity**, **Reserved**, **Available**.
4. Click **Edit** on a row, change the **Quantity**, then click **Save** to update stock levels.

Use **Products** to see the full catalog and **Orders** to see what’s been sold if needed.

---

## Customers

Orders are created by the **Sales team** on behalf of customers (e.g. in-store or by phone). As a customer, you use the portal to **track your order** and view shipping details. Your profile and order history also support communication with customer support (e.g. when contacting support, they can look up your orders and shipping status).

### Track your order
1. Go to **Track Order**.
2. Choose **Order number** or **Tracking number**.
3. Enter the value (e.g. order number like `FH-ABC12DEF` or tracking number from your confirmation).
4. Click **Search**.

You’ll see:
- **Order**: order number, customer, date, status, total, and line items.
- **Shipping**: carrier, tracking number, status, estimated delivery, and actual delivery when applicable.

---

## Store Managers

### Dashboard
- Open **Dashboard** to see **Total Orders**, **Delivered**, **In Progress**, **Pending** and a **Recent Orders** table with quick links to Orders.

### Analytics
- Open **Analytics** to see:
  - **Order summary**: counts by status (pending, confirmed, processing, shipped, delivered, cancelled).
  - **Product performance**: quantity sold and revenue per product for the selected period (7, 30, or 90 days).

---

## Tips

- **Responsive use**: The app works on desktop, tablet, and mobile; use the menu to move between sections.
- **Order status flow**: PENDING → CONFIRMED → PROCESSING → SHIPPED → DELIVERED. Only orders that are not yet shipped can be cancelled.
- **Inventory**: Creating an order automatically decreases inventory. Cancelling an order restores stock.

For technical setup and API details, see the main [README](../README.md) and [API documentation](API.md).

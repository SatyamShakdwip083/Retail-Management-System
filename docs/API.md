# FashionHub Retail — API Documentation

Base URL: `http://localhost:8080/api` (or relative `/api` when using front-end proxy).

All request/response bodies are JSON. Paginated list endpoints return Spring Page format: `{ "content": [...], "totalElements": N, "totalPages": N, "size": N, "number": N }`.

---

## Products

| Method | Path | Description |
|--------|------|-------------|
| GET | `/products` | List products (optional query: `category`, `search`, `page`, `size`) |
| GET | `/products/{id}` | Get product by ID |
| GET | `/products/sku/{sku}` | Get product by SKU |
| POST | `/products` | Create product (body: ProductDto) |
| PUT | `/products/{id}` | Update product |
| DELETE | `/products/{id}` | Delete product |

**ProductDto**: `id`, `sku`, `name`, `description`, `category`, `unitPrice`, `costPrice`, `size`, `color`, `brand`, `isActive`.

---

## Customers

| Method | Path | Description |
|--------|------|-------------|
| GET | `/customers` | List customers (query: `page`, `size`) |
| GET | `/customers/{id}` | Get customer by ID |
| GET | `/customers/email/{email}` | Get customer by email |
| POST | `/customers` | Create customer (body: CustomerDto) |
| PUT | `/customers/{id}` | Update customer |
| DELETE | `/customers/{id}` | Delete customer |

**CustomerDto**: `id`, `email`, `firstName`, `lastName`, `phone`, `addressLine1`, `addressLine2`, `city`, `state`, `zip`, `country`, `communicationPreferences` (JSON object).

---

## Stores

| Method | Path | Description |
|--------|------|-------------|
| GET | `/stores` | List stores (query: `activeOnly=true`) |
| GET | `/stores/{id}` | Get store by ID |
| POST | `/stores` | Create store |
| PUT | `/stores/{id}` | Update store |

**StoreDto**: `id`, `name`, `address`, `city`, `state`, `zip`, `country`, `phone`, `isActive`.

---

## Orders

| Method | Path | Description |
|--------|------|-------------|
| GET | `/orders` | List orders (query: `customerId`, `status`, `page`, `size`) |
| GET | `/orders/{id}` | Get order by ID (includes items) |
| GET | `/orders/number/{orderNumber}` | Get order by order number |
| POST | `/orders` | Create order (body: CreateOrderRequest) — processes order, decreases inventory, creates shipping |
| PATCH | `/orders/{id}/status?status={status}` | Update order status (`PENDING`, `CONFIRMED`, `PROCESSING`, `SHIPPED`, `DELIVERED`, `CANCELLED`) |
| POST | `/orders/{id}/cancel` | Cancel order (restores inventory) |

**CreateOrderRequest**: `customerId`, `shippingAddressLine1`, `shippingAddressLine2`, `shippingCity`, `shippingState`, `shippingZip`, `shippingCountry`, `notes`, `items`: `[{ "productId", "quantity" }]`.

**OrderDto**: `id`, `orderNumber`, `customerId`, `customerName`, `orderDate`, `status`, `subtotal`, `taxAmount`, `shippingCost`, `totalAmount`, shipping address fields, `notes`, `orderItems`: `[{ "productId", "productName", "productSku", "quantity", "unitPrice", "lineTotal" }]`.

---

## Inventory

| Method | Path | Description |
|--------|------|-------------|
| GET | `/inventory/product/{productId}` | List inventory records for product (all stores) |
| GET | `/inventory/product/{productId}/available` | Total available quantity for product (all stores) |
| GET | `/inventory/store/{storeId}` | List inventory for store |
| GET | `/inventory/product/{productId}/store/{storeId}` | Get single inventory record |
| PUT | `/inventory/product/{productId}/store/{storeId}` | Update quantity (body: `{ "quantity": N }`) |

**InventoryDto**: `id`, `productId`, `productName`, `productSku`, `storeId`, `storeName`, `quantity`, `reservedQuantity`, `availableQuantity`.

---

## Shipping

| Method | Path | Description |
|--------|------|-------------|
| GET | `/shipping/{id}` | Get shipping by ID |
| GET | `/shipping/order/{orderId}` | Get shipping by order ID |
| GET | `/shipping/tracking/{trackingNumber}` | Get shipping by tracking number |
| GET | `/shipping/status/{status}` | List shipping by status |
| PATCH | `/shipping/{id}/status?status={status}` | Update shipping status |
| PATCH | `/shipping/{id}/tracking` | Update carrier/tracking (body: `{ "carrier", "trackingNumber" }`) |

**ShippingStatus**: `PENDING`, `PICKED_UP`, `IN_TRANSIT`, `OUT_FOR_DELIVERY`, `DELIVERED`, `EXCEPTION`.

**ShippingDto**: `id`, `orderId`, `orderNumber`, `carrier`, `trackingNumber`, `status`, `estimatedDeliveryDate`, `actualDeliveryDate`, `shippedAt`, `notes`.

---

## Analytics

| Method | Path | Description |
|--------|------|-------------|
| GET | `/analytics/sales-trends?startDate={ISO}&endDate={ISO}` | Sales trends by day (order count, total amount) |
| GET | `/analytics/product-performance` | Product performance (quantity sold, revenue). Optional: `startDate`, `endDate` (ISO) |
| GET | `/analytics/order-summary` | Order counts by status (`totalOrders`, `pending`, `confirmed`, `processing`, `shipped`, `delivered`, `cancelled`) |

---

## Error Responses

- **400** — Validation error or business rule (e.g. insufficient inventory). Body may include `message` or `errors` (field → message).
- **404** — Resource not found. Body: `{ "message": "..." }`.
- **500** — Server error.

All error bodies may include `status`, `message`, `timestamp`; validation includes `errors` map.

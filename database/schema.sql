-- FashionHub Retailers - System of Records Database Schema
-- MySQL 8.0+
-- Handles: Products, Orders, Inventory, Shipping, Customers
--
-- CLEAN + FRESH: Run this entire script to drop all tables and load fresh
-- Indian-style names, products, and product-matched images.

-- Create database and use it (safe to run multiple times)
CREATE DATABASE IF NOT EXISTS fashionhub_retail
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_unicode_ci;
USE fashionhub_retail;

SET FOREIGN_KEY_CHECKS = 0;

-- =============================================
-- STORES (Inventory locations)
-- =============================================
-- RESET TABLES for clean slate (Development Mode)
DROP TABLE IF EXISTS role_permissions;
DROP TABLE IF EXISTS user_store_assignments;
DROP TABLE IF EXISTS link_visits;
DROP TABLE IF EXISTS shipping;
DROP TABLE IF EXISTS order_items;
DROP TABLE IF EXISTS inventory;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS customers;
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS stores;

CREATE TABLE IF NOT EXISTS stores (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    address VARCHAR(255) NOT NULL,
    city VARCHAR(80) NOT NULL,
    state VARCHAR(50),
    zip VARCHAR(20),
    country VARCHAR(50) NOT NULL DEFAULT 'USA',
    phone VARCHAR(30),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_store_city (city),
    INDEX idx_store_active (is_active)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================
-- PRODUCTS
-- =============================================
CREATE TABLE IF NOT EXISTS products (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    sku VARCHAR(50) NOT NULL UNIQUE,
    name VARCHAR(200) NOT NULL,
    description TEXT,
    category VARCHAR(80) NOT NULL,
    unit_price DECIMAL(12, 2) NOT NULL CHECK (unit_price >= 0),
    cost_price DECIMAL(12, 2),
    size VARCHAR(20),
    color VARCHAR(50),
    brand VARCHAR(80),
    image_url VARCHAR(500),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_product_category (category),
    INDEX idx_product_sku (sku),
    INDEX idx_product_active (is_active),
    INDEX idx_product_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================
-- CUSTOMERS
-- =============================================
CREATE TABLE IF NOT EXISTS customers (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(150) NOT NULL UNIQUE,
    first_name VARCHAR(80) NOT NULL,
    last_name VARCHAR(80) NOT NULL,
    phone VARCHAR(30),
    address_line1 VARCHAR(255),
    address_line2 VARCHAR(255),
    city VARCHAR(80),
    state VARCHAR(50),
    zip VARCHAR(20),
    country VARCHAR(50) DEFAULT 'USA',
    communication_preferences JSON COMMENT 'e.g. {"email": true, "sms": false, "newsletter": true}',
    password VARCHAR(255) NOT NULL DEFAULT '$2a$10$dXJ3SW6G7P50lGmMkkmwe.20cQQubK3.HZWzG3YB1tlRy.fqvM/BG', -- BCrypt for 'password'
    role VARCHAR(20) NOT NULL DEFAULT 'CUSTOMER',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_customer_email (email),
    INDEX idx_customer_name (last_name, first_name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================
-- LINK VISITS (track shared link clicks and who joined / logged in)
-- =============================================
CREATE TABLE IF NOT EXISTS link_visits (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    visited_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    source VARCHAR(100) DEFAULT 'share_link',
    ref VARCHAR(200),
    visitor_key VARCHAR(100) NOT NULL,
    user_id BIGINT NULL,
    INDEX idx_visitor_key (visitor_key),
    INDEX idx_user_id (user_id),
    INDEX idx_visited_at (visited_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================
-- ORDERS
-- =============================================
CREATE TABLE IF NOT EXISTS orders (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    order_number VARCHAR(50) NOT NULL UNIQUE,
    customer_id BIGINT NOT NULL,
    order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status ENUM('PENDING', 'CONFIRMED', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED') NOT NULL DEFAULT 'PENDING',
    subtotal DECIMAL(12, 2) NOT NULL DEFAULT 0,
    tax_amount DECIMAL(12, 2) DEFAULT 0,
    shipping_cost DECIMAL(12, 2) DEFAULT 0,
    total_amount DECIMAL(12, 2) NOT NULL DEFAULT 0,
    shipping_address_line1 VARCHAR(255),
    shipping_address_line2 VARCHAR(255),
    shipping_city VARCHAR(80),
    shipping_state VARCHAR(50),
    shipping_zip VARCHAR(20),
    shipping_country VARCHAR(50),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_order_customer FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE RESTRICT,
    INDEX idx_order_customer (customer_id),
    INDEX idx_order_status (status),
    INDEX idx_order_date (order_date),
    INDEX idx_order_number (order_number)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================
-- ORDER_ITEMS (Orders can contain multiple products; Products in multiple orders)
-- =============================================
CREATE TABLE IF NOT EXISTS order_items (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    order_id BIGINT NOT NULL,
    product_id BIGINT NOT NULL,
    quantity INT NOT NULL CHECK (quantity > 0),
    unit_price DECIMAL(12, 2) NOT NULL,
    line_total DECIMAL(12, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_orderitem_order FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    CONSTRAINT fk_orderitem_product FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE RESTRICT,
    INDEX idx_orderitem_order (order_id),
    INDEX idx_orderitem_product (product_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================
-- INVENTORY (Product stock per store)
-- =============================================
CREATE TABLE IF NOT EXISTS inventory (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    product_id BIGINT NOT NULL,
    store_id BIGINT NOT NULL,
    quantity INT NOT NULL DEFAULT 0 CHECK (quantity >= 0),
    reserved_quantity INT NOT NULL DEFAULT 0 CHECK (reserved_quantity >= 0),
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_inventory_product FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    CONSTRAINT fk_inventory_store FOREIGN KEY (store_id) REFERENCES stores(id) ON DELETE CASCADE,
    UNIQUE KEY uk_inventory_product_store (product_id, store_id),
    INDEX idx_inventory_product (product_id),
    INDEX idx_inventory_store (store_id),
    INDEX idx_inventory_quantity (quantity)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================
-- SHIPPING
-- =============================================
CREATE TABLE IF NOT EXISTS shipping (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    order_id BIGINT NOT NULL UNIQUE,
    carrier VARCHAR(80),
    tracking_number VARCHAR(100),
    status ENUM('PENDING', 'PICKED_UP', 'IN_TRANSIT', 'OUT_FOR_DELIVERY', 'DELIVERED', 'EXCEPTION') NOT NULL DEFAULT 'PENDING',
    estimated_delivery_date DATE,
    actual_delivery_date TIMESTAMP NULL,
    shipped_at TIMESTAMP NULL,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_shipping_order FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    INDEX idx_shipping_order (order_id),
    INDEX idx_shipping_status (status),
    INDEX idx_shipping_tracking (tracking_number),
    INDEX idx_shipping_estimated (estimated_delivery_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================
-- ROLES & PERMISSIONS (DB-driven RBAC)
-- =============================================
CREATE TABLE IF NOT EXISTS roles (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    code VARCHAR(50) NOT NULL UNIQUE,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS permissions (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    code VARCHAR(80) NOT NULL UNIQUE,
    resource VARCHAR(50) NOT NULL,
    action VARCHAR(20) NOT NULL,
    description TEXT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS role_permissions (
    role_id BIGINT NOT NULL,
    permission_id BIGINT NOT NULL,
    PRIMARY KEY (role_id, permission_id),
    CONSTRAINT fk_rp_role FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE CASCADE,
    CONSTRAINT fk_rp_permission FOREIGN KEY (permission_id) REFERENCES permissions(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO roles (code, name, description) VALUES
('CUSTOMER', 'Customer', 'Online shopper; browse, order, track'),
('STORE_MANAGER', 'Store Manager', 'Monitor inventory, sales analytics, restock'),
('SALES_TEAM', 'Sales Team', 'Create orders, check stock, update status'),
('WAREHOUSE_TEAM', 'Warehouse Team', 'Receive shipments, update inventory, pack & ship'),
('IT_ADMIN', 'IT Admin', 'Full system access'),
('TOP_MANAGEMENT', 'Top Management', 'Business dashboards and analytics');

-- =============================================
-- USER STORE ASSIGNMENTS (RBAC - store-scoped roles)
-- =============================================
CREATE TABLE IF NOT EXISTS user_store_assignments (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    store_id BIGINT NOT NULL,
    role VARCHAR(30) NOT NULL DEFAULT 'STORE_MANAGER',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY uk_user_store (user_id, store_id),
    CONSTRAINT fk_usa_user FOREIGN KEY (user_id) REFERENCES customers(id) ON DELETE CASCADE,
    CONSTRAINT fk_usa_store FOREIGN KEY (store_id) REFERENCES stores(id) ON DELETE CASCADE,
    INDEX idx_usa_user (user_id),
    INDEX idx_usa_store (store_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

SET FOREIGN_KEY_CHECKS = 1;

-- =============================================
-- INDIA SEED DATA (FashionHub Retail — India)
-- All prices in INR. Stores, products, customers in Indian cities.
-- INSERT IGNORE = safe to re-run; skips rows that would duplicate.
-- =============================================

-- Stores (India only) — IDs 1–5
INSERT INTO stores (name, address, city, state, zip, country, phone) VALUES
('FashionHub Mumbai - Bandra', 'Linking Road, Bandra West', 'Mumbai', 'Maharashtra', '400050', 'India', '+91-22-2654-1234'),
('FashionHub Delhi - Connaught Place', 'Block C, Inner Circle, CP', 'New Delhi', 'Delhi', '110001', 'India', '+91-11-2334-5678'),
('FashionHub Bangalore - Koramangala', '80 Feet Road, Koramangala 5th Block', 'Bengaluru', 'Karnataka', '560095', 'India', '+91-80-2567-8901'),
('FashionHub Chennai - T Nagar', 'Pondy Bazaar, Thyagaraja Nagar', 'Chennai', 'Tamil Nadu', '600017', 'India', '+91-44-2434-1122'),
('FashionHub Hyderabad - Banjara Hills', 'Road No 12, Banjara Hills', 'Hyderabad', 'Telangana', '500034', 'India', '+91-40-2345-6789');

-- Products — Sarees, Kurtas (Men), Ethnic Wear (Women), Lehenga, Sherwani, Western Wear, Footwear, Accessories (28 total)
INSERT INTO products (sku, name, description, category, unit_price, cost_price, size, color, brand) VALUES
('FH-SAREE-001', 'Banarasi Silk Saree', 'Handwoven Banarasi silk saree with zari border', 'Sarees', 8999.00, 4200.00, 'One Size', 'Maroon', 'FashionHub Ethnic'),
('FH-SAREE-002', 'Kanjeevaram Cotton Saree', 'South Indian Kanjeevaram-style cotton saree', 'Sarees', 6499.00, 2800.00, 'One Size', 'Gold Red', 'FashionHub Ethnic'),
('FH-SAREE-003', 'Chiffon Printed Saree', 'Light chiffon saree with printed border', 'Sarees', 3299.00, 1200.00, 'One Size', 'Sky Blue', 'FashionHub Ethnic'),
('FH-SAREE-004', 'Tussar Silk Saree', 'Tussar silk with traditional motifs', 'Sarees', 7499.00, 3500.00, 'One Size', 'Mustard', 'FashionHub Ethnic'),
('FH-KURTA-001', 'Anarkali Kurta', 'Flowing Anarkali kurta with churidar', 'Kurtas (Men)', 2499.00, 950.00, 'M', 'Sage Green', 'FashionHub Ethnic'),
('FH-KURTA-002', 'Pathani Suit', 'Classic Pathani kurta and salwar set', 'Kurtas (Men)', 3299.00, 1400.00, 'L', 'Navy Blue', 'FashionHub Ethnic'),
('FH-KURTA-003', 'Straight-Cut Kurta', 'Casual straight cut cotton kurta', 'Kurtas (Men)', 1299.00, 450.00, 'L', 'Coral', 'FashionHub Ethnic'),
('FH-KURTA-004', 'Nehru Jacket', 'Formal Nehru jacket in linen blend', 'Kurtas (Men)', 3999.00, 1600.00, 'M', 'Black', 'FashionHub Ethnic'),
('FH-ETHNIC-001', 'Indo-Western Gown', 'Fusion gown with Indian embroidery', 'Ethnic Wear (Women)', 5499.00, 2200.00, 'S', 'Teal', 'FashionHub Ethnic'),
('FH-ETHNIC-002', 'Sharara Set', 'Designer sharara with crop top', 'Ethnic Wear (Women)', 4299.00, 1800.00, 'M', 'Pink', 'FashionHub Ethnic'),
('FH-ETHNIC-003', 'Salwar Kameez', 'Cotton salwar kameez set', 'Ethnic Wear (Women)', 1899.00, 750.00, 'L', 'White', 'FashionHub Ethnic'),
('FH-LEHENGA-001', 'Party Lehenga Choli', 'Embroidered lehenga with blouse and dupatta', 'Lehenga', 12999.00, 5500.00, 'M', 'Red', 'FashionHub Ethnic'),
('FH-LEHENGA-002', 'Designer Lehenga Set', 'Heavy work lehenga for wedding', 'Lehenga', 24999.00, 11000.00, 'M', 'Gold', 'FashionHub Ethnic'),
('FH-SHERWANI-001', 'Wedding Sherwani', 'Embroidered sherwani for wedding', 'Sherwani', 18999.00, 8000.00, 'L', 'Ivory', 'FashionHub Ethnic'),
('FH-SHERWANI-002', 'Jodhpuri Suit', 'Jodhpuri suit with stone work', 'Sherwani', 12999.00, 5200.00, 'M', 'Burgundy', 'FashionHub Ethnic'),
('FH-WEST-001', 'Cotton Palazzo Set', 'Kurti with palazzo and dupatta', 'Western Wear', 1599.00, 600.00, 'M', 'Printed', 'FashionHub'),
('FH-WEST-002', 'Men\'s Casual Shirt', 'Regular fit cotton shirt', 'Western Wear', 1499.00, 550.00, 'L', 'Blue', 'FashionHub'),
('FH-WEST-003', 'Women\'s Leggings', 'High-waist stretchable leggings', 'Western Wear', 799.00, 280.00, 'Free', 'Black', 'FashionHub'),
('FH-WEST-004', 'Men\'s Slim Fit Jeans', 'Dark wash slim fit denim jeans', 'Western Wear', 2299.00, 900.00, '32', 'Dark Blue', 'FashionHub'),
('FH-WEST-005', 'Women\'s Floral Maxi Dress', 'Summer floral print maxi dress', 'Western Wear', 1899.00, 750.00, 'M', 'Floral Pink', 'FashionHub'),
('FH-WEST-006', 'Men\'s Polo T-Shirt', 'Classic cotton polo t-shirt', 'Western Wear', 999.00, 350.00, 'L', 'White', 'FashionHub'),
('FH-FOOT-001', 'Women\'s Ethnic Mojaris', 'Embroidered traditional footwear', 'Footwear', 1499.00, 600.00, '38', 'Gold', 'FashionHub Ethnic'),
('FH-FOOT-002', 'Men\'s Leather Loafers', 'Formal tan leather loafers', 'Footwear', 3499.00, 1500.00, '42', 'Tan', 'FashionHub'),
('FH-FOOT-003', 'Running Shoes', 'Lightweight sports running shoes', 'Footwear', 2999.00, 1200.00, '43', 'Grey/Neon', 'FashionHub'),
('FH-ACC-001', 'Designer Jhumkas', 'Traditional jhumka earrings', 'Accessories', 999.00, 350.00, 'One Size', 'Gold', 'FashionHub'),
('FH-ACC-002', 'Silk Stole', 'Printed silk stole for saree or kurta', 'Accessories', 1499.00, 500.00, 'One Size', 'Multi', 'FashionHub'),
('FH-ACC-003', 'Leather Tote Bag', 'Genuine leather tote bag for office', 'Accessories', 4999.00, 2200.00, 'One Size', 'Brown', 'FashionHub'),
('FH-ACC-004', 'Embroidered Potli Bag', 'Traditional silk potli bag', 'Accessories', 899.00, 300.00, 'One Size', 'Red', 'FashionHub');

-- More products (sub-varieties and additional catalog)
INSERT INTO products (sku, name, description, category, unit_price, cost_price, size, color, brand) VALUES
('FH-SAREE-005', 'Georgette Party Saree', 'Elegant georgette saree with sequin work for parties', 'Sarees', 4599.00, 1800.00, 'One Size', 'Navy Blue', 'FashionHub Ethnic'),
('FH-SAREE-006', 'Cotton Linen Saree', 'Breathable cotton linen blend for daily wear', 'Sarees', 2199.00, 850.00, 'One Size', 'Saffron', 'FashionHub Ethnic'),
('FH-KURTA-005', 'Women\'s A-Line Kurta', 'Comfortable A-line kurta with side slits', 'Kurtas (Men)', 1699.00, 620.00, 'M', 'Mint Green', 'FashionHub Ethnic'),
('FH-KURTA-006', 'Chikankari Kurta', 'Lucknowi chikankari embroidered kurta', 'Kurtas (Men)', 2799.00, 1100.00, 'L', 'White', 'FashionHub Ethnic'),
('FH-ETHNIC-004', 'Anarkali Gown', 'Floor-length Anarkali style gown with embroidery', 'Ethnic Wear (Women)', 4999.00, 2000.00, 'M', 'Peach', 'FashionHub Ethnic'),
('FH-ETHNIC-005', 'Cape Sleeve Kurti', 'Trendy kurti with cape sleeves and palazzo', 'Ethnic Wear (Women)', 2299.00, 900.00, 'L', 'Lavender', 'FashionHub Ethnic'),
('FH-LEHENGA-003', 'A-Line Lehenga', 'Light A-line lehenga for sangeet or reception', 'Lehenga', 8999.00, 3800.00, 'S', 'Pink', 'FashionHub Ethnic'),
('FH-SHERWANI-003', 'Indo-Western Sherwani', 'Slim fit Indo-Western sherwani for occasions', 'Sherwani', 15999.00, 6800.00, 'M', 'Charcoal', 'FashionHub Ethnic'),
('FH-WEST-007', 'Women\'s Crop Top & Skirt', 'Casual crop top with high-waist skirt set', 'Western Wear', 1299.00, 480.00, 'S', 'Olive', 'FashionHub'),
('FH-WEST-008', 'Men\'s Formal Blazer', 'Single-breasted formal blazer for office', 'Western Wear', 4499.00, 1900.00, 'L', 'Navy', 'FashionHub'),
('FH-WEST-009', 'Women\'s Denim Jacket', 'Classic denim jacket with silver buttons', 'Western Wear', 2699.00, 1100.00, 'M', 'Light Blue', 'FashionHub'),
('FH-WEST-010', 'Men\'s Cargo Trousers', 'Utility cargo trousers with multiple pockets', 'Western Wear', 1899.00, 720.00, '32', 'Khaki', 'FashionHub'),
('FH-FOOT-004', 'Women\'s Block Heels', 'Comfortable block heel sandals for daily wear', 'Footwear', 1799.00, 700.00, '37', 'Beige', 'FashionHub'),
('FH-FOOT-005', 'Men\'s Kolhapuri Chappals', 'Handcrafted Kolhapuri leather chappals', 'Footwear', 1299.00, 500.00, '41', 'Brown', 'FashionHub Ethnic'),
('FH-ACC-005', 'Statement Necklace Set', 'Oxidised silver necklace with matching earrings', 'Accessories', 1299.00, 450.00, 'One Size', 'Silver', 'FashionHub'),
('FH-ACC-006', 'Beaded Clutch', 'Evening clutch with bead and stone work', 'Accessories', 1699.00, 650.00, 'One Size', 'Gold', 'FashionHub'),
('FH-ACC-007', 'Cotton Dupatta', 'Solid cotton dupatta for kurta or suit', 'Accessories', 599.00, 220.00, 'One Size', 'Yellow', 'FashionHub Ethnic'),
('FH-ACC-008', 'Bangle Set', 'Traditional lac bangle set of 12', 'Accessories', 499.00, 180.00, 'One Size', 'Red & Gold', 'FashionHub Ethnic');

-- Product images: searched and set to match product name (id 1–46). One unique image per product.
-- Sarees: Banarasi/Kanjeevaram/Chiffon/Tussar/Georgette/Cotton Linen. Kurtas: Anarkali/Pathani/Straight/Nehru/A-Line/Chikankari.
-- Ethnic: Indo-Western Gown/Sharara/Salwar/Anarkali Gown/Cape Kurti. Lehenga: Party red/Designer gold/A-Line pink.
-- Sherwani: Wedding/Jodhpuri/Indo-Western. Western: Palazzo/Shirt/Leggings/Jeans/Maxi/Polo/Crop/Blazer/Denim/Cargo.
-- Footwear: Mojaris/Loafers/Sneakers/Heels/Chappals. Accessories: Jhumkas/Stole/Tote/Potli/Necklace/Clutch/Dupatta/Bangles.
UPDATE products SET image_url = NULL WHERE id BETWEEN 1 AND 46;

-- One unique image per product; no reuse.
UPDATE products SET image_url = CASE id
  WHEN 1 THEN 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=400&h=400&fit=crop&q=80'
  WHEN 2 THEN 'https://images.unsplash.com/photo-1654764746225-e63f5e90facd?w=400&h=400&fit=crop&q=80'
  WHEN 3 THEN 'https://images.unsplash.com/photo-1585531977323-8d57bac2121b?w=400&h=400&fit=crop&q=80'
  WHEN 4 THEN 'https://images.unsplash.com/photo-1692992193981-d3d92fabd9cb?w=400&h=400&fit=crop&q=80'
  WHEN 5 THEN 'https://images.unsplash.com/photo-1760080838961-4208536db385?w=400&h=400&fit=crop&q=80'
  WHEN 6 THEN 'https://images.unsplash.com/photo-1584380931262-3d248d5ad468?w=400&h=400&fit=crop&q=80'
  WHEN 7 THEN 'https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=400&h=400&fit=crop&q=80'
  WHEN 8 THEN 'https://images.unsplash.com/photo-1727430228383-aa1fb59db8bf?w=400&h=400&fit=crop&q=80'
  WHEN 9 THEN 'https://images.unsplash.com/photo-1679006831648-7c9ea12e5807?w=400&h=400&fit=crop&q=80'
  WHEN 10 THEN 'https://images.unsplash.com/photo-1614951841462-92cb7e25f7fb?w=400&h=400&fit=crop&q=80'
  WHEN 11 THEN 'https://images.unsplash.com/photo-1717585679395-bbe39b5fb6bc?w=400&h=400&fit=crop&q=80'
  WHEN 12 THEN 'https://images.unsplash.com/photo-1762201698238-bf412e297016?w=400&h=400&fit=crop&q=80'
  WHEN 13 THEN 'https://images.unsplash.com/photo-1638456266087-09b1d160748b?w=400&h=400&fit=crop&q=80'
  WHEN 14 THEN 'https://images.unsplash.com/photo-1756376748107-12c98ec6b969?w=400&h=400&fit=crop&q=80'
  WHEN 15 THEN 'https://images.unsplash.com/photo-1520975918318-3e8c6dc2c1a9?w=400&h=400&fit=crop&q=80'
  WHEN 16 THEN 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=400&fit=crop&q=80'
  WHEN 17 THEN 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=400&fit=crop&q=80'
  WHEN 18 THEN 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=400&fit=crop&q=80'
  WHEN 19 THEN 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=400&fit=crop&q=80'
  WHEN 20 THEN 'https://images.unsplash.com/photo-1759992878304-9470cac72939?w=400&h=400&fit=crop&q=80'
  WHEN 21 THEN 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400&h=400&fit=crop&q=80'
  WHEN 22 THEN 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=400&fit=crop&q=80'
  WHEN 23 THEN 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=400&h=400&fit=crop&q=80'
  WHEN 24 THEN 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop&q=80'
  WHEN 25 THEN 'https://images.unsplash.com/photo-1743794444092-3ad1ab04f968?w=400&h=400&fit=crop&q=80'
  WHEN 26 THEN 'https://images.unsplash.com/photo-1527167598984-8802d8028eea?w=400&h=400&fit=crop&q=80'
  WHEN 27 THEN 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop&q=80'
  WHEN 28 THEN 'https://images.unsplash.com/photo-1591561954557-26941169b49e?w=400&h=400&fit=crop&q=80'
  WHEN 29 THEN 'https://images.unsplash.com/photo-1640745690845-4d6aa890811d?w=400&h=400&fit=crop&q=80'
  WHEN 30 THEN 'https://images.unsplash.com/photo-1756483510889-dd6c3d9e0a17?w=400&h=400&fit=crop&q=80'
  WHEN 31 THEN 'https://images.unsplash.com/photo-1618060932019-7847e29a89ae?w=400&h=400&fit=crop&q=80'
  WHEN 32 THEN 'https://images.unsplash.com/photo-1580654712602-e92c91c6b63c?w=400&h=400&fit=crop&q=80'
  WHEN 33 THEN 'https://images.unsplash.com/photo-1753996131416-e8b679994f6b?w=400&h=400&fit=crop&q=80'
  WHEN 34 THEN 'https://images.unsplash.com/photo-1733937140732-2cc70a1d7017?w=400&h=400&fit=crop&q=80'
  WHEN 35 THEN 'https://images.unsplash.com/photo-1609250291996-bc572b0f6f5a?w=400&h=400&fit=crop&q=80'
  WHEN 36 THEN 'https://images.unsplash.com/photo-1535295972055-1c762f4483e5?w=400&h=400&fit=crop&q=80'
  WHEN 37 THEN 'https://images.unsplash.com/photo-1554468838-24cf67583ed8?w=400&h=400&fit=crop&q=80'
  WHEN 38 THEN 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&h=400&fit=crop&q=80'
  WHEN 39 THEN 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop&q=80'
  WHEN 40 THEN 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400&h=400&fit=crop&q=80'
  WHEN 41 THEN 'https://images.unsplash.com/photo-1571617026489-d086c39f1159?w=400&h=400&fit=crop&q=80'
  WHEN 42 THEN 'https://images.unsplash.com/photo-1535050040180-e159cb2637f5?w=400&h=400&fit=crop&q=80'
  WHEN 43 THEN 'https://images.unsplash.com/photo-1748332544175-978b5fe7dea4?w=400&h=400&fit=crop&q=80'
  WHEN 44 THEN 'https://images.unsplash.com/photo-1486308510493-aa64833637bc?w=400&h=400&fit=crop&q=80'
  WHEN 45 THEN 'https://images.unsplash.com/photo-1743229995753-69be4b438204?w=400&h=400&fit=crop&q=80'
  WHEN 46 THEN 'https://images.unsplash.com/photo-1742891603547-950f510710d7?w=400&h=400&fit=crop&q=80'
  ELSE image_url
END WHERE id BETWEEN 1 AND 46;

-- Inventory: product_id 1–28 × store_id 1–5
INSERT IGNORE INTO inventory (product_id, store_id, quantity) VALUES
(1, 1, 25), (1, 2, 30), (1, 3, 20), (2, 1, 40), (2, 2, 35), (2, 4, 25), (3, 1, 60), (3, 2, 55), (3, 3, 50), (3, 4, 45), (3, 5, 40), (4, 1, 22), (4, 3, 18), (4, 5, 20),
(5, 1, 60), (5, 2, 55), (5, 3, 50), (5, 4, 45), (5, 5, 40), (6, 1, 35), (6, 2, 30), (6, 3, 25), (6, 4, 28), (6, 5, 22), (7, 1, 70), (7, 2, 65), (7, 3, 60), (7, 4, 55), (7, 5, 50), (8, 1, 20), (8, 2, 18), (8, 3, 15),
(9, 1, 22), (9, 2, 18), (9, 4, 20), (10, 1, 28), (10, 3, 30), (10, 5, 25), (11, 1, 70), (11, 2, 65), (11, 3, 60), (11, 4, 55), (11, 5, 50), (12, 1, 15), (12, 2, 12), (12, 3, 18), (12, 4, 10), (13, 1, 8), (13, 2, 6), (13, 3, 10),
(14, 1, 20), (14, 2, 18), (14, 3, 15), (14, 4, 12), (15, 1, 25), (15, 2, 22), (15, 3, 20), (16, 1, 80), (16, 2, 75), (16, 3, 70), (16, 4, 65), (16, 5, 60), (17, 1, 90), (17, 2, 85), (17, 3, 80), (17, 4, 75), (17, 5, 70),
(18, 1, 100), (18, 2, 95), (18, 3, 90), (18, 4, 85), (18, 5, 80), (19, 1, 50), (19, 2, 45), (19, 3, 55), (19, 4, 50), (19, 5, 48), (20, 1, 60), (20, 2, 55), (20, 3, 58), (20, 4, 52), (20, 5, 50),
(21, 1, 40), (21, 2, 38), (21, 3, 45), (22, 1, 35), (22, 2, 30), (22, 3, 32), (23, 1, 50), (23, 2, 48), (23, 3, 52), (24, 1, 55), (24, 2, 50), (24, 3, 48), (25, 1, 45), (25, 2, 42), (25, 3, 40), (26, 1, 60), (26, 2, 55), (26, 3, 58),
(27, 1, 35), (27, 2, 32), (27, 3, 30), (28, 1, 50), (28, 2, 48), (28, 3, 45);

-- Inventory for new products (29–46)
INSERT IGNORE INTO inventory (product_id, store_id, quantity) VALUES
(29, 1, 30), (29, 2, 28), (29, 3, 25), (30, 1, 45), (30, 2, 40), (30, 3, 50), (30, 4, 35),
(31, 1, 55), (31, 2, 50), (31, 3, 48), (31, 4, 52), (31, 5, 45), (32, 1, 25), (32, 2, 22), (32, 3, 28),
(33, 1, 20), (33, 2, 18), (33, 4, 22), (34, 1, 35), (34, 2, 32), (34, 3, 38), (35, 1, 28), (35, 3, 30),
(36, 1, 12), (36, 2, 10), (36, 3, 15), (37, 1, 18), (37, 2, 16), (37, 3, 14), (37, 4, 12),
(38, 1, 65), (38, 2, 60), (38, 3, 58), (38, 4, 55), (38, 5, 50), (39, 1, 40), (39, 2, 38), (39, 3, 42),
(40, 1, 35), (40, 2, 32), (40, 3, 30), (41, 1, 48), (41, 2, 45), (41, 3, 50), (42, 1, 55), (42, 2, 52), (42, 3, 48),
(43, 1, 42), (43, 2, 40), (43, 3, 45), (44, 1, 38), (44, 2, 35), (44, 3, 40), (45, 1, 50), (45, 2, 48), (45, 3, 52),
(46, 1, 60), (46, 2, 55), (46, 3, 58), (46, 4, 50), (46, 5, 48);

-- Customers (India only). Login: satyamshakdwip@gmail.com / satyam (backend sets this on startup)
INSERT INTO customers (email, first_name, last_name, phone, address_line1, address_line2, city, state, zip, country, communication_preferences) VALUES
('satyamshakdwip@gmail.com', 'Satyam', 'Shakdwip', '+91-98765-43210', 'A-101, Green Valley', 'Andheri East', 'Mumbai', 'Maharashtra', '400069', 'India', '{"email": true, "sms": true, "newsletter": true}'),
('demo@fashionhub.in', 'Pradeep', 'Verma', '+91-98765-00000', 'FashionHub Demo', 'Bandra West', 'Mumbai', 'Maharashtra', '400050', 'India', '{"email": true, "sms": true, "newsletter": true}'),
('priyanka.sharma@gmail.com', 'Priyanka', 'Sharma', '+91-98765-43210', 'A-102, Green Valley Apartments', 'Andheri East', 'Mumbai', 'Maharashtra', '400069', 'India', '{"email": true, "sms": true, "newsletter": true}'),
('rahul.kapoor@yahoo.co.in', 'Rahul', 'Kapoor', '+91-98112-34567', '45, Defence Colony', 'South Delhi', 'New Delhi', 'Delhi', '110024', 'India', '{"email": true, "sms": false, "newsletter": true}'),
('ananya.reddy@outlook.com', 'Ananya', 'Reddy', '+91-99887-76655', 'Block B, Prestige Oakwood', 'Whitefield', 'Bengaluru', 'Karnataka', '560066', 'India', '{"email": true, "sms": true, "newsletter": true}'),
('vikram.iyer@gmail.com', 'Vikram', 'Iyer', '+91-94444-12345', '12, R.A. Puram', '2nd Main Road', 'Chennai', 'Tamil Nadu', '600028', 'India', '{"email": true, "sms": true, "newsletter": false}'),
('kavitha.nair@rediffmail.com', 'Kavitha', 'Nair', '+91-97000-54321', 'Plot 78, Jubilee Hills', 'Hyderabad', 'Hyderabad', 'Telangana', '500034', 'India', '{"email": true, "sms": true, "newsletter": true}'),
('arjun.mehta@gmail.com', 'Arjun', 'Mehta', '+91-98989-01234', 'B-204, Hiranandani Gardens', 'Powai', 'Mumbai', 'Maharashtra', '400076', 'India', '{"email": true, "sms": false, "newsletter": true}'),
('deepa.venkat@gmail.com', 'Deepa', 'Venkat', '+91-97654-32109', 'C-5, Adyar', 'Chennai', 'Chennai', 'Tamil Nadu', '600020', 'India', '{"email": true, "sms": true, "newsletter": true}'),
('suresh.pillai@gmail.com', 'Suresh', 'Pillai', '+91-96543-21098', 'MG Road', 'Ernakulam', 'Kochi', 'Kerala', '682016', 'India', '{"email": true, "sms": false, "newsletter": true}'),
('meera.desai@yahoo.in', 'Meera', 'Desai', '+91-95432-10987', 'Satellite Road', 'Ahmedabad', 'Ahmedabad', 'Gujarat', '380015', 'India', '{"email": true, "sms": true, "newsletter": true}'),
('rajesh.gupta@gmail.com', 'Rajesh', 'Gupta', '+91-94321-09876', 'Park Street', 'Kolkata', 'Kolkata', 'West Bengal', '700016', 'India', '{"email": true, "sms": true, "newsletter": false}'),
('pooja.singh@gmail.com', 'Pooja', 'Singh', '+91-93210-98765', 'Gomti Nagar', 'Lucknow', 'Lucknow', 'Uttar Pradesh', '226010', 'India', '{"email": true, "sms": true, "newsletter": true}'),
('karthik.murthy@outlook.com', 'Karthik', 'Murthy', '+91-92109-87654', 'Jayanagar 4th Block', '4th Block', 'Bengaluru', 'Karnataka', '560041', 'India', '{"email": true, "sms": false, "newsletter": true}'),
('neha.agarwal@gmail.com', 'Neha', 'Agarwal', '+91-91098-76543', 'Sector 18', 'Sector 18', 'Noida', 'Uttar Pradesh', '201301', 'India', '{"email": true, "sms": true, "newsletter": true}'),
('amit.bose@rediffmail.com', 'Amit', 'Bose', '+91-90123-45678', 'Salt Lake', 'Salt Lake Sector 5', 'Kolkata', 'West Bengal', '700091', 'India', '{"email": true, "sms": true, "newsletter": true}');

-- More Customers
INSERT IGNORE INTO customers (email, first_name, last_name, phone, address_line1, city, state, zip, country, communication_preferences) VALUES
('rohan.das@gmail.com', 'Rohan', 'Das', '+91-98765-00001', 'Palm Grove Heights', 'Gurgaon', 'Haryana', '122001', 'India', '{"email": true}'),
('swati.patel@gmail.com', 'Swati', 'Patel', '+91-98765-00002', 'Navrangpura', 'Ahmedabad', 'Gujarat', '380009', 'India', '{"email": true}'),
('vishal.singh@gmail.com', 'Vishal', 'Singh', '+91-98765-00003', 'Civil Lines', 'Jaipur', 'Rajasthan', '302006', 'India', '{"email": true}'),
('sneha.gupta@gmail.com', 'Sneha', 'Gupta', '+91-98765-00004', 'Kalyani Nagar', 'Pune', 'Maharashtra', '411006', 'India', '{"email": true}'),
('manoj.kumar@gmail.com', 'Manoj', 'Kumar', '+91-98765-00005', 'Patliputra Colony', 'Patna', 'Bihar', '800013', 'India', '{"email": true}');

-- Fix passwords for new customers
UPDATE customers SET password = '$2a$10$dXJ3SW6G7P50lGmMkkmwe.20cQQubK3.HZWzG3YB1tlRy.fqvM/BG'
WHERE password IS NULL OR password = '' OR LENGTH(password) < 59;

-- RBAC: Set roles for seed users (password: password for all)
UPDATE customers SET role = 'STORE_MANAGER' WHERE email = 'satyamshakdwip@gmail.com';
UPDATE customers SET role = 'SALES_TEAM' WHERE email = 'demo@fashionhub.in';
UPDATE customers SET role = 'WAREHOUSE_TEAM' WHERE email = 'rahul.kapoor@yahoo.co.in';
UPDATE customers SET role = 'IT_ADMIN' WHERE email = 'arjun.mehta@gmail.com';
UPDATE customers SET role = 'TOP_MANAGEMENT' WHERE email = 'meera.desai@yahoo.in';
-- Assign manager to store 1 (Mumbai)
INSERT IGNORE INTO user_store_assignments (user_id, store_id, role) 
SELECT c.id, 1, 'STORE_MANAGER' FROM customers c WHERE c.email = 'satyamshakdwip@gmail.com' LIMIT 1;

-- Orders (India, INR). GST 18% on subtotal; Delivery ₹99 (FREE when subtotal >= 5000)
INSERT INTO orders (order_number, customer_id, order_date, status, subtotal, tax_amount, shipping_cost, total_amount, shipping_address_line1, shipping_city, shipping_state, shipping_zip, shipping_country) VALUES
('FH-IN-1001', 1, DATE_SUB(NOW(), INTERVAL 2 DAY), 'DELIVERED', 11498.00, 2069.64, 99.00, 13666.64, 'A-102, Green Valley Apartments', 'Mumbai', 'Maharashtra', '400069', 'India'),
('FH-IN-1002', 2, DATE_SUB(NOW(), INTERVAL 5 DAY), 'DELIVERED', 3299.00, 593.82, 99.00, 3991.82, '45, Defence Colony', 'New Delhi', 'Delhi', '110024', 'India'),
('FH-IN-1003', 3, DATE_SUB(NOW(), INTERVAL 8 DAY), 'DELIVERED', 17498.00, 3149.64, 0.00, 20647.64, 'Block B, Prestige Oakwood', 'Bengaluru', 'Karnataka', '560066', 'India'),
('FH-IN-1004', 4, DATE_SUB(NOW(), INTERVAL 12 DAY), 'DELIVERED', 2499.00, 449.82, 99.00, 3047.82, '12, R.A. Puram', 'Chennai', 'Tamil Nadu', '600028', 'India'),
('FH-IN-1005', 5, DATE_SUB(NOW(), INTERVAL 15 DAY), 'PROCESSING', 6499.00, 1169.82, 99.00, 7767.82, 'Plot 78, Jubilee Hills', 'Hyderabad', 'Telangana', '500033', 'India'),
('FH-IN-1006', 6, DATE_SUB(NOW(), INTERVAL 1 DAY), 'SHIPPED', 1899.00, 341.82, 99.00, 2339.82, 'B-204, Hiranandani Gardens', 'Mumbai', 'Maharashtra', '400076', 'India'),
('FH-IN-1007', 7, DATE_SUB(NOW(), INTERVAL 3 DAY), 'CONFIRMED', 8999.00, 1619.82, 99.00, 10717.82, 'C-5, Adyar', 'Chennai', 'Tamil Nadu', '600020', 'India'),
('FH-IN-1008', 8, DATE_SUB(NOW(), INTERVAL 20 DAY), 'DELIVERED', 3999.00, 719.82, 99.00, 4817.82, 'MG Road', 'Kochi', 'Kerala', '682016', 'India'),
('FH-IN-1009', 9, DATE_SUB(NOW(), INTERVAL 25 DAY), 'DELIVERED', 5499.00, 989.82, 99.00, 6587.82, 'Satellite Road', 'Ahmedabad', 'Gujarat', '380015', 'India');

-- Recent/Today's Orders (GST 18%, Delivery ₹99 or FREE >= 5000)
INSERT INTO orders (order_number, customer_id, order_date, status, subtotal, tax_amount, shipping_cost, total_amount, shipping_address_line1, shipping_city, shipping_country) VALUES
('FH-IN-1011', 11, NOW(), 'PENDING', 2499.00, 449.82, 99.00, 3047.82, 'Gomti Nagar', 'Lucknow', 'India'),
('FH-IN-1012', 12, NOW(), 'PROCESSING', 899.00, 161.82, 99.00, 1159.82, 'Jayanagar', 'Bengaluru', 'India'),
('FH-IN-1013', 13, DATE_SUB(NOW(), INTERVAL 2 HOUR), 'CONFIRMED', 3499.00, 629.82, 99.00, 4227.82, 'Sector 18', 'Noida', 'India');

-- Historical Orders for graphs (GST 18%, Delivery ₹99 or FREE >= 5000)
INSERT INTO orders (order_number, customer_id, order_date, status, subtotal, tax_amount, shipping_cost, total_amount, shipping_address_line1, shipping_city, shipping_country) VALUES
('FH-IN-1014', 1, DATE_SUB(NOW(), INTERVAL 35 DAY), 'DELIVERED', 5000.00, 900.00, 0.00, 5900.00, 'Mumbai', 'Mumbai', 'India'),
('FH-IN-1015', 2, DATE_SUB(NOW(), INTERVAL 32 DAY), 'DELIVERED', 7500.00, 1350.00, 0.00, 8850.00, 'Delhi', 'Delhi', 'India'),
('FH-IN-1016', 3, DATE_SUB(NOW(), INTERVAL 28 DAY), 'DELIVERED', 2200.00, 396.00, 99.00, 2695.00, 'Bangalore', 'Bangalore', 'India'),
('FH-IN-1017', 4, DATE_SUB(NOW(), INTERVAL 25 DAY), 'DELIVERED', 12000.00, 2160.00, 0.00, 14160.00, 'Chennai', 'Chennai', 'India'),
('FH-IN-1018', 5, DATE_SUB(NOW(), INTERVAL 22 DAY), 'DELIVERED', 3000.00, 540.00, 99.00, 3639.00, 'Hyderabad', 'Hyderabad', 'India'),
('FH-IN-1019', 6, DATE_SUB(NOW(), INTERVAL 18 DAY), 'DELIVERED', 4500.00, 810.00, 99.00, 5409.00, 'Mumbai', 'Mumbai', 'India'),
('FH-IN-1020', 7, DATE_SUB(NOW(), INTERVAL 15 DAY), 'DELIVERED', 9000.00, 1620.00, 0.00, 10620.00, 'Chennai', 'Chennai', 'India'),
('FH-IN-1021', 8, DATE_SUB(NOW(), INTERVAL 12 DAY), 'DELIVERED', 6200.00, 1116.00, 0.00, 7316.00, 'Kochi', 'Kochi', 'India'),
('FH-IN-1022', 9, DATE_SUB(NOW(), INTERVAL 10 DAY), 'DELIVERED', 1500.00, 270.00, 99.00, 1869.00, 'Ahmedabad', 'Ahmedabad', 'India'),
('FH-IN-1023', 10, DATE_SUB(NOW(), INTERVAL 8 DAY), 'SHIPPED', 8000.00, 1440.00, 0.00, 9440.00, 'Kolkata', 'Kolkata', 'India'),
('FH-IN-1024', 11, DATE_SUB(NOW(), INTERVAL 6 DAY), 'PROCESSING', 3500.00, 630.00, 99.00, 4229.00, 'Lucknow', 'Lucknow', 'India'),
('FH-IN-1025', 12, DATE_SUB(NOW(), INTERVAL 4 DAY), 'CONFIRMED', 11000.00, 1980.00, 0.00, 12980.00, 'Bangalore', 'Bangalore', 'India'),
('FH-IN-1026', 13, DATE_SUB(NOW(), INTERVAL 3 DAY), 'PENDING', 2800.00, 504.00, 99.00, 3403.00, 'Noida', 'Noida', 'India'),
('FH-IN-1027', 14, DATE_SUB(NOW(), INTERVAL 1 DAY), 'PENDING', 5500.00, 990.00, 0.00, 6490.00, 'Kolkata', 'Kolkata', 'India');

-- Update Order Items for new orders
INSERT INTO order_items (order_id, product_id, quantity, unit_price, line_total) VALUES
(11, 10, 1, 2499.00, 2499.00),
(12, 18, 1, 799.00, 799.00),
(13, 5, 1, 2499.00, 2499.00);

-- Order items (reference orders 1–10, products 1–28)
INSERT INTO order_items (order_id, product_id, quantity, unit_price, line_total) VALUES
(1, 1, 1, 8999.00, 8999.00), (1, 5, 1, 2499.00, 2499.00),
(2, 6, 1, 3299.00, 3299.00),
(3, 12, 1, 12999.00, 12999.00), (3, 5, 2, 2499.00, 4998.00),
(4, 5, 1, 2499.00, 2499.00),
(5, 2, 1, 6499.00, 6499.00),
(6, 11, 1, 1899.00, 1899.00),
(7, 1, 1, 8999.00, 8999.00),
(8, 8, 1, 3999.00, 3999.00),
(9, 9, 1, 5499.00, 5499.00),
(10, 13, 1, 12999.00, 12999.00);

-- Shipping (for delivered/shipped orders)
INSERT INTO shipping (order_id, carrier, tracking_number, status, estimated_delivery_date, shipped_at, actual_delivery_date) VALUES
(1, 'Blue Dart', 'BDIN1234567890', 'DELIVERED', DATE_SUB(CURDATE(), INTERVAL 1 DAY), DATE_SUB(NOW(), INTERVAL 2 DAY), DATE_SUB(NOW(), INTERVAL 1 DAY)),
(2, 'Delhivery', 'DLV9876543210', 'DELIVERED', DATE_SUB(CURDATE(), INTERVAL 4 DAY), DATE_SUB(NOW(), INTERVAL 5 DAY), DATE_SUB(NOW(), INTERVAL 3 DAY)),
(3, 'DTDC', 'DTDC5556667770', 'DELIVERED', DATE_SUB(CURDATE(), INTERVAL 6 DAY), DATE_SUB(NOW(), INTERVAL 8 DAY), DATE_SUB(NOW(), INTERVAL 6 DAY)),
(4, 'India Post', 'IP123456789012', 'DELIVERED', DATE_SUB(CURDATE(), INTERVAL 10 DAY), DATE_SUB(NOW(), INTERVAL 12 DAY), DATE_SUB(NOW(), INTERVAL 10 DAY)),
(5, 'Blue Dart', 'BDIN5551234567', 'IN_TRANSIT', DATE_ADD(CURDATE(), INTERVAL 2 DAY), DATE_SUB(NOW(), INTERVAL 1 DAY), NULL),
(6, 'Delhivery', 'DLV1112223334', 'OUT_FOR_DELIVERY', CURDATE(), DATE_SUB(NOW(), INTERVAL 1 DAY), NULL),
(7, NULL, NULL, 'PENDING', NULL, NULL, NULL),
(8, 'DTDC', 'DTDC8889990001', 'DELIVERED', DATE_SUB(CURDATE(), INTERVAL 18 DAY), DATE_SUB(NOW(), INTERVAL 20 DAY), DATE_SUB(NOW(), INTERVAL 17 DAY)),
(9, 'India Post', 'IP987654321098', 'DELIVERED', DATE_SUB(CURDATE(), INTERVAL 23 DAY), DATE_SUB(NOW(), INTERVAL 25 DAY), DATE_SUB(NOW(), INTERVAL 22 DAY)),
(10, NULL, NULL, 'PENDING', NULL, NULL, NULL);

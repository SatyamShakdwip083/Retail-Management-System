-- RBAC Schema Additions for FashionHub Retail Management System
-- Run this AFTER the main schema.sql to add RBAC support
-- Extends customers.role and adds user_store_assignments for store-scoped roles

USE fashionhub_retail;

-- =============================================
-- USER STORE ASSIGNMENTS (for store-scoped roles)
-- Store Managers and Sales Team can be assigned to specific stores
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

-- Ensure customers.role supports all RBAC roles
-- Valid values: CUSTOMER, STORE_MANAGER, SALES_TEAM, WAREHOUSE_TEAM, IT_ADMIN, TOP_MANAGEMENT
-- Note: Existing 'MANAGER' maps to STORE_MANAGER for backward compatibility

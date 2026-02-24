package com.fashionhub.retail.security;

import java.util.Set;

/**
 * RBAC roles for FashionHub Retail Management System.
 * Maps to customers.role column and Spring Security authority ROLE_*.
 */
public enum Role {
    CUSTOMER,
    STORE_MANAGER,
    SALES_TEAM,
    WAREHOUSE_TEAM,
    IT_ADMIN,
    TOP_MANAGEMENT;

    /** Legacy: MANAGER maps to STORE_MANAGER for backward compatibility. */
    public static Role fromString(String value) {
        if (value == null || value.isBlank()) return CUSTOMER;
        String v = value.toUpperCase().trim();
        if ("MANAGER".equals(v)) return STORE_MANAGER;
        try {
            return valueOf(v);
        } catch (IllegalArgumentException e) {
            return CUSTOMER;
        }
    }

    /** Spring Security authority string (e.g. ROLE_STORE_MANAGER). */
    public String authority() {
        return "ROLE_" + name();
    }

    public boolean isStoreManager() { return this == STORE_MANAGER; }
    public boolean isSalesTeam() { return this == SALES_TEAM; }
    public boolean isWarehouseTeam() { return this == WAREHOUSE_TEAM; }
    public boolean isCustomer() { return this == CUSTOMER; }
    public boolean isItAdmin() { return this == IT_ADMIN; }
    public boolean isTopManagement() { return this == TOP_MANAGEMENT; }

    /** Roles that can view sales analytics. */
    public boolean canViewAnalytics() {
        return Set.of(STORE_MANAGER, IT_ADMIN, TOP_MANAGEMENT).contains(this);
    }

    /** Roles that can view all orders (not just own). TOP_MANAGEMENT cannot view orders. */
    public boolean canViewAllOrders() {
        return Set.of(STORE_MANAGER, SALES_TEAM, WAREHOUSE_TEAM, IT_ADMIN).contains(this);
    }

    /** Roles that can create orders on behalf of customers. */
    public boolean canCreateOrders() {
        return Set.of(SALES_TEAM, IT_ADMIN).contains(this);
    }

    /** Roles that can update inventory. */
    public boolean canUpdateInventory() {
        return Set.of(STORE_MANAGER, WAREHOUSE_TEAM, IT_ADMIN).contains(this);
    }

    /** Roles that can update shipping/tracking. */
    public boolean canUpdateShipping() {
        return Set.of(WAREHOUSE_TEAM, IT_ADMIN).contains(this);
    }

    /** Roles that can manage products (CRUD). */
    public boolean canManageProducts() {
        return IT_ADMIN == this;
    }

    /** Roles that can manage customers (full CRUD). */
    public boolean canManageCustomers() {
        return Set.of(SALES_TEAM, IT_ADMIN).contains(this);
    }

    /** Roles that can list all customers. */
    public boolean canListCustomers() {
        return Set.of(STORE_MANAGER, SALES_TEAM, IT_ADMIN).contains(this);
    }

    /** Roles that can view inventory. CUSTOMER and TOP_MANAGEMENT cannot. */
    public boolean canViewInventory() {
        return Set.of(STORE_MANAGER, SALES_TEAM, WAREHOUSE_TEAM, IT_ADMIN).contains(this);
    }

    /** Roles that can access admin endpoints. */
    public boolean isAdmin() {
        return IT_ADMIN == this;
    }
}

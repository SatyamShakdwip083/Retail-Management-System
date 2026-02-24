/**
 * RBAC: Role-based visibility for UI elements.
 * Roles: CUSTOMER, STORE_MANAGER, SALES_TEAM, WAREHOUSE_TEAM, IT_ADMIN, TOP_MANAGEMENT
 */

export const ROLES = {
  CUSTOMER: 'CUSTOMER',
  STORE_MANAGER: 'STORE_MANAGER',
  SALES_TEAM: 'SALES_TEAM',
  WAREHOUSE_TEAM: 'WAREHOUSE_TEAM',
  IT_ADMIN: 'IT_ADMIN',
  TOP_MANAGEMENT: 'TOP_MANAGEMENT',
};

// Legacy: MANAGER maps to STORE_MANAGER
export const normalizeRole = (role) => {
  if (!role) return ROLES.CUSTOMER;
  const r = String(role).toUpperCase();
  return r === 'MANAGER' ? ROLES.STORE_MANAGER : r;
};

/** Display label for role in UI (Admin not Manager for IT_ADMIN) */
export const roleDisplayName = (role) => {
  const r = normalizeRole(role);
  const labels = {
    [ROLES.CUSTOMER]: 'Customer',
    [ROLES.STORE_MANAGER]: 'Store Manager',
    [ROLES.SALES_TEAM]: 'Sales Team',
    [ROLES.WAREHOUSE_TEAM]: 'Warehouse',
    [ROLES.IT_ADMIN]: 'Admin',
    [ROLES.TOP_MANAGEMENT]: 'Top Management',
  };
  return labels[r] || r;
};

// Which roles can access each nav item (matches backend RBAC)
export const ROLE_NAV = {
  dashboard: [ROLES.CUSTOMER, ROLES.STORE_MANAGER, ROLES.SALES_TEAM, ROLES.WAREHOUSE_TEAM, ROLES.IT_ADMIN, ROLES.TOP_MANAGEMENT],
  products: [ROLES.CUSTOMER, ROLES.STORE_MANAGER, ROLES.SALES_TEAM, ROLES.WAREHOUSE_TEAM, ROLES.IT_ADMIN, ROLES.TOP_MANAGEMENT],
  orders: [ROLES.CUSTOMER, ROLES.STORE_MANAGER, ROLES.SALES_TEAM, ROLES.WAREHOUSE_TEAM, ROLES.IT_ADMIN], // TOP_MANAGEMENT: analytics only, no orders
  newOrder: [ROLES.CUSTOMER, ROLES.SALES_TEAM, ROLES.IT_ADMIN], // Customer places order for self; staff for any customer
  customers: [ROLES.STORE_MANAGER, ROLES.SALES_TEAM, ROLES.IT_ADMIN],
  inventory: [ROLES.STORE_MANAGER, ROLES.SALES_TEAM, ROLES.WAREHOUSE_TEAM, ROLES.IT_ADMIN], // CUSTOMER and TOP_MANAGEMENT cannot view inventory
  track: [ROLES.CUSTOMER, ROLES.STORE_MANAGER, ROLES.SALES_TEAM, ROLES.WAREHOUSE_TEAM, ROLES.IT_ADMIN, ROLES.TOP_MANAGEMENT],
  analytics: [ROLES.STORE_MANAGER, ROLES.IT_ADMIN, ROLES.TOP_MANAGEMENT],
};

export const canAccess = (feature, role) => {
  const r = normalizeRole(role);
  const allowed = ROLE_NAV[feature];
  return allowed ? allowed.includes(r) : false;
};

/** Manager & staff can cancel, process, mark shipped/delivered. Customer can only cancel own order. */
export const canUpdateOrderStatus = (role) => {
  const r = normalizeRole(role);
  return [ROLES.STORE_MANAGER, ROLES.SALES_TEAM, ROLES.WAREHOUSE_TEAM, ROLES.IT_ADMIN].includes(r);
};

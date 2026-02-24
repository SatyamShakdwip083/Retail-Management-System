const API_BASE = '/api';

const getAuthHeader = () => {
  const token = localStorage.getItem('token');
  return token ? { 'Authorization': `Bearer ${token}` } : {};
};

async function request(path, options = {}) {
  const url = path.startsWith('http') ? path : `${API_BASE}${path}`;
  const headers = {
    'Content-Type': 'application/json',
    ...getAuthHeader(),
    ...options.headers
  };

  const res = await fetch(url, {
    ...options,
    headers,
  });

  if (res.status === 401) {
    // Redirect to login if unauthorized
    if (!window.location.pathname.startsWith('/login')) {
      // Optional: Clear storage and redirect
      // localStorage.removeItem('token');
      // window.location.href = '/login';
    }
  }

  if (!res.ok) {
    let err;
    const contentType = res.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      err = await res.json().catch(() => ({ message: res.statusText }));
    } else {
      const text = await res.text();
      err = { message: text || res.statusText };
    }

    let msg = err.message || (err.errors && typeof err.errors === 'object'
      ? Object.entries(err.errors).map(([k, v]) => `${k}: ${v}`).join(', ')
      : null) || res.statusText;
    if (res.status === 401 && !msg) msg = 'Invalid email or password. Use password: password for seed accounts.';
    if (res.status === 401 && (msg === 'Unauthorized' || msg === '')) msg = 'Invalid email or password. Use password: password for seed accounts.';
    throw new Error(msg || 'An unexpected error occurred');
  }
  if (res.status === 204) return null;
  return res.json();
}

// Build query string, omitting undefined/null/empty values
function toQueryString(params) {
  const sp = new URLSearchParams();
  Object.entries(params || {}).forEach(([key, value]) => {
    if (value != null && value !== '') sp.set(key, value);
  });
  const qs = sp.toString();
  return qs ? `?${qs}` : '';
}

export const api = {
  auth: {
    login: (credentials) => request('/auth/login', { method: 'POST', body: JSON.stringify(credentials) }),
    register: (data) => request('/auth/register', { method: 'POST', body: JSON.stringify(data) }),
  },
  products: {
    list: (params) => {
      return request(`/products${toQueryString(params)}`);
    },
    get: (id) => request(`/products/${id}`),
    create: (body) => request('/products', { method: 'POST', body: JSON.stringify(body) }),
    update: (id, body) => request(`/products/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
    delete: (id) => request(`/products/${id}`, { method: 'DELETE' }),
  },
  customers: {
    list: (params) => request(`/customers${toQueryString(params)}`),
    get: (id) => request(`/customers/${id}`),
    create: (body) => request('/customers', { method: 'POST', body: JSON.stringify(body) }),
    update: (id, body) => request(`/customers/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  },
  stores: {
    list: (activeOnly) => request(`/stores?activeOnly=${!!activeOnly}`),
    get: (id) => request(`/stores/${id}`),
  },
  orders: {
    list: (params) => request(`/orders${toQueryString(params)}`),
    get: (id) => request(`/orders/${id}`),
    byNumber: (num) => request(`/orders/number/${num}`),
    create: (body) => request('/orders', { method: 'POST', body: JSON.stringify(body) }),
    updateStatus: (id, status) => request(`/orders/${id}/status?status=${status}`, { method: 'PATCH' }),
    cancel: (id) => request(`/orders/${id}/cancel`, { method: 'POST' }),
  },
  inventory: {
    byProduct: (productId) => request(`/inventory/product/${productId}`),
    available: (productId) => request(`/inventory/product/${productId}/available`),
    byStore: (storeId) => request(`/inventory/store/${storeId}`),
    update: (productId, storeId, quantity) =>
      request(`/inventory/product/${productId}/store/${storeId}`, {
        method: 'PUT',
        body: JSON.stringify({ quantity }),
      }),
  },
  shipping: {
    byOrder: (orderId) => request(`/shipping/order/${orderId}`),
    byTracking: (trackingNumber) => request(`/shipping/tracking/${encodeURIComponent(trackingNumber)}`),
    updateStatus: (id, status) => request(`/shipping/${id}/status?status=${status}`, { method: 'PATCH' }),
  },
  analytics: {
    salesTrends: (start, end) =>
      request(`/analytics/sales-trends?startDate=${start}&endDate=${end}`),
    productPerformance: (start, end) => {
      let path = '/analytics/product-performance';
      if (start && end) path += `?startDate=${start}&endDate=${end}`;
      return request(path);
    },
    orderSummary: () => request('/analytics/order-summary'),
  },
  track: {
    visit: (body) => request('/track/visit', { method: 'POST', body: JSON.stringify(body) }),
    joined: (body) => request('/track/joined', { method: 'POST', body: JSON.stringify(body) }),
    stats: () => request('/track/stats'),
  },
};

/** Unique key for this browser session (for link click / join tracking). */
export function getVisitorKey() {
  let key = sessionStorage.getItem('visitor_key');
  if (!key) {
    key = 'v_' + Math.random().toString(36).slice(2) + '_' + Date.now();
    sessionStorage.setItem('visitor_key', key);
  }
  return key;
}

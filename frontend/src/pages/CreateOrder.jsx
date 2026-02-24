import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';
import { Button, Card, Input, PageHeader } from '../components/ui';
import { ROLES } from '../config/roles';

export default function CreateOrder() {
  const navigate = useNavigate();
  const toast = useToast();
  const { user } = useAuth();
  const isCustomer = user?.role === ROLES.CUSTOMER;
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [customerId, setCustomerId] = useState('');
  const [items, setItems] = useState([{ productId: '', quantity: 1 }]);
  const [shipping, setShipping] = useState({ line1: '', line2: '', city: '', state: '', zip: '', country: 'India' });
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isCustomer) {
      api.customers.list({ size: 200 })
        .then((d) => setCustomers(d?.content ?? d ?? []))
        .catch(() => setCustomers([]));
    }
    api.products.list({ size: 200 })
      .then((d) => setProducts(d?.content ?? d ?? []))
      .catch(() => setProducts([]));
  }, [isCustomer]);

  useEffect(() => {
    if (isCustomer && user?.id) setCustomerId(String(user.id));
  }, [isCustomer, user?.id]);

  const addLine = () => setItems((prev) => [...prev, { productId: '', quantity: 1 }]);
  const removeLine = (i) => setItems((prev) => prev.filter((_, idx) => idx !== i));
  const setLine = (i, field, value) => {
    setItems((prev) => {
      const next = [...prev];
      next[i] = { ...next[i], [field]: field === 'quantity' ? parseInt(value, 10) || 1 : value };
      return next;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const effectiveCustomerId = isCustomer ? user?.id : customerId;
    if (!effectiveCustomerId) {
      setError(isCustomer ? 'Please sign in to place an order' : 'Select a customer');
      return;
    }
    const validItems = items.filter((row) => row.productId && row.quantity > 0);
    if (validItems.length === 0) {
      setError('Add at least one product with quantity');
      return;
    }
    setSubmitting(true);
    api.orders
      .create({
        customerId: Number(effectiveCustomerId),
        items: validItems.map((row) => ({ productId: Number(row.productId), quantity: row.quantity })),
        shippingAddressLine1: shipping.line1 || undefined,
        shippingAddressLine2: shipping.line2 || undefined,
        shippingCity: shipping.city || undefined,
        shippingState: shipping.state || undefined,
        shippingZip: shipping.zip || undefined,
        shippingCountry: shipping.country || undefined,
        notes: notes || undefined,
      })
      .then((order) => {
        toast.success(`Order ${order.orderNumber} created successfully`);
        navigate(`/orders?highlight=${order.id}`);
      })
      .catch((err) => {
        setError(err.message || 'Failed to create order');
        toast.error(err.message || 'Failed to create order');
        setSubmitting(false);
      });
  };

  return (
    <>
      <PageHeader
        title={isCustomer ? 'Place Order' : 'Create Order'}
        subtitle={isCustomer ? 'Add products and shipping address to place your order.' : 'Process a new customer order. Select customer, add items, and enter shipping address (Sales Team).'}
      />

      <form onSubmit={handleSubmit}>
        <Card className="mb-6">
          {error && (
            <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          {!isCustomer && (
            <div className="mb-6">
              <label className="mb-1.5 block text-sm font-semibold text-slate-800">Customer *</label>
              <select
                value={customerId}
                onChange={(e) => setCustomerId(e.target.value)}
                required
                className="w-full rounded-lg border-2 border-slate-200 bg-white px-4 py-3 text-slate-900 transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 hover:border-slate-300"
              >
                <option value="">Select customer</option>
                {customers.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.firstName} {c.lastName} — {c.email}
                  </option>
                ))}
              </select>
            </div>
          )}

          <h3 className="mb-4 text-base font-semibold text-slate-900">Order items</h3>
          {items.map((row, i) => (
            <div key={i} className="mb-4 flex flex-wrap items-end gap-4 rounded-lg border border-slate-200 bg-slate-50/50 p-4">
              <div className="min-w-0 flex-1">
                <label className="mb-1.5 block text-sm font-medium text-slate-700">Product</label>
                <select
                  value={row.productId}
                  onChange={(e) => setLine(i, 'productId', e.target.value)}
                  className="w-full rounded-lg border-2 border-slate-200 bg-white px-4 py-2.5 text-slate-900 transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 hover:border-slate-300"
                >
                  <option value="">Select product</option>
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} — ₹{Number(p.unitPrice).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </option>
                  ))}
                </select>
              </div>
              <div className="w-24">
                <Input
                  label="Qty"
                  type="number"
                  min={1}
                  value={row.quantity}
                  onChange={(e) => setLine(i, 'quantity', e.target.value)}
                  className="mb-0"
                />
              </div>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => removeLine(i)}
                disabled={items.length === 1}
              >
                Remove
              </Button>
            </div>
          ))}
          <Button type="button" variant="secondary" size="sm" onClick={addLine} className="mb-6">
            Add line
          </Button>

          <h3 className="mb-4 text-base font-semibold text-slate-900">Shipping address</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Address line 1" value={shipping.line1} onChange={(e) => setShipping((s) => ({ ...s, line1: e.target.value }))} />
            <Input label="Address line 2" value={shipping.line2} onChange={(e) => setShipping((s) => ({ ...s, line2: e.target.value }))} />
            <Input label="City" value={shipping.city} onChange={(e) => setShipping((s) => ({ ...s, city: e.target.value }))} />
            <Input label="State" value={shipping.state} onChange={(e) => setShipping((s) => ({ ...s, state: e.target.value }))} />
            <Input label="ZIP" value={shipping.zip} onChange={(e) => setShipping((s) => ({ ...s, zip: e.target.value }))} />
            <Input label="Country" value={shipping.country} onChange={(e) => setShipping((s) => ({ ...s, country: e.target.value }))} />
          </div>

          <Input label="Notes" type="textarea" value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} className="mt-4" />

          <div className="mt-8 flex flex-wrap gap-3 pt-6 border-t border-slate-200">
            <Button type="submit" variant="primary" loading={submitting} className="min-w-[140px]">
              Place Order
            </Button>
            <Button type="button" variant="secondary" onClick={() => navigate('/orders')}>
              Cancel
            </Button>
          </div>
        </Card>
      </form>
    </>
  );
}

import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { api } from '../api';
import { formatPrice, formatDate, formatDateShort } from '../utils/format';
import { Button, Card, Input, PageHeader, Badge, PriceBreakdown } from '../components/ui';

export default function TrackOrder() {
  const [searchParams] = useSearchParams();
  const qFromUrl = searchParams.get('q') ?? '';
  const [type, setType] = useState('number');
  const [value, setValue] = useState(qFromUrl);
  const [order, setOrder] = useState(null);
  const [shipping, setShipping] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (qFromUrl) setValue(qFromUrl);
  }, [qFromUrl]);

  const search = () => {
    if (!value.trim()) return;
    setError('');
    setOrder(null);
    setShipping(null);
    setLoading(true);
    if (type === 'number') {
      api.orders.byNumber(value.trim())
        .then((o) => {
          setOrder(o);
          return api.shipping.byOrder(o.id).then(setShipping).catch(() => setShipping(null));
        })
        .catch((e) => {
          setError(e.message);
          setOrder(null);
          setShipping(null);
        })
        .finally(() => setLoading(false));
    } else {
      api.shipping.byTracking(value.trim())
        .then((s) => {
          setShipping(s);
          return api.orders.get(s.orderId).then(setOrder);
        })
        .catch((e) => {
          setError(e.message);
          setShipping(null);
          setOrder(null);
        })
        .finally(() => setLoading(false));
    }
  };

  return (
    <>
      <PageHeader
        title="Track Order"
        subtitle="Look up your order by order number or tracking number. View status and delivery details (Customer Portal)."
      />

      <Card className="mb-6">
        <div className="flex flex-wrap items-end gap-4">
          <div className="min-w-0 flex-1 sm:max-w-[200px]">
            <label className="mb-1.5 block text-sm font-medium text-slate-700">Look up by</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-slate-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
            >
              <option value="number">Order number</option>
              <option value="tracking">Tracking number</option>
            </select>
          </div>
          <div className="min-w-0 flex-1 sm:max-w-[280px]">
            <Input
              label={type === 'number' ? 'Order number' : 'Tracking number'}
              placeholder={type === 'number' ? 'e.g. FH-ABC12DEF' : 'e.g. FH1234567890'}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && search()}
            />
          </div>
          <Button variant="primary" onClick={search} loading={loading}>
            Search
          </Button>
        </div>
      </Card>

      {error && (
        <Card className="mb-6 border-red-200 bg-red-50">
          <p className="text-sm text-red-700">{error}</p>
        </Card>
      )}

      {order && (
        <Card className="mb-6">
          <h2 className="font-display text-lg font-semibold text-slate-900 mb-4">Order {order.orderNumber}</h2>
          <dl className="grid gap-2 sm:grid-cols-2">
            <div><dt className="text-xs font-medium text-slate-500">Customer</dt><dd className="text-sm font-medium">{order.customerName}</dd></div>
            <div><dt className="text-xs font-medium text-slate-500">Date</dt><dd className="text-sm">{formatDate(order.orderDate)}</dd></div>
            <div><dt className="text-xs font-medium text-slate-500">Status</dt><dd><Badge status={order.status} /></dd></div>
          </dl>
          {order.orderItems?.length > 0 && (
            <div className="mt-4 border-t border-slate-200 pt-4">
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">Items</p>
              <ul className="space-y-1 text-sm text-slate-700">
                {order.orderItems.map((oi, i) => (
                  <li key={i}>
                    {oi.productId ? (
                      <Link to={`/products/${oi.productId}`} className="text-primary-600 hover:text-primary-700 hover:underline font-medium">
                        {oi.productName}
                      </Link>
                    ) : (
                      <span className="font-medium">{oi.productName}</span>
                    )}
                    {' × '}{oi.quantity} — {formatPrice(oi.lineTotal)}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="mt-4 pt-4 border-t border-slate-200">
            <PriceBreakdown order={order} />
          </div>
        </Card>
      )}

      {shipping && (
        <Card>
          <h2 className="font-display text-lg font-semibold text-slate-900 mb-4">Shipping</h2>
          <dl className="grid gap-2 sm:grid-cols-2">
            <div><dt className="text-xs font-medium text-slate-500">Carrier</dt><dd className="text-sm">{shipping.carrier || '—'}</dd></div>
            <div><dt className="text-xs font-medium text-slate-500">Tracking</dt><dd className="text-sm font-mono">{shipping.trackingNumber || '—'}</dd></div>
            <div><dt className="text-xs font-medium text-slate-500">Status</dt><dd className="text-sm">{shipping.status}</dd></div>
            <div><dt className="text-xs font-medium text-slate-500">Estimated delivery</dt><dd className="text-sm">{formatDateShort(shipping.estimatedDeliveryDate)}</dd></div>
            {shipping.actualDeliveryDate && (
              <div><dt className="text-xs font-medium text-slate-500">Delivered</dt><dd className="text-sm">{formatDate(shipping.actualDeliveryDate)}</dd></div>
            )}
          </dl>
        </Card>
      )}
    </>
  );
}

import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../api';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';
import { canUpdateOrderStatus } from '../config/roles';
import { formatPrice, formatDate, formatDateShort } from '../utils/format';
import {
  Button,
  Card,
  Badge,
  PageHeader,
  PriceBreakdown,
  TableContainer,
  Table,
  TableHead,
  TableHeaderCell,
  TableBody,
  TableRow,
  TableCell,
} from '../components/ui';

export default function OrderDetail() {
  const { id } = useParams();
  const toast = useToast();
  const { user } = useAuth();
  const canChangeStatus = canUpdateOrderStatus(user?.role);
  const [order, setOrder] = useState(null);
  const [shipping, setShipping] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setError('');
    api.orders
      .get(id)
      .then((o) => {
        setOrder(o);
        return api.shipping.byOrder(o.id).then(setShipping).catch(() => setShipping(null));
      })
      .catch((e) => {
        setError(e.message || 'Order not found');
        setOrder(null);
        setShipping(null);
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <PageHeader title="Order details" subtitle="Loading…" />
    );
  }

  if (error || !order) {
    return (
      <>
        <PageHeader title="Order details" subtitle="Could not load this order." />
        <Card className="border-amber-200 bg-amber-50">
          <p className="text-sm text-amber-800">{error}</p>
          <Link to="/orders" className="mt-3 inline-block">
            <Button variant="secondary">Back to Orders</Button>
          </Link>
        </Card>
      </>
    );
  }

  const addressParts = [
    order.shippingAddressLine1,
    order.shippingAddressLine2,
    [order.shippingCity, order.shippingState, order.shippingZip].filter(Boolean).join(', '),
    order.shippingCountry,
  ].filter(Boolean);

  const updateStatus = (status) => {
    api.orders.updateStatus(order.id, status)
      .then((updated) => {
        setOrder(updated);
        toast.success(`Order status updated to ${status.replace(/_/g, ' ').toLowerCase()}`);
      })
      .catch((e) => toast.error(e.message || 'Failed to update status'));
  };

  const cancelOrder = () => {
    if (!confirm('Cancel this order? Inventory will be restored.')) return;
    api.orders.cancel(order.id)
      .then((updated) => {
        setOrder(updated);
        toast.success('Order cancelled');
      })
      .catch((e) => toast.error(e.message || 'Failed to cancel order'));
  };

  const showActions = order.status !== 'CANCELLED' && order.status !== 'DELIVERED';

  return (
    <>
      <PageHeader
        title={`Order ${order.orderNumber}`}
        subtitle={`Full order details • ${order.customerName}`}
        action={
          <Link to="/orders">
            <Button variant="secondary">Back to Orders</Button>
          </Link>
        }
      />

      {showActions && (
        <Card className="mb-6 border-primary-100 bg-primary-50/30">
          <h2 className="font-display text-sm font-semibold text-slate-700 mb-3">Order actions</h2>
          <div className="flex flex-wrap gap-2">
            {canChangeStatus && order.status === 'CONFIRMED' && (
              <Button size="sm" variant="secondary" onClick={() => updateStatus('PROCESSING')}>
                Process order
              </Button>
            )}
            {canChangeStatus && order.status === 'PROCESSING' && (
              <Button size="sm" variant="primary" onClick={() => updateStatus('SHIPPED')}>
                Mark shipped
              </Button>
            )}
            {canChangeStatus && order.status === 'SHIPPED' && (
              <Button size="sm" variant="secondary" onClick={() => updateStatus('DELIVERED')}>
                Mark delivered
              </Button>
            )}
            {['PENDING', 'CONFIRMED', 'PROCESSING'].includes(order.status) && (
              <Button size="sm" variant="danger" onClick={cancelOrder}>
                Cancel order
              </Button>
            )}
          </div>
        </Card>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="font-display text-lg font-semibold text-slate-900 mb-4">Order information</h2>
          <dl className="grid gap-2 sm:grid-cols-2">
            <div><dt className="text-xs font-medium text-slate-500">Order #</dt><dd className="text-sm font-semibold">{order.orderNumber}</dd></div>
            <div><dt className="text-xs font-medium text-slate-500">Customer</dt><dd className="text-sm">{order.customerName}</dd></div>
            <div><dt className="text-xs font-medium text-slate-500">Date</dt><dd className="text-sm">{formatDate(order.orderDate)}</dd></div>
            <div><dt className="text-xs font-medium text-slate-500">Status</dt><dd><Badge status={order.status} /></dd></div>
          </dl>
          {addressParts.length > 0 && (
            <div className="mt-4 pt-4 border-t border-slate-200">
              <dt className="text-xs font-medium text-slate-500">Shipping address</dt>
              <dd className="text-sm mt-1">{addressParts.join(', ')}</dd>
            </div>
          )}
          {order.notes && (
            <div className="mt-3 pt-3 border-t border-slate-200">
              <dt className="text-xs font-medium text-slate-500">Notes</dt>
              <dd className="text-sm mt-1 text-slate-700">{order.notes}</dd>
            </div>
          )}
        </Card>

        <Card>
          <PriceBreakdown order={order} />
        </Card>
      </div>

      <Card className="mt-6">
        <h2 className="font-display text-lg font-semibold text-slate-900 mb-4">Items</h2>
        {order.orderItems?.length > 0 ? (
          <TableContainer>
            <Table>
              <TableHead>
                <TableHeaderCell>Product</TableHeaderCell>
                <TableHeaderCell>SKU</TableHeaderCell>
                <TableHeaderCell className="text-right">Qty</TableHeaderCell>
                <TableHeaderCell className="text-right">Unit price</TableHeaderCell>
                <TableHeaderCell className="text-right">Line total</TableHeaderCell>
              </TableHead>
              <TableBody>
                {order.orderItems.map((oi) => (
                  <TableRow key={oi.id}>
                    <TableCell className="font-medium">
                      {oi.productId ? (
                        <Link to={`/products/${oi.productId}`} className="text-primary-600 hover:text-primary-700 hover:underline">
                          {oi.productName}
                        </Link>
                      ) : (
                        oi.productName
                      )}
                    </TableCell>
                    <TableCell className="text-slate-500">{oi.productSku || '—'}</TableCell>
                    <TableCell className="text-right">{oi.quantity}</TableCell>
                    <TableCell className="text-right">{formatPrice(oi.unitPrice)}</TableCell>
                    <TableCell className="text-right font-medium">{formatPrice(oi.lineTotal)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        ) : (
          <p className="text-sm text-slate-500">No items.</p>
        )}
      </Card>

      {shipping && (
        <Card className="mt-6">
          <h2 className="font-display text-lg font-semibold text-slate-900 mb-4">Shipping</h2>
          <dl className="grid gap-2 sm:grid-cols-2">
            <div><dt className="text-xs font-medium text-slate-500">Carrier</dt><dd className="text-sm">{shipping.carrier || '—'}</dd></div>
            <div><dt className="text-xs font-medium text-slate-500">Tracking number</dt><dd className="text-sm font-mono">{shipping.trackingNumber || '—'}</dd></div>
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

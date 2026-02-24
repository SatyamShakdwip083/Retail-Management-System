import { useState, useEffect } from 'react';
import { Link, useSearchParams, useLocation } from 'react-router-dom';
import { api } from '../api';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';
import { canAccess, canUpdateOrderStatus } from '../config/roles';
import { formatPrice, formatDateShort } from '../utils/format';
import {
  Button,
  Card,
  Badge,
  PageHeader,
  TableContainer,
  Table,
  TableHead,
  TableHeaderCell,
  TableBody,
  TableRow,
  TableCell,
  TableSkeleton,
  EmptyStateBlock,
} from '../components/ui';

export default function Orders() {
  const toast = useToast();
  const { user } = useAuth();
  const location = useLocation();
  const canChangeStatus = canUpdateOrderStatus(user?.role);
  const showNewOrder = canAccess('newOrder', user?.role);
  const [searchParams] = useSearchParams();
  const highlightId = searchParams.get('highlight');
  const statusFromUrl = searchParams.get('status') ?? '';
  const qFromUrl = searchParams.get('q') ?? '';
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState(statusFromUrl);
  const [searchQuery, setSearchQuery] = useState(qFromUrl || (location.state?.search ?? ''));

  useEffect(() => {
    setLoading(true);
    const params = { size: 30 };
    if (statusFilter) params.status = statusFilter;
    api.orders.list(params)
      .then((data) => setOrders(data?.content ?? data ?? []))
      .catch(() => setOrders([]))
      .finally(() => setLoading(false));
  }, [statusFilter]);

  useEffect(() => {
    setStatusFilter(statusFromUrl);
  }, [statusFromUrl]);

  useEffect(() => {
    setSearchQuery(qFromUrl || (location.state?.search ?? ''));
  }, [qFromUrl, location.state?.search]);

  const filteredOrders = searchQuery.trim()
    ? orders.filter(
        (o) =>
          (o.orderNumber && o.orderNumber.toLowerCase().includes(searchQuery.toLowerCase())) ||
          (o.customerName && o.customerName.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : orders;

  const updateStatus = (id, status) => {
    api.orders.updateStatus(id, status)
      .then(() => {
        setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
        toast.success(`Order status updated to ${status.replace(/_/g, ' ').toLowerCase()}`);
      })
      .catch((e) => toast.error(e.message || 'Failed to update status'));
  };

  const cancelOrder = (id) => {
    if (!confirm('Cancel this order? Inventory will be restored.')) return;
    api.orders.cancel(id)
      .then(() => {
        setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status: 'CANCELLED' } : o)));
        toast.success('Order cancelled');
      })
      .catch((e) => toast.error(e.message || 'Failed to cancel order'));
  };

  return (
    <>
      <PageHeader
        title="Orders"
        subtitle="Track and manage customer orders. Managers can process, mark shipped, and cancel orders."
        action={showNewOrder ? (
          <Link to="/orders/new">
            <Button variant="primary">New Order</Button>
          </Link>
        ) : null}
      />

      <Card className="mb-4 sm:mb-6">
        <div className="flex flex-col sm:flex-row flex-wrap gap-4 sm:items-end">
          <div className="min-w-0 w-full sm:max-w-[220px]">
            <label className="mb-1.5 block text-sm font-medium text-slate-700">Search</label>
            <input
              type="text"
              placeholder="Order # or customer name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-slate-900 placeholder:text-slate-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
            />
          </div>
          <div className="min-w-0 w-full sm:max-w-[180px]">
            <label className="mb-1.5 block text-sm font-medium text-slate-700">Filter by status</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-slate-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
            >
              <option value="">All</option>
              <option value="PENDING">Pending</option>
              <option value="CONFIRMED">Confirmed</option>
              <option value="PROCESSING">Processing</option>
              <option value="SHIPPED">Shipped</option>
              <option value="DELIVERED">Delivered</option>
              <option value="CANCELLED">Cancelled</option>
            </select>
          </div>
        </div>
      </Card>

      <Card>
        {loading ? (
          <TableSkeleton rows={6} cols={6} />
        ) : orders.length === 0 ? (
          <EmptyStateBlock
            icon="orders"
            title="No orders found"
            message="Create your first order to get started."
            actionLabel="Create Order"
            actionHref="/orders/new"
          />
        ) : filteredOrders.length === 0 ? (
          <EmptyStateBlock
            icon="orders"
            title="No matching orders"
            message="Try a different search or status filter."
          />
        ) : (
          <>
            {/* Mobile: card list */}
            <div className="md:hidden space-y-3">
              {filteredOrders.map((o) => (
                <div
                  key={o.id}
                  className={`rounded-xl border bg-white p-4 shadow-sm ${highlightId === String(o.id) ? 'border-primary-300 ring-2 ring-primary-100' : 'border-slate-200'}`}
                >
                  <Link to={`/orders/${o.id}`} className="block">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-semibold text-primary-600">{o.orderNumber}</p>
                        <p className="text-sm text-slate-500 truncate">{o.customerName}</p>
                      </div>
                      <Badge status={o.status} />
                    </div>
                    <div className="mt-2 flex items-center justify-between text-sm text-slate-600">
                      <span>{formatDateShort(o.orderDate)}</span>
                      <span className="font-medium text-slate-900">{formatPrice(o.totalAmount)}</span>
                    </div>
                  </Link>
                  {o.status !== 'CANCELLED' && o.status !== 'DELIVERED' && (
                    <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap gap-2">
                      {canChangeStatus && o.status === 'CONFIRMED' && (
                        <Button size="sm" variant="secondary" onClick={() => updateStatus(o.id, 'PROCESSING')}>
                          Process
                        </Button>
                      )}
                      {canChangeStatus && o.status === 'PROCESSING' && (
                        <Button size="sm" variant="primary" onClick={() => updateStatus(o.id, 'SHIPPED')}>
                          Mark Shipped
                        </Button>
                      )}
                      {canChangeStatus && o.status === 'SHIPPED' && (
                        <Button size="sm" variant="secondary" onClick={() => updateStatus(o.id, 'DELIVERED')}>
                          Delivered
                        </Button>
                      )}
                      {['PENDING', 'CONFIRMED', 'PROCESSING'].includes(o.status) && (
                        <Button size="sm" variant="danger" onClick={() => cancelOrder(o.id)}>
                          Cancel
                        </Button>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
            {/* Desktop: table */}
            <TableContainer className="hidden md:block">
              <Table>
                <TableHead>
                  <TableHeaderCell>Order #</TableHeaderCell>
                  <TableHeaderCell>Customer</TableHeaderCell>
                  <TableHeaderCell>Date</TableHeaderCell>
                  <TableHeaderCell>Status</TableHeaderCell>
                  <TableHeaderCell>Total</TableHeaderCell>
                  <TableHeaderCell className="text-right">Actions</TableHeaderCell>
                </TableHead>
                <TableBody>
                  {filteredOrders.map((o) => (
                    <TableRow key={o.id} highlight={highlightId === String(o.id)}>
                      <TableCell>
                        <Link to={`/orders/${o.id}`} className="font-semibold text-primary-600 hover:text-primary-700 hover:underline">
                          {o.orderNumber}
                        </Link>
                      </TableCell>
                      <TableCell>{o.customerName}</TableCell>
                      <TableCell>{formatDateShort(o.orderDate)}</TableCell>
                      <TableCell><Badge status={o.status} /></TableCell>
                      <TableCell>{formatPrice(o.totalAmount)}</TableCell>
                      <TableCell className="text-right">
                        {o.status !== 'CANCELLED' && o.status !== 'DELIVERED' && (
                          <div className="flex flex-wrap justify-end gap-2">
                            {canChangeStatus && o.status === 'CONFIRMED' && (
                              <Button size="sm" variant="secondary" onClick={() => updateStatus(o.id, 'PROCESSING')}>
                                Process
                              </Button>
                            )}
                            {canChangeStatus && o.status === 'PROCESSING' && (
                              <Button size="sm" variant="primary" onClick={() => updateStatus(o.id, 'SHIPPED')}>
                                Mark Shipped
                              </Button>
                            )}
                            {canChangeStatus && o.status === 'SHIPPED' && (
                              <Button size="sm" variant="secondary" onClick={() => updateStatus(o.id, 'DELIVERED')}>
                                Delivered
                              </Button>
                            )}
                            {['PENDING', 'CONFIRMED', 'PROCESSING'].includes(o.status) && (
                              <Button size="sm" variant="danger" onClick={() => cancelOrder(o.id)}>
                                Cancel
                              </Button>
                            )}
                          </div>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </>
        )}
      </Card>
    </>
  );
}

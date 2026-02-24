import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { api } from '../api';
import { formatPrice } from '../utils/format';
import { ShoppingBag, CheckCircle, Clock, Inbox, Link2, Users, UserCheck } from 'lucide-react';
import {
  Button,
  Card,
  CardHeader,
  Badge,
  PageHeader,
  StatCard,
  StatCardSkeleton,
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
import SalesChart from '../components/dashboard/SalesChart';

const stagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function Dashboard() {
  const [searchParams] = useSearchParams();
  const orderSearch = searchParams.get('q') ?? '';
  const [summary, setSummary] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);
  const [linkStats, setLinkStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.analytics.orderSummary(),
      api.orders.list({ size: 20, sort: 'orderDate,desc' }),
    ])
      .then(([s, orders]) => {
        setSummary(s || {});
        setRecentOrders(orders?.content ?? orders ?? []);
      })
      .catch(() => {
        setSummary({});
        setRecentOrders([]);
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    api.track.stats().then(setLinkStats).catch(() => setLinkStats(null));
  }, []);

  const filteredRecentOrders = orderSearch.trim()
    ? recentOrders.filter(
        (o) =>
          (o.orderNumber && o.orderNumber.toLowerCase().includes(orderSearch.toLowerCase())) ||
          (o.customerName && o.customerName.toLowerCase().includes(orderSearch.toLowerCase()))
      )
    : recentOrders.slice(0, 5);

  if (loading) {
    return (
      <>
        <PageHeader title="Dashboard" subtitle="Overview of orders, inventory, and sales." />
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <StatCardSkeleton key={i} />
          ))}
        </div>
        <Card className="h-[400px] mb-8" />
        <Card>
          <TableSkeleton rows={5} cols={5} />
        </Card>
      </>
    );
  }

  return (
    <>
      <PageHeader
        title="Dashboard"
        subtitle="Overview of orders, inventory, and sales. Manage FashionHub stores across India and globally."
      />

      {summary && (
        <motion.div
          className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          variants={stagger}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants}>
            <Link to="/orders" className="block">
              <StatCard
                value={summary.totalOrders ?? 0}
                label="Total Orders"
                color="primary"
                icon={ShoppingBag}
                trend="up"
                trendValue="12%"
              />
            </Link>
          </motion.div>
          <motion.div variants={itemVariants}>
            <Link to="/orders?status=DELIVERED" className="block">
              <StatCard
                value={summary.delivered ?? 0}
                label="Delivered"
                color="success"
                icon={CheckCircle}
                trend="up"
                trendValue="8%"
              />
            </Link>
          </motion.div>
          <motion.div variants={itemVariants}>
            <Link to="/orders?status=PROCESSING" className="block">
              <StatCard
                value={(summary.processing ?? 0) + (summary.shipped ?? 0)}
                label="In Progress"
                color="warning"
                icon={Clock}
              />
            </Link>
          </motion.div>
          <motion.div variants={itemVariants}>
            <Link to="/orders?status=PENDING" className="block">
              <StatCard
                value={summary.pending ?? 0}
                label="Pending"
                color="danger"
                icon={Inbox}
              />
            </Link>
          </motion.div>
        </motion.div>
      )}

      {linkStats != null && (
        <motion.div variants={itemVariants} initial="hidden" animate="visible" className="mb-8">
          <Card>
            <CardHeader title="Shared link stats" />
            <p className="text-sm text-slate-500 mb-4">How many people clicked your shared link and joined (logged in).</p>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/50 p-4">
                <div className="rounded-lg bg-primary-100 p-2.5 text-primary-600">
                  <Link2 size={20} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900">{linkStats.totalClicks ?? 0}</p>
                  <p className="text-xs font-medium text-slate-500">Link clicks</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/50 p-4">
                <div className="rounded-lg bg-slate-200 p-2.5 text-slate-600">
                  <Users size={20} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900">{linkStats.uniqueVisitors ?? 0}</p>
                  <p className="text-xs font-medium text-slate-500">Unique visitors</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/50 p-4">
                <div className="rounded-lg bg-emerald-100 p-2.5 text-emerald-600">
                  <UserCheck size={20} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900">{linkStats.totalJoined ?? 0}</p>
                  <p className="text-xs font-medium text-slate-500">Joined (logged in)</p>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      )}

      {/* Charts Section */}
      <motion.div
        variants={itemVariants}
        initial="hidden"
        animate="visible"
        className="mb-8"
      >
        <SalesChart />
      </motion.div>

      <motion.div variants={itemVariants} initial="hidden" animate="visible" className="mb-8">
        <Card hover variant="default">
          <CardHeader
            title="Recent Orders"
            action={
              <Link to="/orders">
                <Button variant="ghost" size="sm">View all</Button>
              </Link>
            }
          />
          {recentOrders.length === 0 ? (
            <EmptyStateBlock
              icon="orders"
              title="No orders yet"
              message="Create your first order to get started."
              actionLabel="Create Order"
              actionHref="/orders/new"
            />
          ) : filteredRecentOrders.length === 0 ? (
            <EmptyStateBlock
              icon="orders"
              title="No matching orders"
              message="Try a different search in the header."
            />
          ) : (
            <>
              {/* Mobile: card list */}
              <div className="md:hidden space-y-3">
                {filteredRecentOrders.map((o) => (
                  <Link
                    key={o.id}
                    to={`/orders/${o.id}`}
                    className="block rounded-xl border border-slate-200 bg-white p-4 shadow-sm active:bg-slate-50 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-semibold text-slate-900 truncate">{o.orderNumber}</p>
                        <p className="text-sm text-slate-500 truncate">{o.customerName}</p>
                      </div>
                      <Badge status={o.status} />
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-sm font-medium text-slate-700">{formatPrice(o.totalAmount)}</span>
                      <span className="text-primary-600 text-sm font-medium">View →</span>
                    </div>
                  </Link>
                ))}
              </div>
              {/* Desktop: table */}
              <TableContainer className="hidden md:block">
                <Table>
                  <TableHead>
                    <TableHeaderCell>Order #</TableHeaderCell>
                    <TableHeaderCell>Customer</TableHeaderCell>
                    <TableHeaderCell>Status</TableHeaderCell>
                    <TableHeaderCell>Total</TableHeaderCell>
                    <TableHeaderCell className="text-right">Action</TableHeaderCell>
                  </TableHead>
                  <TableBody>
                    {filteredRecentOrders.map((o) => (
                      <TableRow key={o.id}>
                        <TableCell><span className="font-medium text-slate-900">{o.orderNumber}</span></TableCell>
                        <TableCell>{o.customerName}</TableCell>
                        <TableCell><Badge status={o.status} /></TableCell>
                        <TableCell>{formatPrice(o.totalAmount)}</TableCell>
                        <TableCell className="text-right">
                          <Link to={`/orders/${o.id}`} className="text-primary-600 hover:text-primary-700 font-medium text-sm">
                            View Details
                          </Link>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </>
          )}
        </Card>
      </motion.div>

      <motion.div
        className="grid gap-4 sm:grid-cols-2"
        variants={stagger}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants}>
          <Link
            to="/orders/new"
            className="block rounded-2xl border border-primary-100 bg-gradient-to-br from-primary-50 to-white p-6 shadow-soft transition-all hover:border-primary-300 hover:shadow-card-hover hover:-translate-y-1 group"
          >
            <div className="flex items-center gap-4">
              <div className="rounded-full bg-primary-100 p-3 text-primary-600 group-hover:bg-primary-500 group-hover:text-white transition-colors">
                <ShoppingBag size={24} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-primary-900">Create Order</h3>
                <p className="mt-1 text-sm text-slate-600">Process a new customer order (Sales Team)</p>
              </div>
            </div>
          </Link>
        </motion.div>
        <motion.div variants={itemVariants}>
          <Link
            to="/inventory"
            className="block rounded-2xl border border-slate-200 bg-white p-6 shadow-soft transition-all hover:border-primary-200 hover:shadow-card-hover hover:-translate-y-1 group"
          >
            <div className="flex items-center gap-4">
              <div className="rounded-full bg-slate-100 p-3 text-slate-600 group-hover:bg-slate-800 group-hover:text-white transition-colors">
                <Inbox size={24} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900">Inventory Management</h3>
                <p className="mt-1 text-sm text-slate-500">Update stock levels by store (Warehouse Team)</p>
              </div>
            </div>
          </Link>
        </motion.div>
      </motion.div>
    </>
  );
}

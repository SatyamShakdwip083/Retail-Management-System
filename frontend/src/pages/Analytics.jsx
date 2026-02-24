import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { api } from '../api';
import {
  Card,
  CardHeader,
  PageHeader,
  StatCardSkeleton,
  TableContainer,
  Table,
  TableHead,
  TableHeaderCell,
  TableBody,
  TableRow,
  TableCell,
  TableSkeleton,
} from '../components/ui';

function formatPrice(n) {
  return '₹' + Number(n).toLocaleString('en-IN', { minimumFractionDigits: 2 });
}

const CHART_COLORS = ['#0d9488', '#059669', '#0ea5e9', '#8b5cf6', '#f59e0b', '#ef4444', '#64748b'];

const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.06 * i, duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

export default function Analytics() {
  const [summary, setSummary] = useState(null);
  const [productPerf, setProductPerf] = useState([]);
  const [salesTrends, setSalesTrends] = useState([]);
  const [loading, setLoading] = useState(true);
  const [range, setRange] = useState(30);

  useEffect(() => {
    setLoading(true);
    const end = new Date();
    const start = new Date();
    start.setDate(start.getDate() - range);
    const startStr = start.toISOString();
    const endStr = end.toISOString();
    Promise.all([
      api.analytics.orderSummary(),
      api.analytics.productPerformance(startStr, endStr),
      api.analytics.salesTrends(startStr, endStr),
    ])
      .then(([s, perf, trends]) => {
        setSummary(s || {});
        setProductPerf(Array.isArray(perf) ? perf : []);
        const trendsList = Array.isArray(trends) ? trends : [];
        setSalesTrends(
          trendsList.map((d) => ({
            ...d,
            date: d.date ? d.date.slice(0, 10) : '',
            orders: Number(d.orderCount ?? 0),
            revenue: Number(d.totalAmount ?? 0),
          }))
        );
      })
      .catch(() => {
        setSummary({});
        setProductPerf([]);
        setSalesTrends([]);
      })
      .finally(() => setLoading(false));
  }, [range]);

  const pieData = summary
    ? [
        { name: 'Pending', value: summary.pending ?? 0, color: CHART_COLORS[0] },
        { name: 'Confirmed', value: summary.confirmed ?? 0, color: CHART_COLORS[1] },
        { name: 'Processing', value: summary.processing ?? 0, color: CHART_COLORS[2] },
        { name: 'Shipped', value: summary.shipped ?? 0, color: CHART_COLORS[3] },
        { name: 'Delivered', value: summary.delivered ?? 0, color: CHART_COLORS[4] },
        { name: 'Cancelled', value: summary.cancelled ?? 0, color: CHART_COLORS[5] },
      ].filter((d) => d.value > 0)
    : [];

  const barData = productPerf.slice(0, 10).map((p) => ({
    name: (p.productName || '').slice(0, 18) + (p.productName?.length > 18 ? '…' : ''),
    revenue: Number(p.revenue ?? 0),
    quantity: Number(p.quantitySold ?? 0),
  }));

  if (loading) {
    return (
      <>
        <PageHeader title="Analytics" subtitle="Sales trends, order summary, and product performance." />
        <div className="mb-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-7">
          {[1, 2, 3, 4, 5, 6, 7].map((i) => (
            <StatCardSkeleton key={i} />
          ))}
        </div>
        <div className="mb-8 grid gap-6 lg:grid-cols-2">
          <Card className="h-[360px]">
            <CardHeader title="Sales over time" />
            <div className="flex h-[280px] items-center justify-center">
              <div className="h-48 w-full animate-pulse rounded-lg bg-slate-200" />
            </div>
          </Card>
          <Card className="h-[360px]">
            <CardHeader title="Order status breakdown" />
            <div className="flex h-[280px] items-center justify-center">
              <div className="h-48 w-48 animate-pulse rounded-full bg-slate-200" />
            </div>
          </Card>
        </div>
        <Card>
          <TableSkeleton rows={8} cols={3} />
        </Card>
      </>
    );
  }

  return (
    <>
      <PageHeader
        title="Analytics"
        subtitle="Sales trends, order summary, and product performance by period (Store Managers)."
        action={
          <div className="w-40">
            <label className="mb-1.5 block text-sm font-medium text-slate-700">Last N days</label>
            <select
              value={range}
              onChange={(e) => setRange(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-slate-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
            >
              <option value={7}>7 days</option>
              <option value={30}>30 days</option>
              <option value={90}>90 days</option>
            </select>
          </div>
        }
      />

      {summary && (
        <motion.div
          variants={cardVariants}
          custom={0}
          initial="hidden"
          animate="visible"
          className="mb-8"
        >
          <Card>
            <CardHeader title="Order summary" />
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-7">
              {[
                { label: 'Total orders', value: summary.totalOrders ?? 0, highlight: true },
                { label: 'Pending', value: summary.pending ?? 0 },
                { label: 'Confirmed', value: summary.confirmed ?? 0 },
                { label: 'Processing', value: summary.processing ?? 0 },
                { label: 'Shipped', value: summary.shipped ?? 0 },
                { label: 'Delivered', value: summary.delivered ?? 0, success: true },
                { label: 'Cancelled', value: summary.cancelled ?? 0 },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  custom={i + 1}
                  variants={cardVariants}
                  initial="hidden"
                  animate="visible"
                  className={`rounded-lg p-4 ${item.highlight ? 'bg-primary-50 ring-1 ring-primary-100' : 'bg-slate-50'}`}
                >
                  <p className="text-xs font-medium text-slate-500">{item.label}</p>
                  <p
                    className={`text-xl font-bold ${item.success ? 'text-emerald-600' : 'text-slate-900'}`}
                  >
                    {item.value}
                  </p>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>
      )}

      <div className="mb-8 grid gap-6 lg:grid-cols-2">
        <motion.div variants={cardVariants} custom={2} initial="hidden" animate="visible">
          <Card className="h-[360px] flex flex-col">
            <CardHeader title="Sales over time" />
            <div className="flex-1 min-h-[280px]">
              {salesTrends.length === 0 ? (
                <p className="py-12 text-center text-slate-500 text-sm">No sales data for this period.</p>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={salesTrends} margin={{ top: 8, right: 16, left: 0, bottom: 8 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis
                      dataKey="date"
                      tick={{ fontSize: 11 }}
                      tickFormatter={(v) => (v ? v.slice(5) : '')}
                    />
                    <YAxis yAxisId="left" tick={{ fontSize: 11 }} tickFormatter={(v) => v} />
                    <YAxis
                      yAxisId="right"
                      orientation="right"
                      tick={{ fontSize: 11 }}
                      tickFormatter={(v) => (v >= 1000 ? (v / 1000).toFixed(1) + 'k' : v)}
                    />
                    <Tooltip
                      formatter={(value, name) => [name === 'revenue' ? formatPrice(value) : value, name]}
                      labelFormatter={(label) => label}
                      contentStyle={{ borderRadius: 8, border: '1px solid #e2e8f0' }}
                    />
                    <Legend />
                    <Line
                      yAxisId="left"
                      type="monotone"
                      dataKey="orders"
                      name="Orders"
                      stroke={CHART_COLORS[0]}
                      strokeWidth={2}
                      dot={{ r: 3 }}
                      activeDot={{ r: 5 }}
                    />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="revenue"
                      name="Revenue"
                      stroke={CHART_COLORS[1]}
                      strokeWidth={2}
                      dot={{ r: 3 }}
                      activeDot={{ r: 5 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              )}
            </div>
          </Card>
        </motion.div>

        <motion.div variants={cardVariants} custom={3} initial="hidden" animate="visible">
          <Card className="h-[360px] flex flex-col">
            <CardHeader title="Order status breakdown" />
            <div className="flex-1 min-h-[280px]">
              {pieData.length === 0 ? (
                <p className="py-12 text-center text-slate-500 text-sm">No order data.</p>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={2}
                      dataKey="value"
                      nameKey="name"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      labelLine={false}
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value) => [value, 'Orders']}
                      contentStyle={{ borderRadius: 8, border: '1px solid #e2e8f0' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </div>
          </Card>
        </motion.div>
      </div>

      <motion.div variants={cardVariants} custom={4} initial="hidden" animate="visible">
        <Card className="mb-8 h-[380px] flex flex-col">
          <CardHeader title="Top products by revenue" />
          <div className="flex-1 min-h-[300px]">
            {barData.length === 0 ? (
              <p className="py-12 text-center text-slate-500 text-sm">No product performance data for this period.</p>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} layout="vertical" margin={{ top: 8, right: 24, left: 80, bottom: 8 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
                  <XAxis type="number" tickFormatter={(v) => (v >= 1000 ? (v / 1000).toFixed(0) + 'k' : v)} />
                  <YAxis type="category" dataKey="name" width={76} tick={{ fontSize: 11 }} />
                  <Tooltip
                    formatter={(value) => [formatPrice(value), 'Revenue']}
                    contentStyle={{ borderRadius: 8, border: '1px solid #e2e8f0' }}
                  />
                  <Bar dataKey="revenue" name="Revenue" fill={CHART_COLORS[0]} radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </Card>
      </motion.div>

      <motion.div variants={cardVariants} custom={5} initial="hidden" animate="visible">
        <Card>
          <CardHeader title="Product performance (revenue) — table" />
          {productPerf.length === 0 ? (
            <p className="py-12 text-center text-slate-500">No product performance data for this period.</p>
          ) : (
            <TableContainer>
              <Table>
                <TableHead>
                  <TableHeaderCell>Product (SKU)</TableHeaderCell>
                  <TableHeaderCell>Quantity sold</TableHeaderCell>
                  <TableHeaderCell>Revenue</TableHeaderCell>
                </TableHead>
                <TableBody>
                  {productPerf.slice(0, 20).map((p, i) => (
                    <TableRow key={p.productId || i}>
                      <TableCell>
                        <span className="font-medium">{p.productName}</span>{' '}
                        <span className="text-slate-500">({p.productSku})</span>
                      </TableCell>
                      <TableCell>{p.quantitySold ?? 0}</TableCell>
                      <TableCell className="font-semibold">{formatPrice(p.revenue || 0)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </Card>
      </motion.div>
    </>
  );
}

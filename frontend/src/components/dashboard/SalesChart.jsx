import { useState, useEffect } from 'react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from 'recharts';
import { formatPrice } from '../../utils/format';
import { Card, CardHeader } from '../ui';
import { Loader2 } from 'lucide-react';
import { api } from '../../api';

export default function SalesChart() {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [days, setDays] = useState(7);

    useEffect(() => {
        const fetchTrends = async () => {
            setLoading(true);
            try {
                const endDate = new Date();
                const startDate = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
                const endStr = endDate.toISOString().split('T')[0];
                const startStr = startDate.toISOString().split('T')[0];

                const result = await api.analytics.salesTrends(startStr, endStr);

                if (!result || result.length === 0) {
                    setData(getMockData(days));
                } else {
                    setData(result);
                }
            } catch (err) {
                console.error("Failed to fetch sales trends", err);
                setData(getMockData(days));
            } finally {
                setLoading(false);
            }
        };

        fetchTrends();
    }, [days]);

    if (loading) {
        return (
            <Card className="h-[260px] sm:h-[320px] md:h-[400px] flex items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary-500" />
            </Card>
        );
    }

    return (
        <Card className="h-[260px] sm:h-[320px] md:h-[400px] flex flex-col">
            <CardHeader title="Sales Overview" action={
                <select
                    value={days}
                    onChange={(e) => setDays(Number(e.target.value))}
                    className="text-sm border-none bg-slate-50 rounded-lg px-2 py-1 text-slate-600 focus:ring-0 cursor-pointer"
                >
                    <option value={7}>Last 7 Days</option>
                    <option value={30}>Last 30 Days</option>
                    <option value={90}>Last 90 Days</option>
                </select>
            } />
            <div className="flex-1 w-full min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                        <defs>
                            <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                        <XAxis
                            dataKey="date"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#64748b', fontSize: 12 }}
                            dy={10}
                            tickFormatter={(str) => {
                                const date = new Date(str);
                                return `${date.getDate()} ${date.toLocaleString('default', { month: 'short' })}`;
                            }}
                        />
                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#64748b', fontSize: 12 }}
                            tickFormatter={(val) => `₹${val}`}
                        />
                        <Tooltip
                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            itemStyle={{ color: '#6366f1', fontWeight: 600 }}
                            formatter={(value) => [formatPrice(value), 'Sales']}
                        />
                        <Area
                            type="monotone"
                            dataKey="totalSales"
                            stroke="#6366f1"
                            strokeWidth={3}
                            fillOpacity={1}
                            fill="url(#colorSales)"
                            activeDot={{ r: 6, strokeWidth: 0 }}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </Card>
    );
}

function getMockData(numDays = 7) {
    const data = [];
    const today = new Date();
    for (let i = numDays - 1; i >= 0; i--) {
        const d = new Date(today);
        d.setDate(today.getDate() - i);
        data.push({
            date: d.toISOString().split('T')[0],
            totalSales: Math.floor(Math.random() * 50000) + 10000,
        });
    }
    return data;
}

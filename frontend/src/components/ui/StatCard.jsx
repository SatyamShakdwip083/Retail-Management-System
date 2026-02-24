import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

export default function StatCard({ label, value, icon: Icon, trend, trendValue, color = 'primary' }) {
  const colors = {
    primary: 'bg-primary-50 text-primary-600',
    success: 'bg-emerald-50 text-emerald-600',
    warning: 'bg-amber-50 text-amber-600',
    danger: 'bg-red-50 text-red-600',
  };

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-4 sm:p-6 shadow-soft transition-all hover:-translate-y-1 hover:shadow-card-hover group">
      <div className="flex items-start justify-between">
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-500 truncate">{label}</p>
          <h3 className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">{value}</h3>
        </div>
        <div className={`rounded-xl p-3 ${colors[color]} group-hover:scale-110 transition-transform`}>
          {Icon && <Icon size={24} />}
        </div>
      </div>

      {trend && (
        <div className="mt-4 flex items-center gap-2 text-sm">
          <span className={`flex items-center font-medium ${trend === 'up' ? 'text-emerald-600' : 'text-red-600'}`}>
            {trend === 'up' ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
            {trendValue}
          </span>
          <span className="text-slate-400">vs last month</span>
        </div>
      )}
    </div>
  );
}

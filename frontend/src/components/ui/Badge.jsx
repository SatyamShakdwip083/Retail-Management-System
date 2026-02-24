/**
 * Status badge (pill) - color-coded by order/shipping status
 */
const statusStyles = {
  PENDING: 'bg-amber-100 text-amber-800 border-amber-200',
  CONFIRMED: 'bg-blue-100 text-blue-800 border-blue-200',
  PROCESSING: 'bg-indigo-100 text-indigo-800 border-indigo-200',
  SHIPPED: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  DELIVERED: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  CANCELLED: 'bg-red-100 text-red-800 border-red-200',
  PICKED_UP: 'bg-sky-100 text-sky-800 border-sky-200',
  IN_TRANSIT: 'bg-sky-100 text-sky-800 border-sky-200',
  OUT_FOR_DELIVERY: 'bg-teal-100 text-teal-800 border-teal-200',
  EXCEPTION: 'bg-red-100 text-red-800 border-red-200',
};

export default function Badge({ status, className = '' }) {
  const key = (status || '').toUpperCase().replace(/\s+/g, '_');
  const style = statusStyles[key] || 'bg-slate-100 text-slate-700 border-slate-200';
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide ${style} ${className}`}
    >
      {status}
    </span>
  );
}

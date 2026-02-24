import { Link, useLocation } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

const pathLabels = {
  '': 'Dashboard',
  products: 'Products',
  orders: 'Orders',
  'orders/new': 'New Order',
  customers: 'Customers',
  inventory: 'Inventory',
  track: 'Track Order',
  analytics: 'Analytics',
};

export default function Breadcrumbs() {
  const location = useLocation();
  const segments = location.pathname.split('/').filter(Boolean);
  const crumbs = [{ path: '/', label: pathLabels[''] || 'Dashboard' }];

  let acc = '';
  segments.forEach((seg) => {
    acc += `/${seg}`;
    crumbs.push({ path: acc, label: pathLabels[seg] || seg.replace(/-/g, ' ') });
  });

  return (
    <nav className="mb-4 sm:mb-6 flex flex-wrap items-center gap-1 text-sm text-slate-500 min-w-0 overflow-hidden" aria-label="Breadcrumb">
      {crumbs.map((crumb, i) => (
        <span key={crumb.path} className="flex items-center gap-1 min-w-0 shrink-0">
          {i > 0 && <ChevronRight className="h-4 w-4 text-slate-300" />}
          {i === crumbs.length - 1 ? (
            <span className="font-medium text-slate-700 truncate">{crumb.label}</span>
          ) : (
            <Link to={crumb.path} className="hover:text-primary-600 transition-colors truncate max-w-[120px] sm:max-w-none inline-block">
              {crumb.label}
            </Link>
          )}
        </span>
      ))}
    </nav>
  );
}

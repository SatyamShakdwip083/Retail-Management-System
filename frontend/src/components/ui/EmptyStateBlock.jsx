import { Link } from 'react-router-dom';
import { Package, ShoppingCart, Inbox, Search, BarChart3 } from 'lucide-react';
import Button from './Button';

const icons = {
  default: Inbox,
  orders: ShoppingCart,
  products: Package,
  search: Search,
  analytics: BarChart3,
};

export default function EmptyStateBlock({ icon = 'default', title, message, actionLabel, actionHref, actionClick }) {
  const Icon = icons[icon] || Inbox;

  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
      <div className="rounded-full bg-slate-100 p-4 mb-4">
        <Icon className="h-10 w-10 text-slate-400" strokeWidth={1.5} />
      </div>
      <h3 className="font-display text-lg font-semibold text-slate-900">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-slate-500">{message}</p>
      {(actionLabel && (actionHref || actionClick)) && (
        <div className="mt-4">
          {actionHref ? (
            <Link to={actionHref}>
              <Button variant="primary">{actionLabel}</Button>
            </Link>
          ) : (
            <Button variant="primary" onClick={actionClick}>
              {actionLabel}
            </Button>
          )}
        </div>
      )}
    </div>
  );
}

import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    LayoutDashboard,
    Package,
    ShoppingCart,
    PlusCircle,
    Users,
    Warehouse,
    Truck,
    BarChart3,
    LogOut
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { canAccess, normalizeRole } from '../../config/roles';

const allNavItems = [
    { to: '/', label: 'Dashboard', icon: LayoutDashboard, feature: 'dashboard' },
    { to: '/products', label: 'Products', icon: Package, feature: 'products' },
    { to: '/orders', label: 'Orders', icon: ShoppingCart, feature: 'orders' },
    { to: '/orders/new', label: 'New Order', icon: PlusCircle, feature: 'newOrder' },
    { to: '/customers', label: 'Customers', icon: Users, feature: 'customers' },
    { to: '/inventory', label: 'Inventory', icon: Warehouse, feature: 'inventory' },
    { to: '/track', label: 'Track Order', icon: Truck, feature: 'track' },
    { to: '/analytics', label: 'Analytics', icon: BarChart3, feature: 'analytics' },
];

export const getNavItems = (role) => {
    const r = normalizeRole(role);
    return allNavItems.filter((item) => canAccess(item.feature, r));
};

export default function Sidebar() {
    const { user, logout } = useAuth();
    const navItems = getNavItems(user?.role);

    return (
        <aside className="hidden lg:flex flex-col w-64 h-screen fixed left-0 top-0 bg-white/80 backdrop-blur-md border-r border-slate-200 shadow-glass z-40 transition-all font-sans">
            <div className="p-6 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white font-bold shadow-lg shadow-primary-500/30">
                    FH
                </div>
                <h1 className="font-display font-bold text-xl text-slate-800 tracking-tight">
                    FashionHub
                </h1>
            </div>

            <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto scrollbar-thin">
                {navItems.map(({ to, label, icon: Icon }) => (
                    <NavLink
                        key={to}
                        to={to}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${isActive
                                ? 'bg-primary-50 text-primary-600 shadow-sm'
                                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                            }`
                        }
                    >
                        {({ isActive }) => (
                            <>
                                <Icon
                                    size={20}
                                    className={`transition-colors ${isActive ? 'text-primary-600' : 'text-slate-400 group-hover:text-slate-600'
                                        }`}
                                />
                                <span>{label}</span>
                                {isActive && (
                                    <motion.div
                                        layoutId="sidebar-active"
                                        className="absolute left-0 w-1 h-8 bg-primary-500 rounded-r-full"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                    />
                                )}
                            </>
                        )}
                    </NavLink>
                ))}
            </nav>

            <div className="p-4 border-t border-slate-200">
                <button
                    onClick={logout}
                    className="flex items-center gap-3 px-3 py-2.5 w-full rounded-xl text-sm font-medium text-slate-500 hover:bg-red-50 hover:text-red-600 transition-colors"
                >
                    <LogOut size={20} />
                    <span>Sign Out</span>
                </button>
            </div>
        </aside>
    );
}

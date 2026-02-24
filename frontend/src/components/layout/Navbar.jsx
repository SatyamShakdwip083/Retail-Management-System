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
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { getNavItems } from './Sidebar';

const logoVariants = {
  hidden: { opacity: 0, x: -12 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] } },
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.05, delayChildren: 0.08 },
  },
};

const navItemVariants = {
  hidden: { opacity: 0, y: 6 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function Navbar() {
  const { user } = useAuth();
  const navItems = getNavItems(user?.role);
  return (
    <motion.header
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="sticky top-0 z-50 bg-primary-500 shadow-md"
    >
      <motion.div
        variants={containerVariants}
        className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8"
      >
        <motion.div variants={logoVariants}>
          <NavLink
            to="/"
            className="text-lg font-bold tracking-tight text-white sm:text-xl transition-opacity hover:opacity-90"
          >
            FashionHub Retail
          </NavLink>
        </motion.div>
        <motion.nav className="flex flex-wrap items-center gap-1" variants={containerVariants}>
          {navItems.map(({ to, label, icon: Icon }, i) => (
            <motion.div key={to} custom={i} variants={navItemVariants}>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  `flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'text-white/90 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="hidden sm:inline">{label}</span>
              </NavLink>
            </motion.div>
          ))}
        </motion.nav>
      </motion.div>
    </motion.header>
  );
}

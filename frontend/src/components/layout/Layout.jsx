import { useState } from 'react';
import { useLocation, NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { LogOut, X } from 'lucide-react';
import Sidebar, { getNavItems } from './Sidebar';
import Header from './Header';
import Breadcrumbs from '../ui/Breadcrumbs';
import AnimatedPage from '../ui/AnimatedPage';
import { useAuth } from '../../context/AuthContext';

export default function Layout({ children }) {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const navItems = getNavItems(user?.role);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900 overflow-x-hidden">
      {/* Sidebar for Desktop */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-h-screen min-w-0 lg:ml-64 transition-all duration-300">
        <Header onMenuClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto min-w-0">
          <div className="mx-auto max-w-7xl space-y-4 sm:space-y-6">
            <Breadcrumbs />
            <AnimatePresence mode="wait">
              <AnimatedPage key={location.pathname}>
                {children}
              </AnimatedPage>
            </AnimatePresence>
          </div>
        </main>

        <footer className="border-t border-slate-200 bg-white/50 py-4 sm:py-6 mt-auto">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 text-center text-sm text-slate-500">
            <p>© 2024 FashionHub Retail Management System. All rights reserved.</p>
          </div>
        </footer>
      </div>

      {/* Mobile sidebar backdrop */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/50 z-40 lg:hidden"
              onClick={closeMobileMenu}
              aria-hidden="true"
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'tween', duration: 0.25 }}
              className="fixed left-0 top-0 bottom-0 w-64 max-w-[85vw] bg-white border-r border-slate-200 shadow-xl z-50 lg:hidden flex flex-col pt-[env(safe-area-inset-top)]"
            >
              <div className="p-4 flex items-center justify-between border-b border-slate-200">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white font-bold">
                    FH
                  </div>
                  <span className="font-display font-bold text-lg text-slate-800">FashionHub</span>
                </div>
                <button
                  type="button"
                  onClick={closeMobileMenu}
                  className="p-2 rounded-lg text-slate-500 hover:bg-slate-100"
                  aria-label="Close menu"
                >
                  <X size={22} />
                </button>
              </div>
              <nav className="flex-1 overflow-y-auto p-3 space-y-1">
                {navItems.map(({ to, label, icon: Icon }) => (
                  <NavLink
                    key={to}
                    to={to}
                    onClick={closeMobileMenu}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                        isActive ? 'bg-primary-50 text-primary-600' : 'text-slate-600 hover:bg-slate-50'
                      }`
                    }
                  >
                    <Icon size={20} className="shrink-0" />
                    <span>{label}</span>
                  </NavLink>
                ))}
              </nav>
              <div className="p-3 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => { closeMobileMenu(); logout(); }}
                  className="flex items-center gap-3 px-3 py-2.5 w-full rounded-xl text-sm font-medium text-slate-500 hover:bg-red-50 hover:text-red-600"
                >
                  <LogOut size={20} />
                  <span>Sign Out</span>
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

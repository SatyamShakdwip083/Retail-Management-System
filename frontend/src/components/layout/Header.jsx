import { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Bell, Search, Menu, LogOut, Mail, Shield } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { roleDisplayName } from '../../config/roles';

export default function Header({ onMenuClick }) {
    const { user, logout } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();
    const [searchValue, setSearchValue] = useState('');
    const [notificationsOpen, setNotificationsOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const notifRef = useRef(null);
    const profileRef = useRef(null);

    useEffect(() => {
        function handleClickOutside(e) {
            if (notifRef.current && !notifRef.current.contains(e.target)) setNotificationsOpen(false);
            if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false);
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const pathname = location.pathname;
    const getPlaceholder = () => {
        if (pathname === '/') return 'Search recent orders...';
        if (pathname.startsWith('/products')) return 'Search products...';
        if (pathname.startsWith('/orders')) return 'Search orders...';
        if (pathname.startsWith('/customers')) return 'Search customers...';
        if (pathname.startsWith('/inventory')) return 'Search inventory by product...';
        if (pathname.startsWith('/track')) return 'Search by order or tracking #...';
        if (pathname.startsWith('/analytics')) return 'Search product performance...';
        return 'Search...';
    };
    const placeholder = getPlaceholder();

    const onSearchSubmit = (e) => {
        e.preventDefault();
        const q = searchValue.trim();
        if (!q) return;
        const targetPath = pathname === '/orders/new' || pathname.match(/^\/orders\/\d+$/) ? '/orders' : pathname.startsWith('/products/') ? '/products' : pathname;
        navigate({ pathname: targetPath, search: `q=${encodeURIComponent(q)}` }, { replace: true });
        setSearchValue('');
    };

    return (
        <header className="sticky top-0 z-30 flex items-center justify-between gap-2 px-3 sm:px-6 py-2 sm:py-4 bg-white/70 backdrop-blur-xl border-b border-slate-200/60 shadow-sm lg:ml-64 transition-all min-w-0">
            <div className="flex items-center gap-2 sm:gap-4 min-w-0 flex-1">
                <button
                    onClick={onMenuClick}
                    className="touch-target p-2 -ml-1 rounded-lg text-slate-500 hover:bg-slate-100 active:bg-slate-200 lg:hidden flex items-center justify-center"
                    aria-label="Open menu"
                >
                    <Menu size={24} />
                </button>
                <form onSubmit={onSearchSubmit} className="flex flex-1 min-w-0 max-w-full md:max-w-none md:w-64 items-center gap-2 px-2.5 py-2 md:px-3 md:py-1.5 rounded-lg bg-slate-100/50 border border-slate-200 focus-within:bg-white focus-within:border-primary-300 focus-within:ring-2 focus-within:ring-primary-100 transition-all">
                    <Search size={18} className="text-slate-400 shrink-0" />
                    <input
                        type="text"
                        placeholder={placeholder}
                        aria-label="Search"
                        value={searchValue}
                        onChange={(e) => setSearchValue(e.target.value)}
                        className="bg-transparent border-none focus:outline-none text-sm w-full min-w-0 text-slate-700 placeholder:text-slate-400"
                    />
                </form>
            </div>

            <div className="flex items-center gap-1 sm:gap-4 shrink-0 pl-2 sm:pl-4 sm:border-l sm:border-slate-200">
                <div className="relative" ref={notifRef}>
                    <button
                        type="button"
                        onClick={() => setNotificationsOpen((v) => !v)}
                        className="touch-target relative p-2 rounded-full text-slate-500 hover:bg-slate-100 active:bg-slate-200 transition-colors flex items-center justify-center"
                        aria-label="Notifications"
                    >
                        <Bell size={20} />
                    </button>
                    {notificationsOpen && (
                        <div className="absolute right-0 top-full mt-1 w-[min(18rem,calc(100vw-2rem))] rounded-xl border border-slate-200 bg-white py-2 shadow-lg z-50">
                            <div className="px-4 py-2 border-b border-slate-100">
                                <span className="font-semibold text-slate-800">Notifications</span>
                            </div>
                            <div className="px-4 py-6 text-center text-sm text-slate-500">
                                No new notifications
                            </div>
                        </div>
                    )}
                </div>
                <div className="relative flex items-center gap-2 sm:gap-3" ref={profileRef}>
                    <button
                        type="button"
                        onClick={() => setProfileOpen((v) => !v)}
                        className="flex items-center gap-3 rounded-lg p-1 -mr-1 hover:bg-slate-100 transition-colors text-left"
                        aria-label="Account menu"
                    >
                        <div className="text-right hidden sm:block">
                            <p className="text-sm font-semibold text-slate-700">
                                {user ? `${user.firstName} ${user.lastName}` : 'Guest User'}
                            </p>
                            <p className="text-xs text-slate-500">
                                {user?.role ? roleDisplayName(user.role) : 'Visitor'}
                            </p>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden border-2 border-white shadow-sm ring-1 ring-slate-100 shrink-0">
                            <img
                                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.firstName || 'User'}`}
                                alt="Avatar"
                            />
                        </div>
                    </button>
                    {profileOpen && (
                        <div className="absolute right-0 top-full mt-2 w-[min(18rem,calc(100vw-2rem))] rounded-xl border border-slate-200 bg-white shadow-lg z-50 overflow-hidden">
                            <div className="p-4 bg-slate-50 border-b border-slate-100">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-full bg-slate-200 overflow-hidden border-2 border-white shrink-0">
                                        <img
                                            src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.firstName || 'User'}`}
                                            alt=""
                                        />
                                    </div>
                                    <div className="min-w-0">
                                        <p className="font-semibold text-slate-800 truncate">
                                            {user ? `${user.firstName} ${user.lastName}` : 'Guest User'}
                                        </p>
                                        <p className="text-xs text-slate-500 truncate flex items-center gap-1">
                                            <Mail size={12} className="shrink-0" />
                                            {user?.email || '—'}
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="p-2">
                                <div className="flex items-center gap-2 px-3 py-2 text-sm text-slate-600 rounded-lg bg-slate-50">
                                    <Shield size={16} className="text-primary-500 shrink-0" />
                                    <span>Role: <strong className="text-slate-800">{user?.role ? roleDisplayName(user.role) : 'Visitor'}</strong></span>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => { setProfileOpen(false); logout(); }}
                                    className="flex items-center gap-2 w-full px-3 py-2.5 mt-1 text-sm font-medium text-slate-600 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors"
                                >
                                    <LogOut size={18} />
                                    Sign out
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}

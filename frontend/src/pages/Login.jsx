import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../api';
import { useNavigate } from 'react-router-dom';
import { Button, Input, Card } from '../components/ui';
import { useToast } from '../context/ToastContext';

const DEMO_ACCOUNTS = [
    { role: 'Admin', email: 'arjun.mehta@gmail.com' },
    { role: 'Store Manager', email: 'satyamshakdwip@gmail.com' },
    { role: 'Customer', email: 'priyanka.sharma@gmail.com' },
    { role: 'Sales Team', email: 'demo@fashionhub.in' },
    { role: 'Warehouse', email: 'rahul.kapoor@yahoo.co.in' },
    { role: 'Top Management', email: 'meera.desai@yahoo.in' },
];

export default function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const toast = useToast();

    const [email, setEmail] = useState('satyamshakdwip@gmail.com');
    const [password, setPassword] = useState('password');
    const [showDemos, setShowDemos] = useState(false);
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [isRegistering, setIsRegistering] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            if (isRegistering) {
                await api.auth.register({ email, password, firstName, lastName });
                toast.success('Registration successful! Please sign in.');
                setIsRegistering(false);
            } else {
                await login(email, password);
                toast.success('Welcome back!');
                navigate('/');
            }
        } catch (err) {
            console.error(err);
            let msg = err.message || 'Login failed. Check email and password.';
            if (msg.includes('fetch') || msg.includes('Network')) msg = 'Cannot reach server. Is the backend running? Start: cd backend then mvn spring-boot:run';
            setError(msg);
            toast.error(msg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-50 p-4 min-w-0">
            <Card className="w-full max-w-md p-5 sm:p-8 shadow-xl border-slate-200">
                <div className="mb-6 sm:mb-8 text-center">
                    <div className="mx-auto w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white font-bold shadow-lg shadow-primary-500/30 mb-4">
                        FH
                    </div>
                    <h1 className="text-xl sm:text-2xl font-display font-bold text-slate-900">Welcome back</h1>
                    <p className="mt-2 text-sm text-slate-500">Sign in to your dashboard to continue</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
                    <div>
                        <Input
                            label="Email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            autoFocus
                        />
                        <button
                            type="button"
                            onClick={() => setShowDemos((v) => !v)}
                            className="mt-1.5 text-xs text-primary-600 hover:text-primary-700 hover:underline"
                        >
                            {showDemos ? 'Hide demo accounts' : 'Show all demo emails'}
                        </button>
                        {showDemos && (
                            <ul className="mt-2 rounded-lg border border-slate-200 bg-slate-50 max-h-40 overflow-y-auto">
                                {DEMO_ACCOUNTS.map(({ role, email: demoEmail }) => (
                                    <li key={demoEmail}>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setEmail(demoEmail);
                                                setPassword('password');
                                            }}
                                            className={`w-full text-left px-3 py-2 text-sm hover:bg-primary-50 hover:text-primary-700 ${email === demoEmail ? 'bg-primary-100 text-primary-800 font-medium' : 'text-slate-700'}`}
                                        >
                                            <span className="font-medium text-slate-500 mr-2">{role}:</span>
                                            {demoEmail}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                    <Input
                        label="Password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    {error && (
                        <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
                            {error}
                        </div>
                    )}

                    <Button
                        type="submit"
                        variant="primary"
                        className="w-full"
                        loading={loading}
                    >
                        Sign In
                    </Button>

                    <div className="text-center text-xs text-slate-500 space-y-1 break-words">
                        <p>Password for all demo accounts: <strong>password</strong></p>
                        <p className="hidden sm:block">Backend: port 8080. DB: run database/schema.sql</p>
                    </div>
                </form>
            </Card>
        </div>
    );
}

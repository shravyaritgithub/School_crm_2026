import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, Loader2, Lock, User, BookOpen, Users, CalendarCheck, ShieldCheck } from 'lucide-react';
import { useAuth } from '../auth';

const highlights = [
    { icon: Users, text: 'Student & staff records in one place' },
    { icon: CalendarCheck, text: 'Attendance, exams, and timetables' },
    { icon: BookOpen, text: 'Academics, library, and transport' },
    { icon: ShieldCheck, text: 'Secure role-based access' },
];

export default function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSubmitting(true);
        try {
            await login(username.trim(), password);
            navigate('/dashboard', { replace: true });
        } catch (err) {
            const msg = err.response?.data?.message
                || Object.values(err.response?.data?.errors || {}).flat()[0]
                || 'Login failed. Please try again.';
            setError(msg);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-bg flex">
            {/* Left brand panel */}
            <div className="hidden lg:flex lg:w-[46%] xl:w-[44%] relative overflow-hidden bg-gradient-to-br from-primary via-[#1a4a9e] to-[#0f2a66] text-white p-12 flex-col justify-between">
                <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-white/5" />
                <div className="absolute top-1/3 -right-16 w-64 h-64 rounded-full bg-white/5" />
                <div className="absolute -bottom-20 left-1/4 w-72 h-72 rounded-full bg-secondary/10" />

                <div className="relative">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-white/15 backdrop-blur flex items-center justify-center ring-1 ring-white/20">
                            <GraduationCap className="w-7 h-7 text-white" />
                        </div>
                        <div>
                            <p className="text-lg font-bold leading-tight">Sunrise Public School</p>
                            <p className="text-blue-200 text-sm">School Management System</p>
                        </div>
                    </div>
                </div>

                <div className="relative">
                    <p className="text-blue-200 text-sm font-medium uppercase tracking-wider mb-3">Welcome back</p>
                    <h2 className="text-4xl xl:text-5xl font-bold leading-tight">
                        Manage your school,
                        <span className="text-secondary"> beautifully.</span>
                    </h2>
                    <p className="mt-5 text-blue-100/90 text-base max-w-md leading-relaxed">
                        A single place for admissions, attendance, fees, exams, and everything that keeps your school running smoothly.
                    </p>

                    <div className="mt-10 space-y-4">
                        {highlights.map((h) => {
                            const Icon = h.icon;
                            return (
                                <div key={h.text} className="flex items-center gap-3">
                                    <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center ring-1 ring-white/10">
                                        <Icon className="w-4 h-4 text-secondary" />
                                    </div>
                                    <span className="text-sm text-blue-50">{h.text}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>

                <p className="relative text-xs text-blue-200/70">
                    © {new Date().getFullYear()} Sunrise Public School. All rights reserved.
                </p>
            </div>

            {/* Right form panel */}
            <div className="flex-1 flex items-center justify-center p-6 sm:p-10">
                <div className="w-full max-w-md">
                    <div className="lg:hidden flex items-center gap-3 mb-10">
                        <div className="w-11 h-11 rounded-xl bg-primary flex items-center justify-center">
                            <GraduationCap className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <p className="font-bold text-ink leading-tight">Sunrise Public School</p>
                            <p className="text-xs text-muted">School Management System</p>
                        </div>
                    </div>

                    <div className="mb-8">
                        <h1 className="text-2xl sm:text-3xl font-bold text-ink">Sign in to your account</h1>
                        <p className="text-sm text-muted mt-2">Enter your credentials to access the dashboard.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-line p-6 sm:p-8 space-y-5">
                        {error && (
                            <div className="px-4 py-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
                                {error}
                            </div>
                        )}

                        <div>
                            <label htmlFor="username" className="block text-sm font-medium text-ink mb-1.5">
                                Username
                            </label>
                            <div className="relative">
                                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                                <input
                                    id="username"
                                    type="text"
                                    autoComplete="username"
                                    required
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    className="w-full pl-9 pr-4 py-2.5 text-sm border border-line rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-shadow"
                                    placeholder="Enter your username"
                                />
                            </div>
                        </div>

                        <div>
                            <div className="flex items-center justify-between mb-1.5">
                                <label htmlFor="password" className="block text-sm font-medium text-ink">
                                    Password
                                </label>
                                <span className="text-xs text-muted">Forgot password? Contact admin</span>
                            </div>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                                <input
                                    id="password"
                                    type="password"
                                    autoComplete="current-password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full pl-9 pr-4 py-2.5 text-sm border border-line rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-shadow"
                                    placeholder="Enter your password"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={submitting}
                            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-primary hover:bg-primary-dark disabled:opacity-60 text-white text-sm font-semibold rounded-lg transition-colors shadow-sm"
                        >
                            {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                            {submitting ? 'Signing in...' : 'Sign In'}
                        </button>

                        <p className="text-xs text-muted text-center pt-1">
                            Demo credentials: <span className="font-medium text-ink">admin</span> / <span className="font-medium text-ink">password</span>
                        </p>
                    </form>

                    <p className="text-center text-xs text-muted mt-6">
                        Authorized school personnel only. All access is logged.
                    </p>
                </div>
            </div>
        </div>
    );
}

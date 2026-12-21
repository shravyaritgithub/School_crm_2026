import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    AlertCircle,
    ArrowRight,
    BookOpen,
    CalendarCheck,
    Eye,
    EyeOff,
    GraduationCap,
    Loader2,
    Lock,
    ShieldCheck,
    Sparkles,
    User,
    Users,
} from 'lucide-react';
import { useAuth } from '../auth';

const highlights = [
    { icon: Users, text: 'Student & staff records in one place' },
    { icon: CalendarCheck, text: 'Attendance, exams and timetables' },
    { icon: BookOpen, text: 'Academics, library and transport' },
    { icon: ShieldCheck, text: 'Secure role-based access' },
];

export default function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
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

    const useDemoCredentials = () => {
        setUsername('admin');
        setPassword('password');
        setError('');
    };

    return (
        <div className="flex min-h-screen bg-bg">
            {/* Brand panel */}
            <div className="brand-mesh relative hidden w-[46%] flex-col justify-between overflow-hidden p-10 text-white lg:flex xl:w-[44%] xl:p-14">
                <div className="pointer-events-none absolute inset-0 opacity-[0.12]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '28px 28px' }} />
                <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-white/[0.06] blur-2xl" />
                <div className="absolute -bottom-28 right-0 h-96 w-96 rounded-full bg-sky-400/20 blur-3xl" />

                <div className="relative animate-fade-up">
                    <div className="flex items-center gap-3">
                        <div className="icon-tile h-12 w-12 bg-white/15 ring-1 ring-white/25 backdrop-blur-md">
                            <GraduationCap className="h-7 w-7" />
                        </div>
                        <div>
                            <p className="text-lg font-bold leading-tight tracking-tight">Sunrise Public School</p>
                            <p className="text-xs font-medium uppercase tracking-[0.14em] text-blue-200">School Management System</p>
                        </div>
                    </div>
                </div>

                <div className="relative animate-fade-up" style={{ animationDelay: '100ms' }}>
                    <span className="soft-badge border-white/20 bg-white/10 text-blue-100 backdrop-blur">
                        <Sparkles className="h-3.5 w-3.5 text-secondary" />
                        Welcome back
                    </span>
                    <h2 className="mt-5 text-4xl font-bold leading-[1.15] tracking-tight xl:text-5xl">
                        Manage your school,
                        <span className="text-secondary"> beautifully.</span>
                    </h2>
                    <p className="mt-5 max-w-md text-[15px] leading-relaxed text-blue-100/90">
                        Admissions, attendance, fees, exams — everything that keeps your school running smoothly, in one calm workspace.
                    </p>

                    <div className="mt-10 grid grid-cols-1 gap-3 xl:grid-cols-2">
                        {highlights.map((h) => {
                            const Icon = h.icon;
                            return (
                                <div key={h.text} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.07] p-3 backdrop-blur-sm transition-colors hover:bg-white/[0.12]">
                                    <span className="icon-tile h-9 w-9 bg-white/10 text-secondary ring-1 ring-white/10">
                                        <Icon className="h-4 w-4" />
                                    </span>
                                    <span className="text-[13px] leading-snug text-blue-50">{h.text}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>

                <p className="relative text-xs text-blue-200/70">
                    © {new Date().getFullYear()} Sunrise Public School. All rights reserved.
                </p>
            </div>

            {/* Form panel */}
            <div className="flex flex-1 items-center justify-center p-5 sm:p-10">
                <div className="w-full max-w-md animate-fade-up">
                    <div className="mb-9 flex items-center gap-3 lg:hidden">
                        <div className="icon-tile h-11 w-11 bg-gradient-to-br from-primary to-[#2f65c4] text-white shadow-md shadow-primary/20">
                            <GraduationCap className="h-6 w-6" />
                        </div>
                        <div>
                            <p className="font-bold leading-tight text-ink">Sunrise Public School</p>
                            <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-muted">School Management</p>
                        </div>
                    </div>

                    <div className="mb-7">
                        <span className="eyebrow">Secure access</span>
                        <h1 className="mt-2 text-[28px] font-bold tracking-tight text-ink sm:text-3xl">Sign in to your account</h1>
                        <p className="mt-2 text-sm text-muted">Enter your credentials to open your workspace.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="surface space-y-5 p-6 shadow-panel sm:p-8">
                        {error && (
                            <div className="animate-pop-in flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                                <span>{error}</span>
                            </div>
                        )}

                        <div>
                            <label htmlFor="username" className="field-label">Username</label>
                            <div className="relative">
                                <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                                <input
                                    id="username"
                                    type="text"
                                    autoComplete="username"
                                    required
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    className="field-input pl-10"
                                    placeholder="Enter your username"
                                />
                            </div>
                        </div>

                        <div>
                            <div className="mb-1.5 flex items-center justify-between">
                                <label htmlFor="password" className="field-label mb-0">Password</label>
                                <span className="text-xs text-muted">Forgot password? Contact admin</span>
                            </div>
                            <div className="relative">
                                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                                <input
                                    id="password"
                                    type={showPassword ? 'text' : 'password'}
                                    autoComplete="current-password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="field-input px-10"
                                    placeholder="Enter your password"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-muted transition-colors hover:bg-bg hover:text-primary"
                                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                                >
                                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                </button>
                            </div>
                        </div>

                        <button type="submit" disabled={submitting} className="btn-primary h-11 w-full">
                            {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShieldCheck className="h-4 w-4" />}
                            {submitting ? 'Signing in…' : 'Sign In'}
                            {!submitting && <ArrowRight className="ml-auto h-4 w-4 opacity-70" />}
                        </button>

                        <div className="flex items-center gap-3">
                            <span className="h-px flex-1 bg-line" />
                            <span className="text-[11px] font-medium uppercase tracking-wider text-muted">Demo access</span>
                            <span className="h-px flex-1 bg-line" />
                        </div>

                        <button type="button" onClick={useDemoCredentials} className="btn-quiet w-full justify-between">
                            <span className="text-xs text-muted">Use <span className="font-semibold text-ink">admin</span> / <span className="font-semibold text-ink">password</span></span>
                            <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                    </form>

                    <p className="mt-6 text-center text-xs text-muted">
                        Authorized school personnel only · All access is logged
                    </p>
                </div>
            </div>
        </div>
    );
}

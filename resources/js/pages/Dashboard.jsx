import { Link } from 'react-router-dom';
import { useAuth } from '../auth';
import {
    AlertCircle,
    ArrowRight,
    Bell,
    BookOpen,
    CalendarCheck,
    CalendarDays,
    CheckCircle2,
    ClipboardList,
    Clock,
    CreditCard,
    GraduationCap,
    Sparkles,
    TrendingDown,
    TrendingUp,
    UserPlus,
    Users,
    Wallet,
} from 'lucide-react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    PieChart,
    Pie,
    Cell,
} from 'recharts';

const tooltipStyle = {
    borderRadius: 12,
    border: '1px solid #E2E8F0',
    boxShadow: '0 14px 35px -18px rgb(15 23 42 / 0.45)',
    fontSize: 12,
    padding: '8px 12px',
};

const stats = [
    { label: 'Total Students', value: '1,248', change: '+4.2%', note: 'vs last month', up: true, icon: Users, color: 'bg-blue-50 text-primary ring-blue-100', accent: 'bg-primary' },
    { label: 'Total Teachers', value: '86', change: '+2', note: 'this year', up: true, icon: GraduationCap, color: 'bg-emerald-50 text-emerald-600 ring-emerald-100', accent: 'bg-emerald-500' },
    { label: 'Attendance Today', value: '94.3%', change: '+1.1%', note: 'vs last week', up: true, icon: CalendarCheck, color: 'bg-amber-50 text-amber-600 ring-amber-100', accent: 'bg-amber-500' },
    { label: 'Fee Collected', value: '₹18.6L', change: '72%', note: 'of yearly target', up: true, icon: Wallet, color: 'bg-cyan-50 text-cyan-700 ring-cyan-100', accent: 'bg-cyan-500' },
    { label: 'Total Classes', value: '42', change: '+3', note: 'this term', up: true, icon: BookOpen, color: 'bg-violet-50 text-violet-600 ring-violet-100', accent: 'bg-violet-500' },
    { label: 'Total Parents', value: '980', change: '+18', note: 'this month', up: true, icon: Users, color: 'bg-rose-50 text-rose-600 ring-rose-100', accent: 'bg-rose-500' },
    { label: 'Pending Fees', value: '₹4.2L', change: '-8%', note: 'vs last month', up: false, icon: AlertCircle, color: 'bg-orange-50 text-orange-600 ring-orange-100', accent: 'bg-orange-500' },
    { label: 'Upcoming Exams', value: '6', change: 'This month', note: '', neutral: true, icon: ClipboardList, color: 'bg-indigo-50 text-indigo-600 ring-indigo-100', accent: 'bg-indigo-500' },
];

const feeData = [
    { month: 'Apr', collected: 12.4, due: 3.2 },
    { month: 'May', collected: 14.1, due: 2.8 },
    { month: 'Jun', collected: 11.8, due: 4.1 },
    { month: 'Jul', collected: 16.2, due: 2.5 },
    { month: 'Aug', collected: 15.5, due: 3.0 },
    { month: 'Sep', collected: 17.8, due: 2.2 },
    { month: 'Oct', collected: 13.9, due: 3.8 },
    { month: 'Nov', collected: 18.6, due: 2.0 },
    { month: 'Dec', collected: 16.4, due: 2.6 },
];

const attendanceData = [
    { name: 'Present', value: 1176, color: '#16A34A' },
    { name: 'Absent', value: 48, color: '#EF4444' },
    { name: 'Late', value: 24, color: '#F59E0B' },
];

const weeklyAttendance = [
    { day: 'Mon', present: 96, absent: 4 },
    { day: 'Tue', present: 94, absent: 6 },
    { day: 'Wed', present: 97, absent: 3 },
    { day: 'Thu', present: 93, absent: 7 },
    { day: 'Fri', present: 95, absent: 5 },
    { day: 'Sat', present: 91, absent: 9 },
];

const recentAdmissions = [
    { name: 'Aarav Sharma', class: 'Grade 8-A', date: 'Dec 18, 2026', status: 'Active' },
    { name: 'Diya Patel', class: 'Grade 7-B', date: 'Dec 17, 2026', status: 'Active' },
    { name: 'Vivaan Kapoor', class: 'Grade 1-A', date: 'Dec 16, 2026', status: 'Pending' },
    { name: 'Saanvi Reddy', class: 'Grade 3-C', date: 'Dec 15, 2026', status: 'Active' },
    { name: 'Arjun Malhotra', class: 'Grade 6-B', date: 'Dec 14, 2026', status: 'Pending' },
];

const upcomingEvents = [
    { title: 'Mid-Term Examination', date: 'Dec 22, 2026', type: 'Exam', tone: 'border-indigo-200 bg-indigo-50 text-indigo-700', dot: 'bg-indigo-500' },
    { title: 'Parent-Teacher Meeting', date: 'Dec 24, 2026', type: 'Meeting', tone: 'border-amber-200 bg-amber-50 text-amber-700', dot: 'bg-amber-500' },
    { title: 'Winter Break Starts', date: 'Dec 28, 2026', type: 'Holiday', tone: 'border-emerald-200 bg-emerald-50 text-emerald-700', dot: 'bg-emerald-500' },
    { title: 'Annual Sports Day', date: 'Jan 10, 2027', type: 'Event', tone: 'border-rose-200 bg-rose-50 text-rose-700', dot: 'bg-rose-500' },
];

const notices = [
    { text: 'Fee submission deadline for Term 3 is Dec 31, 2026.', icon: CreditCard, tone: 'bg-amber-50 text-amber-600' },
    { text: 'Grade 10 pre-board results have been published.', icon: CheckCircle2, tone: 'bg-emerald-50 text-emerald-600' },
    { text: 'Staff meeting scheduled tomorrow at 9:00 AM.', icon: Bell, tone: 'bg-blue-50 text-primary' },
];

const statusBadge = {
    Active: 'border-emerald-200 bg-emerald-50 text-emerald-700',
    Pending: 'border-amber-200 bg-amber-50 text-amber-700',
};

function SectionCard({ title, subtitle, action, children, className = '' }) {
    return (
        <section className={`surface animate-fade-up p-5 sm:p-6 ${className}`}>
            <div className="mb-5 flex items-start justify-between gap-4">
                <div>
                    <h3 className="section-title">{title}</h3>
                    {subtitle && <p className="section-subtitle">{subtitle}</p>}
                </div>
                {action}
            </div>
            {children}
        </section>
    );
}

function StatCard({ item, index }) {
    const Icon = item.icon;
    return (
        <div
            className="surface surface-hover animate-fade-up relative overflow-hidden p-5"
            style={{ animationDelay: `${index * 55}ms` }}
        >
            <div className={`pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full opacity-[0.07] ${item.accent}`} />
            <div className="relative flex items-start justify-between gap-3">
                <div className="min-w-0">
                    <p className="eyebrow truncate">{item.label}</p>
                    <p className="mt-2 text-[26px] font-bold leading-none tracking-tight text-ink">{item.value}</p>
                    <div className="mt-3 flex flex-wrap items-center gap-1.5">
                        {item.neutral ? (
                            <span className="soft-badge border-line bg-bg text-muted">{item.change}</span>
                        ) : (
                            <span className={`soft-badge ${item.up ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : 'border-rose-200 bg-rose-50 text-rose-700'}`}>
                                {item.up ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                                {item.change}
                            </span>
                        )}
                        {item.note && <span className="text-[11px] text-muted">{item.note}</span>}
                    </div>
                </div>
                <div className={`icon-tile h-12 w-12 ring-4 ${item.color}`}>
                    <Icon className="h-6 w-6" />
                </div>
            </div>
        </div>
    );
}

export default function Dashboard() {
    const { user } = useAuth();
    const hour = new Date().getHours();
    const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
    const firstName = user?.name?.split(' ')[0] || 'Admin';

    return (
        <div className="space-y-6">
            {/* Welcome banner */}
            <div className="hero-mesh relative animate-fade-up overflow-hidden rounded-2xl p-6 text-white shadow-panel sm:p-8">
                <div className="pointer-events-none absolute inset-0 opacity-[0.1]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '26px 26px' }} />
                <div className="absolute -right-12 -top-16 h-56 w-56 rounded-full bg-white/10" />
                <div className="absolute -bottom-24 right-24 h-52 w-52 rounded-full bg-sky-400/10" />
                <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                    <div className="max-w-2xl">
                        <span className="soft-badge border-white/20 bg-white/10 text-blue-100 backdrop-blur">
                            <Sparkles className="h-3.5 w-3.5 text-secondary" />
                            School overview
                        </span>
                        <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
                            {greeting}, {firstName} 👋
                        </h2>
                        <p className="mt-2 text-sm leading-relaxed text-blue-100/90">
                            Here&apos;s what&apos;s happening at Sunrise Public School today. You have{' '}
                            <span className="font-semibold text-white">3 notices</span> and{' '}
                            <span className="font-semibold text-white">18 pending admissions</span> to review.
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                        <div className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-xs font-medium text-blue-100 backdrop-blur-md">
                            <CalendarDays className="h-4 w-4 text-secondary" />
                            {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                        </div>
                        <Link to="/attendance/reports" className="btn rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-white backdrop-blur-md hover:bg-white/20">
                            View reports <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((s, i) => (
                    <StatCard key={s.label} item={s} index={i} />
                ))}
            </div>

            {/* Charts row */}
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
                <SectionCard
                    className="xl:col-span-2"
                    title="Fee Collection Overview"
                    subtitle="Collected vs due fees (in lakhs)"
                    action={
                        <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium text-muted">
                            <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-primary" />Collected</span>
                            <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-sky-300" />Due</span>
                        </div>
                    }
                >
                    <div className="h-72">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={feeData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorCollected" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#1E3A8A" stopOpacity={0.2} />
                                        <stop offset="95%" stopColor="#1E3A8A" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="4 4" stroke="#E2E8F0" vertical={false} />
                                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${v}L`} />
                                <Tooltip
                                    contentStyle={tooltipStyle}
                                    cursor={{ stroke: '#CBD5E1', strokeDasharray: '4 4' }}
                                    formatter={(value, name) => [`₹${value}L`, name === 'collected' ? 'Collected' : 'Due']}
                                />
                                <Area type="monotone" dataKey="collected" stroke="#1E3A8A" strokeWidth={2.5} fill="url(#colorCollected)" activeDot={{ r: 5, strokeWidth: 3, stroke: '#fff' }} />
                                <Area type="monotone" dataKey="due" stroke="#93C5FD" strokeWidth={2} fill="transparent" strokeDasharray="5 4" activeDot={{ r: 4 }} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </SectionCard>

                <SectionCard title="Today's Attendance" subtitle="Student attendance breakdown">
                    <div className="relative h-56">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie data={attendanceData} innerRadius={68} outerRadius={92} paddingAngle={3} dataKey="value" stroke="none">
                                    {attendanceData.map((entry) => (
                                        <Cell key={entry.name} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip contentStyle={tooltipStyle} />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                            <div className="text-center">
                                <p className="text-2xl font-bold tracking-tight text-ink">94.3%</p>
                                <p className="text-xs text-muted">Present</p>
                            </div>
                        </div>
                    </div>
                    <div className="mt-2 space-y-2.5 border-t border-line/80 pt-4">
                        {attendanceData.map((d) => (
                            <div key={d.name} className="flex items-center justify-between text-sm">
                                <span className="flex items-center gap-2 text-muted">
                                    <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: d.color }} />
                                    {d.name}
                                </span>
                                <span className="font-semibold text-ink">{d.value.toLocaleString()}</span>
                            </div>
                        ))}
                    </div>
                </SectionCard>
            </div>

            {/* Weekly attendance + notices */}
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
                <SectionCard
                    className="xl:col-span-2"
                    title="Weekly Attendance"
                    subtitle="This week's student presence (%)"
                    action={<span className="soft-badge border-emerald-200 bg-emerald-50 text-emerald-700">Avg 94.3%</span>}
                >
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={weeklyAttendance} barGap={6} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="4 4" stroke="#E2E8F0" vertical={false} />
                                <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} domain={[80, 100]} tickFormatter={(v) => `${v}%`} />
                                <Tooltip
                                    contentStyle={tooltipStyle}
                                    cursor={{ fill: '#F1F5F9' }}
                                    formatter={(value, name) => [`${value}%`, name === 'present' ? 'Present' : 'Absent']}
                                />
                                <Bar dataKey="present" fill="#1E3A8A" radius={[6, 6, 0, 0]} maxBarSize={42} />
                                <Bar dataKey="absent" fill="#FCA5A5" radius={[6, 6, 0, 0]} maxBarSize={42} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </SectionCard>

                <SectionCard
                    title="Notices"
                    action={<span className="soft-badge border-primary/15 bg-primary-soft text-primary">3 new</span>}
                >
                    <div className="space-y-4">
                        {notices.map((n, i) => {
                            const Icon = n.icon;
                            return (
                                <div key={i} className="flex gap-3">
                                    <div className={`icon-tile h-9 w-9 ${n.tone}`}>
                                        <Icon className="h-4 w-4" />
                                    </div>
                                    <p className="pt-1 text-sm leading-relaxed text-muted">{n.text}</p>
                                </div>
                            );
                        })}
                    </div>
                    <div className="mt-6 border-t border-line/80 pt-4">
                        <h4 className="eyebrow mb-3">Quick Actions</h4>
                        <div className="grid grid-cols-2 gap-2">
                            {[
                                { label: 'Add Student', icon: UserPlus, to: '/students/add' },
                                { label: 'Attendance', icon: CalendarCheck, to: '/attendance/students' },
                                { label: 'Collect Fee', icon: CreditCard, to: '/fees/collection' },
                                { label: 'Schedule Exam', icon: Clock, to: '/examinations/schedule' },
                            ].map((a) => (
                                <Link key={a.label} to={a.to} className="btn-quiet justify-start px-3 py-2.5 text-xs hover:-translate-y-px">
                                    <a.icon className="h-4 w-4 shrink-0 text-primary" />
                                    <span className="truncate">{a.label}</span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </SectionCard>
            </div>

            {/* Recent admissions + upcoming events */}
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
                <section className="surface animate-fade-up overflow-hidden xl:col-span-2">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4 sm:px-6">
                        <div>
                            <h3 className="section-title">Recent Admissions</h3>
                            <p className="section-subtitle">Latest student applications</p>
                        </div>
                        <Link to="/students/admissions" className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-sm font-semibold text-primary transition-colors hover:bg-primary-soft">
                            View all <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-line bg-bg/60">
                                    {['Student', 'Class', 'Date', 'Status'].map((h) => (
                                        <th key={h} className="px-6 py-3 text-left text-[11px] font-bold uppercase tracking-[0.1em] text-muted">{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-line/70">
                                {recentAdmissions.map((s) => (
                                    <tr key={s.name} className="group transition-colors hover:bg-primary/[0.025]">
                                        <td className="px-6 py-3">
                                            <div className="flex items-center gap-3">
                                                <div className="icon-tile h-9 w-9 bg-gradient-to-br from-primary to-[#3b6fc7] text-[11px] font-bold text-white">
                                                    {s.name.split(' ').map((p) => p[0]).slice(0, 2).join('')}
                                                </div>
                                                <span className="font-semibold text-ink">{s.name}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-3 text-muted">{s.class}</td>
                                        <td className="px-6 py-3 text-muted">{s.date}</td>
                                        <td className="px-6 py-3">
                                            <span className={`soft-badge ${statusBadge[s.status]}`}>{s.status}</span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                <SectionCard title="Upcoming Events" action={<CalendarDays className="h-4 w-4 text-muted" />}>
                    <div className="space-y-1">
                        {upcomingEvents.map((e) => (
                            <div key={e.title} className="flex gap-3">
                                <div className="flex flex-col items-center pt-2">
                                    <span className={`h-2.5 w-2.5 rounded-full ring-4 ring-white ${e.dot}`} />
                                    <span className="mt-1 w-px flex-1 bg-line" />
                                </div>
                                <div className="min-w-0 pb-4">
                                    <p className="text-sm font-semibold text-ink">{e.title}</p>
                                    <p className="mt-0.5 text-xs text-muted">{e.date}</p>
                                    <span className={`soft-badge mt-2 ${e.tone}`}>{e.type}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </SectionCard>
            </div>
        </div>
    );
}

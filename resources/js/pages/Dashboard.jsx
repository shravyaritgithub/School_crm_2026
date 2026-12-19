import { Link } from "react-router-dom";
import { useAuth } from "../auth";
import {
    Users,
    GraduationCap,
    BookOpen,
    CalendarCheck,
    Wallet,
    ClipboardList,
    TrendingUp,
    TrendingDown,
    ArrowRight,
    Clock,
    UserPlus,
    CreditCard,
    AlertCircle,
    CheckCircle2,
    CalendarDays,
    Bell,
} from "lucide-react";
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
} from "recharts";

const stats = [
    { label: "Total Students", value: "1,248", change: "+4.2%", up: true, icon: Users, color: "bg-blue-50 text-primary", ring: "ring-blue-100" },
    { label: "Total Teachers", value: "86", change: "+2", up: true, icon: GraduationCap, color: "bg-emerald-50 text-emerald-600", ring: "ring-emerald-100" },
    { label: "Attendance Today", value: "94.3%", change: "+1.1%", up: true, icon: CalendarCheck, color: "bg-amber-50 text-amber-600", ring: "ring-amber-100" },
    { label: "Fee Collected", value: "₹18.6L", change: "72%", up: true, icon: Wallet, color: "bg-cyan-50 text-cyan-700", ring: "ring-cyan-100" },
    { label: "Total Classes", value: "42", change: "12 sec", up: true, icon: BookOpen, color: "bg-violet-50 text-violet-600", ring: "ring-violet-100" },
    { label: "Total Parents", value: "980", change: "+18", up: true, icon: Users, color: "bg-rose-50 text-rose-600", ring: "ring-rose-100" },
    { label: "Pending Fees", value: "₹4.2L", change: "-8%", up: false, icon: AlertCircle, color: "bg-orange-50 text-orange-600", ring: "ring-orange-100" },
    { label: "Upcoming Exams", value: "6", change: "This month", up: true, icon: ClipboardList, color: "bg-indigo-50 text-indigo-600", ring: "ring-indigo-100" },
];

const feeData = [
    { month: "Apr", collected: 12.4, due: 3.2 },
    { month: "May", collected: 14.1, due: 2.8 },
    { month: "Jun", collected: 11.8, due: 4.1 },
    { month: "Jul", collected: 16.2, due: 2.5 },
    { month: "Aug", collected: 15.5, due: 3.0 },
    { month: "Sep", collected: 17.8, due: 2.2 },
    { month: "Oct", collected: 13.9, due: 3.8 },
    { month: "Nov", collected: 18.6, due: 2.0 },
    { month: "Dec", collected: 16.4, due: 2.6 },
];

const attendanceData = [
    { name: "Present", value: 1176, color: "#16A34A" },
    { name: "Absent", value: 48, color: "#EF4444" },
    { name: "Late", value: 24, color: "#F59E0B" },
];

const weeklyAttendance = [
    { day: "Mon", present: 96, absent: 4 },
    { day: "Tue", present: 94, absent: 6 },
    { day: "Wed", present: 97, absent: 3 },
    { day: "Thu", present: 93, absent: 7 },
    { day: "Fri", present: 95, absent: 5 },
    { day: "Sat", present: 91, absent: 9 },
];

const recentAdmissions = [
    { name: "Aarav Sharma", class: "Grade 8-A", date: "Dec 18, 2026", status: "Active" },
    { name: "Diya Patel", class: "Grade 7-B", date: "Dec 17, 2026", status: "Active" },
    { name: "Vivaan Kapoor", class: "Grade 1-A", date: "Dec 16, 2026", status: "Pending" },
    { name: "Saanvi Reddy", class: "Grade 3-C", date: "Dec 15, 2026", status: "Active" },
    { name: "Arjun Malhotra", class: "Grade 6-B", date: "Dec 14, 2026", status: "Pending" },
];

const upcomingEvents = [
    { title: "Mid-Term Examination", date: "Dec 22, 2026", type: "Exam", color: "bg-indigo-50 text-indigo-700 border-indigo-200" },
    { title: "Parent-Teacher Meeting", date: "Dec 24, 2026", type: "Meeting", color: "bg-amber-50 text-amber-700 border-amber-200" },
    { title: "Winter Break Starts", date: "Dec 28, 2026", type: "Holiday", color: "bg-emerald-50 text-emerald-700 border-emerald-200" },
    { title: "Annual Sports Day", date: "Jan 10, 2027", type: "Event", color: "bg-rose-50 text-rose-700 border-rose-200" },
];

const notices = [
    { text: "Fee submission deadline for Term 3 is Dec 31, 2026.", icon: CreditCard, tone: "text-amber-600 bg-amber-50" },
    { text: "Grade 10 pre-board results have been published.", icon: CheckCircle2, tone: "text-emerald-600 bg-emerald-50" },
    { text: "Staff meeting scheduled tomorrow at 9:00 AM.", icon: Bell, tone: "text-blue-600 bg-blue-50" },
];

const statusBadge = {
    Active: "bg-emerald-50 text-emerald-700 border-emerald-200",
    Pending: "bg-amber-50 text-amber-700 border-amber-200",
};

function StatCard({ item }) {
    const Icon = item.icon;
    return (
        <div className="bg-white rounded-xl border border-line shadow-sm p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between gap-3">
                <div>
                    <p className="text-xs font-medium text-muted uppercase tracking-wide">{item.label}</p>
                    <p className="text-2xl font-bold text-ink mt-2">{item.value}</p>
                    <div className="flex items-center gap-1.5 mt-2">
                        {item.up ? (
                            <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />
                        ) : (
                            <TrendingDown className="w-3.5 h-3.5 text-red-500" />
                        )}
                        <span className={`text-xs font-medium ${item.up ? "text-emerald-600" : "text-red-600"}`}>
                            {item.change}
                        </span>
                        <span className="text-xs text-muted">vs last month</span>
                    </div>
                </div>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ring-4 ${item.color} ${item.ring}`}>
                    <Icon className="w-6 h-6" />
                </div>
            </div>
        </div>
    );
}

export default function Dashboard() {
    const { user } = useAuth();
    const hour = new Date().getHours();
    const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
    const firstName = user?.name?.split(" ")[0] || "Admin";

    return (
        <div className="space-y-6">
            {/* Welcome banner */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary to-[#2B5CB8] text-white p-6 sm:p-8 shadow-sm">
                <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-white/10" />
                <div className="absolute right-20 -bottom-12 w-36 h-36 rounded-full bg-white/5" />
                <div className="relative flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
                    <div>
                        <p className="text-blue-100 text-sm font-medium">School overview</p>
                        <h2 className="text-2xl sm:text-3xl font-bold mt-1">
                            {greeting}, {firstName} 👋
                        </h2>
                        <p className="text-blue-100 mt-2 text-sm max-w-xl">
                            Here&apos;s what&apos;s happening at Sunrise Public School today. You have{" "}
                            <span className="text-white font-semibold">3 notices</span> and{" "}
                            <span className="text-white font-semibold">18 pending admissions</span> to review.
                        </p>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-blue-100 bg-white/10 rounded-lg px-4 py-2.5 backdrop-blur-sm self-start">
                        <CalendarDays className="w-4 h-4" />
                        {new Date().toLocaleDateString("en-US", {
                            weekday: "long",
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                        })}
                    </div>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {stats.map((s) => (
                    <StatCard key={s.label} item={s} />
                ))}
            </div>

            {/* Charts row */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <div className="xl:col-span-2 bg-white rounded-xl border border-line shadow-sm p-6">
                    <div className="flex items-start justify-between gap-4 mb-6">
                        <div>
                            <h3 className="text-base font-semibold text-ink">Fee Collection Overview</h3>
                            <p className="text-sm text-muted mt-1">Collected vs due fees (in lakhs)</p>
                        </div>
                        <div className="flex items-center gap-4 text-xs text-muted">
                            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-primary" />Collected</span>
                            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-sky-200" />Due</span>
                        </div>
                    </div>
                    <div className="h-72">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={feeData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorCollected" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#1E3A8A" stopOpacity={0.18} />
                                        <stop offset="95%" stopColor="#1E3A8A" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#64748B" }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 12, fill: "#64748B" }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${v}L`} />
                                <Tooltip
                                    contentStyle={{ borderRadius: "10px", border: "1px solid #E2E8F0", fontSize: "13px" }}
                                    formatter={(value, name) => [`₹${value}L`, name === "collected" ? "Collected" : "Due"]}
                                />
                                <Area type="monotone" dataKey="collected" stroke="#1E3A8A" strokeWidth={2.5} fill="url(#colorCollected)" />
                                <Area type="monotone" dataKey="due" stroke="#93C5FD" strokeWidth={2} fill="transparent" strokeDasharray="5 4" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white rounded-xl border border-line shadow-sm p-6">
                    <h3 className="text-base font-semibold text-ink">Today&apos;s Attendance</h3>
                    <p className="text-sm text-muted mt-1">Student attendance breakdown</p>
                    <div className="h-56 mt-2 relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie data={attendanceData} innerRadius={68} outerRadius={92} paddingAngle={3} dataKey="value" stroke="none">
                                    {attendanceData.map((entry) => (
                                        <Cell key={entry.name} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip contentStyle={{ borderRadius: "10px", border: "1px solid #E2E8F0", fontSize: "13px" }} />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div className="text-center">
                                <p className="text-2xl font-bold text-ink">94.3%</p>
                                <p className="text-xs text-muted">Present</p>
                            </div>
                        </div>
                    </div>
                    <div className="space-y-2 mt-2">
                        {attendanceData.map((d) => (
                            <div key={d.name} className="flex items-center justify-between text-sm">
                                <span className="flex items-center gap-2 text-muted">
                                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} />
                                    {d.name}
                                </span>
                                <span className="font-medium text-ink">{d.value.toLocaleString()}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Weekly attendance + notices */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <div className="xl:col-span-2 bg-white rounded-xl border border-line shadow-sm p-6">
                    <div className="flex items-start justify-between gap-4 mb-6">
                        <div>
                            <h3 className="text-base font-semibold text-ink">Weekly Attendance</h3>
                            <p className="text-sm text-muted mt-1">This week&apos;s student presence (%)</p>
                        </div>
                        <span className="text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
                            Avg 94.3%
                        </span>
                    </div>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={weeklyAttendance} barGap={6} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                                <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#64748B" }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 12, fill: "#64748B" }} axisLine={false} tickLine={false} domain={[80, 100]} tickFormatter={(v) => `${v}%`} />
                                <Tooltip
                                    contentStyle={{ borderRadius: "10px", border: "1px solid #E2E8F0", fontSize: "13px" }}
                                    formatter={(value, name) => [`${value}%`, name === "present" ? "Present" : "Absent"]}
                                />
                                <Bar dataKey="present" fill="#1E3A8A" radius={[6, 6, 0, 0]} maxBarSize={42} />
                                <Bar dataKey="absent" fill="#FCA5A5" radius={[6, 6, 0, 0]} maxBarSize={42} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white rounded-xl border border-line shadow-sm p-6">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-base font-semibold text-ink">Notices</h3>
                        <span className="text-xs font-medium text-primary bg-blue-50 px-2 py-1 rounded-full">3 new</span>
                    </div>
                    <div className="space-y-4">
                        {notices.map((n, i) => {
                            const Icon = n.icon;
                            return (
                                <div key={i} className="flex gap-3">
                                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${n.tone}`}>
                                        <Icon className="w-4 h-4" />
                                    </div>
                                    <p className="text-sm text-muted leading-relaxed">{n.text}</p>
                                </div>
                            );
                        })}
                    </div>
                    <div className="mt-6 pt-4 border-t border-line">
                        <h4 className="text-sm font-semibold text-ink mb-3">Quick Actions</h4>
                        <div className="grid grid-cols-2 gap-2">
                            {[
                                { label: "Add Student", icon: UserPlus },
                                { label: "Take Attendance", icon: CalendarCheck },
                                { label: "Collect Fee", icon: CreditCard },
                                { label: "Schedule Exam", icon: Clock },
                            ].map((a) => (
                                <button
                                    key={a.label}
                                    className="flex items-center gap-2 px-3 py-2.5 text-xs font-medium text-ink bg-bg hover:bg-primary/5 hover:text-primary rounded-lg border border-line transition-colors text-left"
                                >
                                    <a.icon className="w-4 h-4 shrink-0" />
                                    {a.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent admissions + upcoming events */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <div className="xl:col-span-2 bg-white rounded-xl border border-line shadow-sm overflow-hidden">
                    <div className="flex items-center justify-between px-6 py-4 border-b border-line">
                        <div>
                            <h3 className="text-base font-semibold text-ink">Recent Admissions</h3>
                            <p className="text-sm text-muted mt-0.5">Latest student applications</p>
                        </div>
                        <Link to="/students/admissions" className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-primary-dark">
                            View all <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="bg-bg/70 border-b border-line">
                                    <th className="px-6 py-3 text-left text-xs font-semibold text-muted uppercase tracking-wide">Student</th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold text-muted uppercase tracking-wide">Class</th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold text-muted uppercase tracking-wide">Date</th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold text-muted uppercase tracking-wide">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-line">
                                {recentAdmissions.map((s) => (
                                    <tr key={s.name} className="hover:bg-bg/50 transition-colors">
                                        <td className="px-6 py-3">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-semibold">
                                                    {s.name.split(" ").map((p) => p[0]).slice(0, 2).join("")}
                                                </div>
                                                <span className="font-medium text-ink">{s.name}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-3 text-muted">{s.class}</td>
                                        <td className="px-6 py-3 text-muted">{s.date}</td>
                                        <td className="px-6 py-3">
                                            <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${statusBadge[s.status]}`}>
                                                {s.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="bg-white rounded-xl border border-line shadow-sm p-6">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-base font-semibold text-ink">Upcoming Events</h3>
                        <CalendarDays className="w-4 h-4 text-muted" />
                    </div>
                    <div className="space-y-4">
                        {upcomingEvents.map((e) => (
                            <div key={e.title} className="flex gap-3">
                                <div className="flex flex-col items-center pt-0.5">
                                    <span className="w-2 h-2 rounded-full bg-primary mt-1.5" />
                                    <span className="w-px flex-1 bg-line mt-1" />
                                </div>
                                <div className="pb-3 min-w-0">
                                    <p className="text-sm font-medium text-ink">{e.title}</p>
                                    <p className="text-xs text-muted mt-0.5">{e.date}</p>
                                    <span className={`inline-flex mt-2 px-2 py-0.5 rounded-full text-[11px] font-medium border ${e.color}`}>
                                        {e.type}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

import { useAuth } from "../auth";
import {
    Users,
    GraduationCap,
    BookOpen,
    CalendarCheck,
    Wallet,
    ClipboardList,
} from "lucide-react";

const CARDS = [
    {
        label: "Total Students",
        icon: Users,
        value: null,
        color: "bg-blue-50 text-primary",
    },
    {
        label: "Total Teachers",
        icon: GraduationCap,
        value: null,
        color: "bg-emerald-50 text-emerald-600",
    },
    {
        label: "Total Classes",
        icon: BookOpen,
        value: null,
        color: "bg-violet-50 text-violet-600",
    },
    {
        label: "Today's Attendance",
        icon: CalendarCheck,
        value: null,
        color: "bg-amber-50 text-amber-600",
    },
    {
        label: "Total Parents",
        icon: Users,
        value: null,
        color: "bg-rose-50 text-rose-600",
    },
    {
        label: "Fee Collection",
        icon: Wallet,
        value: null,
        color: "bg-cyan-50 text-cyan-600",
    },
    {
        label: "Pending Fees",
        icon: Wallet,
        value: null,
        color: "bg-orange-50 text-orange-600",
    },
    {
        label: "Upcoming Examinations",
        icon: ClipboardList,
        value: null,
        color: "bg-indigo-50 text-indigo-600",
    },
];

export default function Dashboard() {
    const { user } = useAuth();
    const hour = new Date().getHours();
    const greeting =
        hour < 12
            ? "Good morning"
            : hour < 17
              ? "Good afternoon"
              : "Good evening";

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-ink">
                    {greeting}, {user?.name?.split(" ")[0]}
                </h2>
                <p className="text-sm text-muted mt-1">
                    {new Date().toLocaleDateString("en-US", {
                        weekday: "long",
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                    })}
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {CARDS.map((card) => (
                    <div
                        key={card.label}
                        className="bg-white rounded-xl border border-line shadow-sm p-5 flex items-center gap-4"
                    >
                        <div
                            className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${card.color}`}
                        >
                            <card.icon className="w-6 h-6" />
                        </div>
                        <div className="min-w-0">
                            <p className="text-2xl font-bold text-ink">—</p>
                            <p className="text-xs text-muted truncate">
                                {card.label}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className="lg:col-span-2 bg-white rounded-xl border border-line shadow-sm p-6">
                    <h3 className="font-semibold text-ink">
                        Welcome to School CRM
                    </h3>
                    <p className="text-sm text-muted mt-2">
                        The horizontal navigation above gives you access to
                        every module — Students, Teachers, Academics,
                        Attendance, Fees, Examinations and more. Live statistics
                        and charts will appear here once the database modules
                        are built.
                    </p>
                </div>
                <div className="bg-white rounded-xl border border-line shadow-sm p-6">
                    <h3 className="font-semibold text-ink">Quick Actions</h3>
                    <ul className="mt-3 space-y-2 text-sm text-muted">
                        <li>• Add a new student admission</li>
                        <li>• Record today's attendance</li>
                        <li>• Collect a fee payment</li>
                        <li>• Schedule an examination</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}

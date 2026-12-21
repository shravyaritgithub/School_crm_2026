import { Award, CalendarOff, Clock } from 'lucide-react';
import ModuleView from '../../components/ModuleView';

const config = {
    type: "list",
    title: "Leave Management",
    subtitle: "Staff leave requests and approvals",
    stats: [
        {
            label: "Pending Requests",
            value: "7",
            icon: Clock
        },
        {
            label: "Approved This Month",
            value: "18",
            icon: Award
        },
        {
            label: "On Leave Today",
            value: "2",
            icon: CalendarOff
        }
    ],
    filters: [
        {
            label: "All Types",
            options: [
                "Casual Leave",
                "Sick Leave",
                "Earned Leave",
                "Maternity",
                "Unpaid"
            ]
        },
        {
            label: "All Status",
            options: [
                "Pending",
                "Approved",
                "Rejected"
            ]
        }
    ],
    columns: [
        {
            key: "name",
            label: "Staff Member"
        },
        {
            key: "type",
            label: "Leave Type"
        },
        {
            key: "from",
            label: "From"
        },
        {
            key: "to",
            label: "To"
        },
        {
            key: "days",
            label: "Days"
        },
        {
            key: "status",
            label: "Status",
            badge: {
                Pending: "amber",
                Approved: "green",
                Rejected: "red"
            }
        }
    ],
    rows: [
        {
            id: 1,
            name: "Mr. Imran Sheikh",
            type: "Earned Leave",
            from: "2026-12-20",
            to: "2026-12-27",
            days: 8,
            status: "Approved"
        },
        {
            id: 2,
            name: "Mrs. Lata Sharma",
            type: "Casual Leave",
            from: "2026-12-22",
            to: "2026-12-23",
            days: 2,
            status: "Pending"
        },
        {
            id: 3,
            name: "Mr. Ravi Patil",
            type: "Sick Leave",
            from: "2026-12-18",
            to: "2026-12-19",
            days: 2,
            status: "Approved"
        },
        {
            id: 4,
            name: "Ms. Neha Gupta",
            type: "Casual Leave",
            from: "2026-12-28",
            to: "2026-12-29",
            days: 2,
            status: "Pending"
        }
    ]
};

export default function LeaveManagement() {
    return <ModuleView path="/staff/leave" config={config} />;
}

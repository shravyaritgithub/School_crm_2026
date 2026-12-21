import { AlertCircle, CalendarOff, Users } from 'lucide-react';
import ModuleView from '../../components/ModuleView';

const config = {
    type: "list",
    title: "Outstanding Fees",
    subtitle: "Pending and overdue fee balances",
    stats: [
        {
            label: "Total Outstanding",
            value: "₹24.6L",
            icon: AlertCircle
        },
        {
            label: "Students with Dues",
            value: "342",
            icon: Users
        },
        {
            label: "Overdue (>30 days)",
            value: "₹9.1L",
            icon: CalendarOff
        }
    ],
    filters: [
        {
            label: "All Classes",
            options: [
                "Nursery",
                "LKG",
                "UKG",
                "Grade 1",
                "Grade 2",
                "Grade 3",
                "Grade 4",
                "Grade 5",
                "Grade 6",
                "Grade 7",
                "Grade 8",
                "Grade 9",
                "Grade 10",
                "Grade 11",
                "Grade 12"
            ]
        },
        {
            label: "Overdue Only",
            options: [
                "Yes",
                "No"
            ]
        }
    ],
    columns: [
        {
            key: "admission",
            label: "Admission No"
        },
        {
            key: "student",
            label: "Student"
        },
        {
            key: "class",
            label: "Class"
        },
        {
            key: "due",
            label: "Amount Due"
        },
        {
            key: "dueDate",
            label: "Due Date"
        },
        {
            key: "status",
            label: "Status",
            badge: {
                Overdue: "red",
                Pending: "amber",
                Partial: "blue"
            }
        }
    ],
    rows: [
        {
            id: 1,
            admission: "ADM-2026-004",
            student: "Ananya Iyer",
            class: "Grade 5-C",
            due: "₹8,500",
            dueDate: "2026-10-15",
            status: "Overdue"
        },
        {
            id: 2,
            admission: "ADM-2026-007",
            student: "Advait Rao",
            class: "Grade 9-B",
            due: "₹12,000",
            dueDate: "2026-11-30",
            status: "Overdue"
        },
        {
            id: 3,
            admission: "ADM-2026-009",
            student: "Myra Joshi",
            class: "Grade 3-A",
            due: "₹4,200",
            dueDate: "2026-12-20",
            status: "Pending"
        },
        {
            id: 4,
            admission: "ADM-2026-012",
            student: "Reyansh Gupta",
            class: "Grade 7-A",
            due: "₹6,800",
            dueDate: "2026-12-25",
            status: "Partial"
        }
    ]
};

export default function OutstandingFees() {
    return <ModuleView path="/fees/outstanding" config={config} />;
}

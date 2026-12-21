import { Banknote, Receipt, TrendingUp } from 'lucide-react';
import ModuleView from '../../components/ModuleView';

const config = {
    type: "list",
    title: "Fee Payments",
    subtitle: "All recorded fee transactions",
    stats: [
        {
            label: "Total Payments",
            value: "3,842",
            icon: Receipt
        },
        {
            label: "This Month",
            value: "₹18.4L",
            icon: Banknote
        },
        {
            label: "Avg. Payment",
            value: "₹4,790",
            icon: TrendingUp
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
            label: "All Modes",
            options: [
                "Cash",
                "UPI",
                "Card",
                "Cheque",
                "Bank Transfer"
            ]
        }
    ],
    columns: [
        {
            key: "receipt",
            label: "Receipt No"
        },
        {
            key: "student",
            label: "Student"
        },
        {
            key: "feeHead",
            label: "Fee Head"
        },
        {
            key: "amount",
            label: "Amount"
        },
        {
            key: "mode",
            label: "Mode"
        },
        {
            key: "date",
            label: "Date"
        },
        {
            key: "status",
            label: "Status",
            badge: {
                Completed: "green",
                Pending: "amber",
                Refunded: "slate"
            }
        }
    ],
    rows: [
        {
            id: 1,
            receipt: "RCP-1042",
            student: "Aarav Sharma",
            feeHead: "Tuition – Term 3",
            amount: "₹6,000",
            mode: "UPI",
            date: "2026-12-18",
            status: "Completed"
        },
        {
            id: 2,
            receipt: "RCP-1041",
            student: "Diya Patel",
            feeHead: "Transport – Term 3",
            amount: "₹1,500",
            mode: "Cash",
            date: "2026-12-18",
            status: "Completed"
        },
        {
            id: 3,
            receipt: "RCP-1038",
            student: "Kabir Singh",
            feeHead: "Tuition – Term 3",
            amount: "₹7,500",
            mode: "Bank Transfer",
            date: "2026-12-16",
            status: "Pending"
        },
        {
            id: 4,
            receipt: "RCP-1030",
            student: "Meera Nair",
            feeHead: "Lab Fee",
            amount: "₹2,000",
            mode: "Card",
            date: "2026-12-12",
            status: "Refunded"
        }
    ]
};

export default function FeePayments() {
    return <ModuleView path="/fees/payments" config={config} />;
}

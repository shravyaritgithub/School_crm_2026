import { Banknote, Receipt, TrendingUp } from 'lucide-react';
import ModuleView from '../../components/ModuleView';

const config = {
    type: "list",
    title: "Fee Collection",
    subtitle: "Collect fee payments from students",
    actionLabel: "Collect Fee",
    stats: [
        {
            label: "Collected This Month",
            value: "₹18.4L",
            icon: Banknote
        },
        {
            label: "Transactions Today",
            value: "46",
            icon: Receipt
        },
        {
            label: "Collection Target",
            value: "72%",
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
            label: "All Payment Modes",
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
            key: "class",
            label: "Class"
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
        }
    ],
    rows: [
        {
            id: 1,
            receipt: "RCP-1042",
            student: "Aarav Sharma",
            class: "Grade 8-A",
            feeHead: "Tuition – Term 3",
            amount: "₹6,000",
            mode: "UPI",
            date: "2026-12-18"
        },
        {
            id: 2,
            receipt: "RCP-1041",
            student: "Diya Patel",
            class: "Grade 8-A",
            feeHead: "Transport – Term 3",
            amount: "₹1,500",
            mode: "Cash",
            date: "2026-12-18"
        },
        {
            id: 3,
            receipt: "RCP-1040",
            student: "Rohan Verma",
            class: "Grade 10-A",
            feeHead: "Tuition – Term 3",
            amount: "₹7,000",
            mode: "Card",
            date: "2026-12-17"
        },
        {
            id: 4,
            receipt: "RCP-1039",
            student: "Ananya Iyer",
            class: "Grade 5-C",
            feeHead: "Activity – Term 3",
            amount: "₹1,000",
            mode: "Cheque",
            date: "2026-12-17"
        }
    ]
};

export default function FeeCollection() {
    return <ModuleView path="/fees/collection" config={config} />;
}

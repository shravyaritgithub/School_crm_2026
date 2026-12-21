import { FileText, Receipt } from 'lucide-react';
import ModuleView from '../../components/ModuleView';

const config = {
    type: "list",
    title: "Fee Receipts",
    subtitle: "Generated fee payment receipts",
    stats: [
        {
            label: "Receipts Generated",
            value: "3,842",
            icon: Receipt
        },
        {
            label: "This Month",
            value: "46",
            icon: FileText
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
                Generated: "green",
                Printed: "blue",
                Cancelled: "red"
            }
        }
    ],
    rows: [
        {
            id: 1,
            receipt: "RCP-1042",
            student: "Aarav Sharma",
            amount: "₹6,000",
            mode: "UPI",
            date: "2026-12-18",
            status: "Generated"
        },
        {
            id: 2,
            receipt: "RCP-1041",
            student: "Diya Patel",
            amount: "₹1,500",
            mode: "Cash",
            date: "2026-12-18",
            status: "Printed"
        },
        {
            id: 3,
            receipt: "RCP-1040",
            student: "Rohan Verma",
            amount: "₹7,000",
            mode: "Card",
            date: "2026-12-17",
            status: "Generated"
        }
    ]
};

export default function FeeReceipts() {
    return <ModuleView path="/fees/receipts" config={config} />;
}

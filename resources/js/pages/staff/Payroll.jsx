import { Banknote, Receipt, Users } from 'lucide-react';
import ModuleView from '../../components/ModuleView';

const config = {
    type: "list",
    title: "Payroll",
    subtitle: "Staff salary records and payouts",
    actionLabel: "Run Payroll",
    stats: [
        {
            label: "Monthly Payroll",
            value: "₹8.6L",
            icon: Banknote
        },
        {
            label: "Staff Paid",
            value: "42",
            icon: Users
        },
        {
            label: "Pending Payouts",
            value: "₹0",
            icon: Receipt
        }
    ],
    filters: [
        {
            label: "All Months",
            options: [
                "December 2026",
                "November 2026",
                "October 2026"
            ]
        },
        {
            label: "All Departments",
            options: [
                "Administration",
                "Accounts",
                "Transport",
                "Library",
                "Security",
                "Maintenance",
                "IT"
            ]
        }
    ],
    columns: [
        {
            key: "name",
            label: "Staff Member"
        },
        {
            key: "dept",
            label: "Department"
        },
        {
            key: "month",
            label: "Month"
        },
        {
            key: "gross",
            label: "Gross Salary"
        },
        {
            key: "deductions",
            label: "Deductions"
        },
        {
            key: "net",
            label: "Net Pay"
        },
        {
            key: "status",
            label: "Status",
            badge: {
                Paid: "green",
                Pending: "amber"
            }
        }
    ],
    rows: [
        {
            id: 1,
            name: "Mr. Suresh Kulkarni",
            dept: "Administration",
            month: "Dec 2026",
            gross: "₹65,000",
            deductions: "₹8,125",
            net: "₹56,875",
            status: "Paid"
        },
        {
            id: 2,
            name: "Mrs. Lata Sharma",
            dept: "Accounts",
            month: "Dec 2026",
            gross: "₹42,000",
            deductions: "₹5,250",
            net: "₹36,750",
            status: "Pending"
        },
        {
            id: 3,
            name: "Mr. Imran Sheikh",
            dept: "Transport",
            month: "Dec 2026",
            gross: "₹38,000",
            deductions: "₹4,750",
            net: "₹33,250",
            status: "Pending"
        }
    ]
};

export default function Payroll() {
    return <ModuleView path="/staff/payroll" config={config} />;
}

import { AlertCircle, Banknote, TrendingUp } from 'lucide-react';
import ModuleView from '../../components/ModuleView';

const config = {
    type: "list",
    title: "Financial Reports",
    subtitle: "Fee income, expenses and outstanding dues",
    stats: [
        {
            label: "Collected (YTD)",
            value: "₹1.42Cr",
            icon: Banknote
        },
        {
            label: "Outstanding",
            value: "₹24.6L",
            icon: AlertCircle
        },
        {
            label: "Collection Rate",
            value: "85%",
            icon: TrendingUp
        }
    ],
    filters: [
        {
            label: "All Sessions",
            options: [
                "2024-25",
                "2025-26",
                "2026-27"
            ]
        }
    ],
    columns: [
        {
            key: "month",
            label: "Month"
        },
        {
            key: "collected",
            label: "Fees Collected"
        },
        {
            key: "expenses",
            label: "Expenses"
        },
        {
            key: "net",
            label: "Net"
        }
    ],
    rows: [
        {
            id: 1,
            month: "August 2026",
            collected: "₹22.4L",
            expenses: "₹14.1L",
            net: "₹8.3L"
        },
        {
            id: 2,
            month: "September 2026",
            collected: "₹24.8L",
            expenses: "₹15.6L",
            net: "₹9.2L"
        },
        {
            id: 3,
            month: "October 2026",
            collected: "₹21.9L",
            expenses: "₹13.8L",
            net: "₹8.1L"
        },
        {
            id: 4,
            month: "November 2026",
            collected: "₹19.6L",
            expenses: "₹14.9L",
            net: "₹4.7L"
        },
        {
            id: 5,
            month: "December 2026",
            collected: "₹18.4L",
            expenses: "₹12.2L",
            net: "₹6.2L"
        }
    ]
};

export default function FinancialReports() {
    return <ModuleView path="/reports/financial" config={config} />;
}

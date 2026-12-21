import { BookOpen, Layers, Wallet } from 'lucide-react';
import ModuleView from '../../components/ModuleView';

const config = {
    type: "list",
    title: "Fee Structure",
    subtitle: "Class-wise fee setup per term",
    actionLabel: "Add Fee Structure",
    stats: [
        {
            label: "Fee Heads",
            value: "12",
            icon: Layers
        },
        {
            label: "Classes Covered",
            value: "15",
            icon: BookOpen
        },
        {
            label: "Avg. Annual Fee",
            value: "₹42,500",
            icon: Wallet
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
            label: "All Terms",
            options: [
                "Term 1 (Apr–Jun)",
                "Term 2 (Jul–Sep)",
                "Term 3 (Oct–Dec)",
                "Term 4 (Jan–Mar)",
                "Annual"
            ]
        }
    ],
    columns: [
        {
            key: "class",
            label: "Class"
        },
        {
            key: "term",
            label: "Term"
        },
        {
            key: "tuition",
            label: "Tuition"
        },
        {
            key: "transport",
            label: "Transport"
        },
        {
            key: "activity",
            label: "Activity"
        },
        {
            key: "total",
            label: "Total"
        }
    ],
    rows: [
        {
            id: 1,
            class: "Grade 1",
            term: "Term 1",
            tuition: "₹8,000",
            transport: "₹2,500",
            activity: "₹1,500",
            total: "₹12,000"
        },
        {
            id: 2,
            class: "Grade 5",
            term: "Term 1",
            tuition: "₹10,000",
            transport: "₹2,500",
            activity: "₹2,000",
            total: "₹14,500"
        },
        {
            id: 3,
            class: "Grade 8",
            term: "Term 1",
            tuition: "₹12,000",
            transport: "₹3,000",
            activity: "₹2,500",
            total: "₹17,500"
        },
        {
            id: 4,
            class: "Grade 10",
            term: "Term 1",
            tuition: "₹14,000",
            transport: "₹3,000",
            activity: "₹3,000",
            total: "₹20,000"
        }
    ]
};

export default function FeeStructure() {
    return <ModuleView path="/fees/structure" config={config} />;
}

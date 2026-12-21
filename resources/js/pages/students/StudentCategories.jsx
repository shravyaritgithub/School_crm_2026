import { Tag, Users, Wallet } from 'lucide-react';
import ModuleView from '../../components/ModuleView';

const config = {
    type: "list",
    title: "Student Categories",
    subtitle: "Groups used for fee concessions and reporting",
    actionLabel: "Add Category",
    stats: [
        {
            label: "Total Categories",
            value: "8",
            icon: Tag
        },
        {
            label: "Students Categorized",
            value: "1,102",
            icon: Users
        },
        {
            label: "Concession Applied",
            value: "₹1.8L",
            icon: Wallet
        }
    ],
    columns: [
        {
            key: "name",
            label: "Category"
        },
        {
            key: "description",
            label: "Description"
        },
        {
            key: "students",
            label: "Students"
        },
        {
            key: "concession",
            label: "Fee Concession"
        }
    ],
    rows: [
        {
            id: 1,
            name: "General",
            description: "Regular fee-paying students",
            students: 890,
            concession: "None"
        },
        {
            id: 2,
            name: "Sibling Discount",
            description: "Second child onwards in a family",
            students: 148,
            concession: "10%"
        },
        {
            id: 3,
            name: "Staff Ward",
            description: "Children of school staff",
            students: 36,
            concession: "25%"
        },
        {
            id: 4,
            name: "Scholarship",
            description: "Merit and need-based scholarships",
            students: 28,
            concession: "50–100%"
        }
    ]
};

export default function StudentCategories() {
    return <ModuleView path="/students/categories" config={config} />;
}

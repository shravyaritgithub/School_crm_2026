import { HeartHandshake, TrendingUp, Users } from 'lucide-react';
import ModuleView from '../../components/ModuleView';

const config = {
    type: "list",
    title: "Parent Directory",
    subtitle: "Parent and guardian records",
    actionLabel: "Add Parent",
    stats: [
        {
            label: "Total Parents",
            value: "1,102",
            icon: HeartHandshake
        },
        {
            label: "With Multiple Children",
            value: "186",
            icon: Users
        },
        {
            label: "Active Contacts",
            value: "94%",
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
        }
    ],
    columns: [
        {
            key: "name",
            label: "Parent Name"
        },
        {
            key: "phone",
            label: "Phone"
        },
        {
            key: "email",
            label: "Email"
        },
        {
            key: "children",
            label: "Children"
        },
        {
            key: "occupation",
            label: "Occupation"
        }
    ],
    rows: [
        {
            id: 1,
            name: "Rajesh Sharma",
            phone: "98765 43210",
            email: "rajesh.sharma@email.com",
            children: "Aarav (Gr 8)",
            occupation: "Engineer"
        },
        {
            id: 2,
            name: "Sunita Patel",
            phone: "98765 43211",
            email: "sunita.patel@email.com",
            children: "Diya (Gr 7)",
            occupation: "Doctor"
        },
        {
            id: 3,
            name: "Vikram Verma",
            phone: "98765 43212",
            email: "vikram.verma@email.com",
            children: "Rohan (Gr 10)",
            occupation: "Business"
        },
        {
            id: 4,
            name: "Meena Iyer",
            phone: "98765 43213",
            email: "meena.iyer@email.com",
            children: "Ananya (Gr 5), Arjun (Gr 2)",
            occupation: "Teacher"
        }
    ]
};

export default function ParentDirectory() {
    return <ModuleView path="/parents" config={config} />;
}

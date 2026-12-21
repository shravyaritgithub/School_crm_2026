import { HeartHandshake, ShieldCheck } from 'lucide-react';
import ModuleView from '../../components/ModuleView';

const config = {
    type: "list",
    title: "Parent Details",
    subtitle: "Detailed parent profiles and linked children",
    stats: [
        {
            label: "Total Parents",
            value: "1,102",
            icon: HeartHandshake
        },
        {
            label: "Verified",
            value: "1,048",
            icon: ShieldCheck
        }
    ],
    columns: [
        {
            key: "name",
            label: "Parent"
        },
        {
            key: "relation",
            label: "Relation"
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
            key: "phone",
            label: "Phone"
        }
    ],
    rows: [
        {
            id: 1,
            name: "Rajesh Sharma",
            relation: "Father",
            student: "Aarav Sharma",
            class: "Grade 8-A",
            phone: "98765 43210"
        },
        {
            id: 2,
            name: "Kavita Sharma",
            relation: "Mother",
            student: "Aarav Sharma",
            class: "Grade 8-A",
            phone: "98765 43216"
        },
        {
            id: 3,
            name: "Sunita Patel",
            relation: "Mother",
            student: "Diya Patel",
            class: "Grade 8-A",
            phone: "98765 43211"
        },
        {
            id: 4,
            name: "Meena Iyer",
            relation: "Mother",
            student: "Ananya Iyer",
            class: "Grade 5-C",
            phone: "98765 43213"
        }
    ]
};

export default function ParentDetails() {
    return <ModuleView path="/parents/details" config={config} />;
}

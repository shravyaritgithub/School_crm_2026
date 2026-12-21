import { Layers, Users } from 'lucide-react';
import ModuleView from '../../components/ModuleView';

const config = {
    type: "list",
    title: "Sections",
    subtitle: "Sections within each class",
    actionLabel: "Add Section",
    stats: [
        {
            label: "Total Sections",
            value: "52",
            icon: Layers
        },
        {
            label: "Avg. Students / Section",
            value: "24",
            icon: Users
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
            label: "Section"
        },
        {
            key: "class",
            label: "Class"
        },
        {
            key: "teacher",
            label: "Section Teacher"
        },
        {
            key: "students",
            label: "Students"
        },
        {
            key: "capacity",
            label: "Capacity"
        }
    ],
    rows: [
        {
            id: 1,
            name: "A",
            class: "Grade 8",
            teacher: "Mrs. Anita Desai",
            students: 30,
            capacity: 35
        },
        {
            id: 2,
            name: "B",
            class: "Grade 8",
            teacher: "Mr. Vikram Joshi",
            students: 28,
            capacity: 35
        },
        {
            id: 3,
            name: "C",
            class: "Grade 8",
            teacher: "Ms. Priya Nair",
            students: 31,
            capacity: 35
        },
        {
            id: 4,
            name: "D",
            class: "Grade 8",
            teacher: "Mr. Arvind Menon",
            students: 27,
            capacity: 35
        },
        {
            id: 5,
            name: "A",
            class: "Grade 9",
            teacher: "Mrs. Sunita Rao",
            students: 29,
            capacity: 35
        },
        {
            id: 6,
            name: "B",
            class: "Grade 9",
            teacher: "Mr. Rahul Bose",
            students: 30,
            capacity: 35
        }
    ]
};

export default function Sections() {
    return <ModuleView path="/academics/sections" config={config} />;
}

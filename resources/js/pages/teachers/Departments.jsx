import { AlertCircle, Building2, Users } from 'lucide-react';
import ModuleView from '../../components/ModuleView';

const config = {
    type: "list",
    title: "Departments",
    subtitle: "Academic departments and head assignments",
    actionLabel: "Add Department",
    stats: [
        {
            label: "Total Departments",
            value: "8",
            icon: Building2
        },
        {
            label: "Total Staff",
            value: "86",
            icon: Users
        },
        {
            label: "Vacant Heads",
            value: "2",
            icon: AlertCircle
        }
    ],
    columns: [
        {
            key: "name",
            label: "Department"
        },
        {
            key: "head",
            label: "Department Head"
        },
        {
            key: "teachers",
            label: "Teachers"
        },
        {
            key: "subjects",
            label: "Subjects"
        }
    ],
    rows: [
        {
            id: 1,
            name: "Mathematics",
            head: "—",
            teachers: 14,
            subjects: 3
        },
        {
            id: 2,
            name: "Science",
            head: "Mr. Vikram Joshi",
            teachers: 12,
            subjects: 4
        },
        {
            id: 3,
            name: "English",
            head: "Ms. Priya Nair",
            teachers: 10,
            subjects: 2
        },
        {
            id: 4,
            name: "Social Studies",
            head: "—",
            teachers: 9,
            subjects: 2
        },
        {
            id: 5,
            name: "Computer Science",
            head: "Mrs. Sunita Rao",
            teachers: 11,
            subjects: 3
        },
        {
            id: 6,
            name: "Physical Education",
            head: "Mr. Rahul Bose",
            teachers: 8,
            subjects: 2
        },
        {
            id: 7,
            name: "Arts",
            head: "—",
            teachers: 6,
            subjects: 1
        },
        {
            id: 8,
            name: "Administration",
            head: "Mr. Nikhil Jain",
            teachers: 6,
            subjects: 1
        }
    ]
};

export default function Departments() {
    return <ModuleView path="/teachers/departments" config={config} />;
}

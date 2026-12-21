import { Building2, Users } from 'lucide-react';
import ModuleView from '../../components/ModuleView';

const config = {
    type: "list",
    title: "Staff Departments",
    subtitle: "Non-teaching departments",
    actionLabel: "Add Department",
    stats: [
        {
            label: "Total Departments",
            value: "7",
            icon: Building2
        },
        {
            label: "Total Staff",
            value: "42",
            icon: Users
        }
    ],
    columns: [
        {
            key: "name",
            label: "Department"
        },
        {
            key: "head",
            label: "Head"
        },
        {
            key: "staff",
            label: "Staff Count"
        }
    ],
    rows: [
        {
            id: 1,
            name: "Administration",
            head: "Mr. Suresh Kulkarni",
            staff: 8
        },
        {
            id: 2,
            name: "Accounts",
            head: "Mrs. Lata Sharma",
            staff: 4
        },
        {
            id: 3,
            name: "Transport",
            head: "Mr. Imran Sheikh",
            staff: 6
        },
        {
            id: 4,
            name: "Library",
            head: "Ms. Neha Gupta",
            staff: 3
        },
        {
            id: 5,
            name: "Security",
            head: "Mr. Prakash Jadhav",
            staff: 12
        },
        {
            id: 6,
            name: "Maintenance",
            head: "Mr. Ravi Patil",
            staff: 7
        },
        {
            id: 7,
            name: "IT",
            head: "Mr. Sameer Khan",
            staff: 2
        }
    ]
};

export default function StaffDepartments() {
    return <ModuleView path="/staff/departments" config={config} />;
}

import { KeyRound, ShieldCheck } from 'lucide-react';
import ModuleView from '../../components/ModuleView';

const config = {
    type: "list",
    title: "Roles & Permissions",
    subtitle: "Role-based access control configuration",
    actionLabel: "Add Role",
    stats: [
        {
            label: "Roles",
            value: "8",
            icon: ShieldCheck
        },
        {
            label: "Permissions",
            value: "64",
            icon: KeyRound
        }
    ],
    columns: [
        {
            key: "name",
            label: "Role"
        },
        {
            key: "users",
            label: "Users"
        },
        {
            key: "permissions",
            label: "Permissions"
        },
        {
            key: "status",
            label: "Status",
            badge: {
                Active: "green",
                System: "blue"
            }
        }
    ],
    rows: [
        {
            id: 1,
            name: "School Admin",
            users: 1,
            permissions: "All modules",
            status: "System"
        },
        {
            id: 2,
            name: "Principal",
            users: 1,
            permissions: "Academics, Exams, Reports, Attendance",
            status: "Active"
        },
        {
            id: 3,
            name: "Teacher",
            users: 6,
            permissions: "Attendance, Marks Entry, Student View",
            status: "Active"
        },
        {
            id: 4,
            name: "Accountant",
            users: 2,
            permissions: "Fees, Financial Reports",
            status: "Active"
        },
        {
            id: 5,
            name: "Receptionist",
            users: 2,
            permissions: "Admissions, Students, Parents",
            status: "Active"
        },
        {
            id: 6,
            name: "Librarian",
            users: 1,
            permissions: "Library",
            status: "Active"
        },
        {
            id: 7,
            name: "Transport Manager",
            users: 1,
            permissions: "Transport",
            status: "Active"
        },
        {
            id: 8,
            name: "Parent",
            users: "Portal",
            permissions: "View own children, Fees, Attendance",
            status: "System"
        }
    ]
};

export default function RolesPermissions() {
    return <ModuleView path="/settings/roles" config={config} />;
}

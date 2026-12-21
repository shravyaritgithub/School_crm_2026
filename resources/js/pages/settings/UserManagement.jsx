import { KeyRound, ShieldCheck, Users } from 'lucide-react';
import ModuleView from '../../components/ModuleView';

const config = {
    type: "list",
    title: "User Management",
    subtitle: "System users and their roles",
    actionLabel: "Add User",
    stats: [
        {
            label: "Total Users",
            value: "14",
            icon: Users
        },
        {
            label: "Active",
            value: "13",
            icon: ShieldCheck
        },
        {
            label: "Roles",
            value: "8",
            icon: KeyRound
        }
    ],
    filters: [
        {
            label: "All Roles",
            options: [
                "School Admin",
                "Principal",
                "Teacher",
                "Accountant",
                "Receptionist",
                "Librarian",
                "Transport Manager",
                "Parent"
            ]
        },
        {
            label: "Status",
            options: [
                "Active",
                "Inactive"
            ]
        }
    ],
    columns: [
        {
            key: "name",
            label: "Name"
        },
        {
            key: "username",
            label: "Username"
        },
        {
            key: "role",
            label: "Role"
        },
        {
            key: "lastLogin",
            label: "Last Login"
        },
        {
            key: "status",
            label: "Status",
            badge: {
                Active: "green",
                Inactive: "slate"
            }
        }
    ],
    rows: [
        {
            id: 1,
            name: "School Admin",
            username: "admin",
            role: "School Admin",
            lastLogin: "2026-12-18 09:12",
            status: "Active"
        },
        {
            id: 2,
            name: "Dr. Meena Kulkarni",
            username: "principal",
            role: "Principal",
            lastLogin: "2026-12-17 16:40",
            status: "Active"
        },
        {
            id: 3,
            name: "Mrs. Lata Sharma",
            username: "accounts",
            role: "Accountant",
            lastLogin: "2026-12-18 08:55",
            status: "Active"
        },
        {
            id: 4,
            name: "Ms. Neha Gupta",
            username: "library",
            role: "Librarian",
            lastLogin: "2026-12-16 11:20",
            status: "Active"
        }
    ]
};

export default function UserManagement() {
    return <ModuleView path="/settings/users" config={config} />;
}

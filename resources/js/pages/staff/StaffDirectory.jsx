import { CalendarOff, UserCog, Users } from 'lucide-react';
import ModuleView from '../../components/ModuleView';

const config = {
    type: "list",
    title: "Staff Directory",
    subtitle: "Non-teaching staff records",
    actionLabel: "Add Staff",
    stats: [
        {
            label: "Total Staff",
            value: "42",
            icon: UserCog
        },
        {
            label: "Active",
            value: "40",
            icon: Users
        },
        {
            label: "On Leave",
            value: "2",
            icon: CalendarOff
        }
    ],
    filters: [
        {
            label: "All Departments",
            options: [
                "Administration",
                "Accounts",
                "Transport",
                "Library",
                "Security",
                "Maintenance",
                "IT"
            ]
        }
    ],
    columns: [
        {
            key: "id",
            label: "Staff ID"
        },
        {
            key: "name",
            label: "Name"
        },
        {
            key: "dept",
            label: "Department"
        },
        {
            key: "designation",
            label: "Designation"
        },
        {
            key: "phone",
            label: "Phone"
        },
        {
            key: "joined",
            label: "Joined"
        },
        {
            key: "status",
            label: "Status",
            badge: {
                Active: "green",
                "On Leave": "amber",
                Resigned: "slate"
            }
        }
    ],
    rows: [
        {
            id: "STF-001",
            name: "Mr. Suresh Kulkarni",
            dept: "Administration",
            designation: "Office Manager",
            phone: "98220 44401",
            joined: "2017-03-01",
            status: "Active"
        },
        {
            id: "STF-002",
            name: "Mrs. Lata Sharma",
            dept: "Accounts",
            designation: "Accountant",
            phone: "98220 44402",
            joined: "2019-08-15",
            status: "Active"
        },
        {
            id: "STF-003",
            name: "Mr. Imran Sheikh",
            dept: "Transport",
            designation: "Transport Manager",
            phone: "98220 44403",
            joined: "2020-01-10",
            status: "On Leave"
        },
        {
            id: "STF-004",
            name: "Ms. Neha Gupta",
            dept: "Library",
            designation: "Librarian",
            phone: "98220 44404",
            joined: "2021-06-20",
            status: "Active"
        },
        {
            id: "STF-005",
            name: "Mr. Prakash Jadhav",
            dept: "Security",
            designation: "Security Head",
            phone: "98220 44405",
            joined: "2018-11-05",
            status: "Active"
        }
    ]
};

export default function StaffDirectory() {
    return <ModuleView path="/staff" config={config} />;
}

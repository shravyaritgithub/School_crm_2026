import { CalendarOff, GraduationCap, UserPlus, Users } from 'lucide-react';
import ModuleView from '../../components/ModuleView';

const config = {
    type: "list",
    title: "All Teachers",
    subtitle: "Teaching staff records and assignments",
    actionLabel: "Add Teacher",
    stats: [
        {
            label: "Total Teachers",
            value: "86",
            icon: GraduationCap
        },
        {
            label: "Active",
            value: "82",
            icon: Users
        },
        {
            label: "On Leave Today",
            value: "4",
            icon: CalendarOff
        },
        {
            label: "New Hires",
            value: "5",
            icon: UserPlus
        }
    ],
    filters: [
        {
            label: "All Departments",
            options: [
                "Mathematics",
                "Science",
                "English",
                "Social Studies",
                "Computer Science",
                "Physical Education",
                "Arts",
                "Administration"
            ]
        },
        {
            label: "All Status",
            options: [
                "Active",
                "On Leave",
                "Resigned"
            ]
        }
    ],
    columns: [
        {
            key: "id",
            label: "Teacher ID"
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
            key: "subject",
            label: "Subject"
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
            id: "TCH-001",
            name: "Mrs. Anita Desai",
            dept: "Mathematics",
            subject: "Maths",
            phone: "98220 11111",
            joined: "2019-04-01",
            status: "Active"
        },
        {
            id: "TCH-002",
            name: "Mr. Vikram Joshi",
            dept: "Science",
            subject: "Physics",
            phone: "98220 11112",
            joined: "2021-07-15",
            status: "Active"
        },
        {
            id: "TCH-003",
            name: "Ms. Priya Nair",
            dept: "English",
            subject: "English",
            phone: "98220 11113",
            joined: "2020-06-10",
            status: "On Leave"
        },
        {
            id: "TCH-004",
            name: "Mr. Arvind Menon",
            dept: "Computer Science",
            subject: "CS",
            phone: "98220 11114",
            joined: "2023-01-08",
            status: "Active"
        },
        {
            id: "TCH-005",
            name: "Mrs. Sunita Rao",
            dept: "Social Studies",
            subject: "History",
            phone: "98220 11115",
            joined: "2018-05-20",
            status: "Active"
        }
    ]
};

export default function AllTeachers() {
    return <ModuleView path="/teachers" config={config} />;
}

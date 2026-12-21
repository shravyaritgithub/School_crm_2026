import { GraduationCap, UserPlus, Users } from 'lucide-react';
import ModuleView from '../../components/ModuleView';

const config = {
    type: "list",
    title: "All Students",
    subtitle: "Manage student records, admissions and profiles",
    actionLabel: "Add Student",
    statsIcon: Users,
    stats: [
        {
            label: "Total Students",
            value: "1,248",
            icon: Users
        },
        {
            label: "Active Students",
            value: "1,196",
            icon: GraduationCap
        },
        {
            label: "New This Month",
            value: "42",
            icon: UserPlus
        },
        {
            label: "Female Students",
            value: "612",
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
        },
        {
            label: "All Sections",
            options: [
                "A",
                "B",
                "C",
                "D"
            ]
        },
        {
            label: "All Status",
            options: [
                "Active",
                "Inactive",
                "Alumni",
                "Suspended"
            ]
        }
    ],
    columns: [
        {
            key: "admission",
            label: "Admission No"
        },
        {
            key: "name",
            label: "Student Name"
        },
        {
            key: "class",
            label: "Class"
        },
        {
            key: "section",
            label: "Section"
        },
        {
            key: "gender",
            label: "Gender"
        },
        {
            key: "phone",
            label: "Phone"
        },
        {
            key: "status",
            label: "Status",
            badge: {
                Active: "green",
                Inactive: "slate",
                Alumni: "blue",
                Suspended: "red"
            }
        }
    ],
    rows: [
        {
            id: 1,
            admission: "ADM-2026-001",
            name: "Aarav Sharma",
            class: "Grade 8",
            section: "A",
            gender: "Male",
            phone: "98765 43210",
            status: "Active"
        },
        {
            id: 2,
            admission: "ADM-2026-002",
            name: "Diya Patel",
            class: "Grade 7",
            section: "B",
            gender: "Female",
            phone: "98765 43211",
            status: "Active"
        },
        {
            id: 3,
            admission: "ADM-2026-003",
            name: "Rohan Verma",
            class: "Grade 10",
            section: "A",
            gender: "Male",
            phone: "98765 43212",
            status: "Active"
        },
        {
            id: 4,
            admission: "ADM-2026-004",
            name: "Ananya Iyer",
            class: "Grade 5",
            section: "C",
            gender: "Female",
            phone: "98765 43213",
            status: "Suspended"
        },
        {
            id: 5,
            admission: "ADM-2025-118",
            name: "Kabir Singh",
            class: "Grade 12",
            section: "B",
            gender: "Male",
            phone: "98765 43214",
            status: "Active"
        },
        {
            id: 6,
            admission: "ADM-2024-096",
            name: "Meera Nair",
            class: "Grade 9",
            section: "A",
            gender: "Female",
            phone: "98765 43215",
            status: "Alumni"
        }
    ]
};

export default function AllStudents() {
    return <ModuleView path="/students" config={config} />;
}

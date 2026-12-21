import { Award, Clock, FileText, Users } from 'lucide-react';
import ModuleView from '../../components/ModuleView';

const config = {
    type: "list",
    title: "Admissions",
    subtitle: "Incoming admission applications and enquiries",
    actionLabel: "New Admission",
    stats: [
        {
            label: "Pending Applications",
            value: "18",
            icon: FileText
        },
        {
            label: "Approved This Month",
            value: "24",
            icon: Award
        },
        {
            label: "Waitlisted",
            value: "6",
            icon: Clock
        },
        {
            label: "Total Enquiries",
            value: "310",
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
            label: "All Status",
            options: [
                "Pending",
                "Approved",
                "Rejected",
                "Waitlisted"
            ]
        }
    ],
    columns: [
        {
            key: "name",
            label: "Applicant"
        },
        {
            key: "class",
            label: "Class Applied"
        },
        {
            key: "parent",
            label: "Parent Name"
        },
        {
            key: "phone",
            label: "Phone"
        },
        {
            key: "date",
            label: "Applied On"
        },
        {
            key: "status",
            label: "Status",
            badge: {
                Pending: "amber",
                Approved: "green",
                Rejected: "red",
                Waitlisted: "blue"
            }
        }
    ],
    rows: [
        {
            id: 1,
            name: "Vivaan Kapoor",
            class: "Grade 1",
            parent: "Rajesh Kapoor",
            phone: "98111 22334",
            date: "2026-12-10",
            status: "Pending"
        },
        {
            id: 2,
            name: "Saanvi Reddy",
            class: "Grade 3",
            parent: "Kiran Reddy",
            phone: "98111 22335",
            date: "2026-12-08",
            status: "Approved"
        },
        {
            id: 3,
            name: "Arjun Malhotra",
            class: "Grade 6",
            parent: "Sunita Malhotra",
            phone: "98111 22336",
            date: "2026-12-05",
            status: "Waitlisted"
        },
        {
            id: 4,
            name: "Ira Choudhury",
            class: "Grade 2",
            parent: "Debasish Choudhury",
            phone: "98111 22337",
            date: "2026-12-01",
            status: "Rejected"
        }
    ]
};

export default function Admissions() {
    return <ModuleView path="/students/admissions" config={config} />;
}

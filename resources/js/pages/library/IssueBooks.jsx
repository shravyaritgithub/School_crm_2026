import { AlertCircle, Clock, PackageOpen } from 'lucide-react';
import ModuleView from '../../components/ModuleView';

const config = {
    type: "list",
    title: "Issue Books",
    subtitle: "Books currently issued to students",
    actionLabel: "Issue Book",
    stats: [
        {
            label: "Books Issued",
            value: "612",
            icon: PackageOpen
        },
        {
            label: "Due This Week",
            value: "84",
            icon: Clock
        },
        {
            label: "Overdue",
            value: "23",
            icon: AlertCircle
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
            key: "book",
            label: "Book"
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
            key: "issued",
            label: "Issued On"
        },
        {
            key: "due",
            label: "Due Date"
        },
        {
            key: "status",
            label: "Status",
            badge: {
                Issued: "blue",
                Overdue: "red",
                Returned: "green"
            }
        }
    ],
    rows: [
        {
            id: 1,
            book: "Wings of Fire",
            student: "Aarav Sharma",
            class: "Grade 8-A",
            issued: "2026-12-10",
            due: "2026-12-24",
            status: "Issued"
        },
        {
            id: 2,
            book: "Algebra Made Easy",
            student: "Diya Patel",
            class: "Grade 8-A",
            issued: "2026-12-05",
            due: "2026-12-19",
            status: "Overdue"
        },
        {
            id: 3,
            book: "The Science of Life",
            student: "Rohan Verma",
            class: "Grade 10-A",
            issued: "2026-12-15",
            due: "2026-12-29",
            status: "Issued"
        }
    ]
};

export default function IssueBooks() {
    return <ModuleView path="/library/issue" config={config} />;
}

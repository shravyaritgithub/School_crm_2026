import { Clock, FileText } from 'lucide-react';
import ModuleView from '../../components/ModuleView';

const config = {
    type: "list",
    title: "Report Cards",
    subtitle: "Generate and print student report cards",
    actionLabel: "Generate Report Cards",
    stats: [
        {
            label: "Generated",
            value: "1,248",
            icon: FileText
        },
        {
            label: "Pending",
            value: "0",
            icon: Clock
        }
    ],
    filters: [
        {
            label: "All Exams",
            options: [
                "Unit Test 2",
                "Half Yearly",
                "Annual Examination"
            ]
        },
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
            key: "student",
            label: "Student"
        },
        {
            key: "class",
            label: "Class"
        },
        {
            key: "exam",
            label: "Exam"
        },
        {
            key: "percentage",
            label: "Percentage"
        },
        {
            key: "grade",
            label: "Grade"
        },
        {
            key: "status",
            label: "Status",
            badge: {
                Generated: "green",
                Printed: "blue"
            }
        }
    ],
    rows: [
        {
            id: 1,
            student: "Diya Patel",
            class: "Grade 8-A",
            exam: "Half Yearly",
            percentage: "96.4%",
            grade: "A+",
            status: "Printed"
        },
        {
            id: 2,
            student: "Aarav Sharma",
            class: "Grade 8-A",
            exam: "Half Yearly",
            percentage: "94.1%",
            grade: "A",
            status: "Generated"
        },
        {
            id: 3,
            student: "Rohan Verma",
            class: "Grade 10-A",
            exam: "Half Yearly",
            percentage: "88.2%",
            grade: "B+",
            status: "Generated"
        }
    ]
};

export default function ReportCards() {
    return <ModuleView path="/examinations/report-cards" config={config} />;
}

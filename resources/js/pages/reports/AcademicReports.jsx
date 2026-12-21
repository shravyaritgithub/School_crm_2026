import { Award, TrendingUp } from 'lucide-react';
import ModuleView from '../../components/ModuleView';

const config = {
    type: "list",
    title: "Academic Reports",
    subtitle: "Exam performance and class-wise results",
    stats: [
        {
            label: "School Average",
            value: "78.4%",
            icon: TrendingUp
        },
        {
            label: "Pass Rate",
            value: "94.2%",
            icon: Award
        },
        {
            label: "Distinction",
            value: "18.6%",
            icon: Award
        }
    ],
    filters: [
        {
            label: "All Exams",
            options: [
                "Unit Test 1",
                "Half Yearly",
                "Unit Test 2"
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
            key: "class",
            label: "Class"
        },
        {
            key: "appeared",
            label: "Appeared"
        },
        {
            key: "passed",
            label: "Passed"
        },
        {
            key: "avg",
            label: "Class Average"
        },
        {
            key: "topper",
            label: "Topper"
        }
    ],
    rows: [
        {
            id: 1,
            class: "Grade 5-A",
            appeared: 96,
            passed: 96,
            avg: "84.2%",
            topper: "Aadhya Shah"
        },
        {
            id: 2,
            class: "Grade 8-A",
            appeared: 118,
            passed: 116,
            avg: "79.6%",
            topper: "Diya Patel"
        },
        {
            id: 3,
            class: "Grade 10-A",
            appeared: 94,
            passed: 90,
            avg: "74.8%",
            topper: "Arnav Khanna"
        },
        {
            id: 4,
            class: "Grade 12-A",
            appeared: 62,
            passed: 58,
            avg: "71.3%",
            topper: "Ishaan Bose"
        }
    ]
};

export default function AcademicReports() {
    return <ModuleView path="/reports/academic" config={config} />;
}

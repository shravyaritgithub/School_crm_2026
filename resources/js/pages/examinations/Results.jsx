import { Award, TrendingUp } from 'lucide-react';
import ModuleView from '../../components/ModuleView';

const config = {
    type: "list",
    title: "Results",
    subtitle: "Computed exam results and rankings",
    stats: [
        {
            label: "Pass Percentage",
            value: "94.2%",
            icon: TrendingUp
        },
        {
            label: "Topper",
            value: "Diya Patel (98%)",
            icon: Award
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
            key: "rank",
            label: "Rank"
        },
        {
            key: "roll",
            label: "Roll"
        },
        {
            key: "name",
            label: "Student"
        },
        {
            key: "total",
            label: "Total Marks"
        },
        {
            key: "percentage",
            label: "Percentage"
        },
        {
            key: "grade",
            label: "Grade",
            badge: {
                A: "green",
                "A+": "green",
                B: "blue",
                "B+": "blue",
                C: "amber"
            }
        }
    ],
    rows: [
        {
            id: 1,
            rank: 1,
            roll: 2,
            name: "Diya Patel",
            total: "245/250",
            percentage: "98%",
            grade: "A+"
        },
        {
            id: 2,
            rank: 2,
            roll: 1,
            name: "Aarav Sharma",
            total: "238/250",
            percentage: "95.2%",
            grade: "A"
        },
        {
            id: 3,
            rank: 3,
            roll: 4,
            name: "Ananya Iyer",
            total: "231/250",
            percentage: "92.4%",
            grade: "A"
        },
        {
            id: 4,
            rank: 4,
            roll: 3,
            name: "Rohan Verma",
            total: "224/250",
            percentage: "89.6%",
            grade: "B+"
        }
    ]
};

export default function Results() {
    return <ModuleView path="/examinations/results" config={config} />;
}

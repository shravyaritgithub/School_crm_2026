import { Layers, TrendingUp, Users } from 'lucide-react';
import ModuleView from '../../components/ModuleView';

const config = {
    type: "list",
    title: "Student Reports",
    subtitle: "Enrollment, demographics and academic reports",
    stats: [
        {
            label: "Total Students",
            value: "1,248",
            icon: Users
        },
        {
            label: "Growth YoY",
            value: "+6.2%",
            icon: TrendingUp
        },
        {
            label: "Avg. Class Size",
            value: "24",
            icon: Layers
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
            label: "All Sessions",
            options: [
                "2024-25",
                "2025-26",
                "2026-27"
            ]
        }
    ],
    columns: [
        {
            key: "class",
            label: "Class"
        },
        {
            key: "boys",
            label: "Boys"
        },
        {
            key: "girls",
            label: "Girls"
        },
        {
            key: "total",
            label: "Total"
        },
        {
            key: "growth",
            label: "YoY Growth"
        }
    ],
    rows: [
        {
            id: 1,
            class: "Nursery",
            boys: 62,
            girls: 58,
            total: 120,
            growth: "+4.8%"
        },
        {
            id: 2,
            class: "LKG",
            boys: 66,
            girls: 62,
            total: 128,
            growth: "+4.8%"
        },
        {
            id: 3,
            class: "UKG",
            boys: 70,
            girls: 60,
            total: 130,
            growth: "+4.8%"
        },
        {
            id: 4,
            class: "Grade 1",
            boys: 52,
            girls: 48,
            total: 100,
            growth: "+4.8%"
        },
        {
            id: 5,
            class: "Grade 2",
            boys: 55,
            girls: 50,
            total: 105,
            growth: "+4.8%"
        },
        {
            id: 6,
            class: "Grade 3",
            boys: 50,
            girls: 44,
            total: 94,
            growth: "+4.8%"
        },
        {
            id: 7,
            class: "Grade 4",
            boys: 54,
            girls: 46,
            total: 100,
            growth: "+4.8%"
        },
        {
            id: 8,
            class: "Grade 5",
            boys: 60,
            girls: 54,
            total: 114,
            growth: "+4.8%"
        }
    ]
};

export default function StudentReports() {
    return <ModuleView path="/reports/students" config={config} />;
}

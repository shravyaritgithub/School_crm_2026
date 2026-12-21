import { AlertCircle, Award, TrendingUp } from 'lucide-react';
import ModuleView from '../../components/ModuleView';

const config = {
    type: "list",
    title: "Attendance Reports",
    subtitle: "Monthly and class-wise attendance summaries",
    stats: [
        {
            label: "School Avg. Attendance",
            value: "91.4%",
            icon: TrendingUp
        },
        {
            label: "Lowest Class",
            value: "Grade 10-B (84%)",
            icon: AlertCircle
        },
        {
            label: "Highest Class",
            value: "Grade 5-A (97%)",
            icon: Award
        }
    ],
    filters: [
        {
            label: "All Months",
            options: [
                "January",
                "February",
                "March",
                "April",
                "May",
                "June",
                "July",
                "August",
                "September",
                "October",
                "November",
                "December"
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
            key: "section",
            label: "Section"
        },
        {
            key: "workingDays",
            label: "Working Days"
        },
        {
            key: "present",
            label: "Present"
        },
        {
            key: "absent",
            label: "Absent"
        },
        {
            key: "percentage",
            label: "Attendance %"
        }
    ],
    rows: [
        {
            id: 1,
            class: "Grade 8",
            section: "A",
            workingDays: 22,
            present: 652,
            absent: 28,
            percentage: "95.9%"
        },
        {
            id: 2,
            class: "Grade 8",
            section: "B",
            workingDays: 22,
            present: 618,
            absent: 42,
            percentage: "93.7%"
        },
        {
            id: 3,
            class: "Grade 10",
            section: "B",
            workingDays: 22,
            present: 540,
            absent: 104,
            percentage: "84.0%"
        },
        {
            id: 4,
            class: "Grade 5",
            section: "A",
            workingDays: 22,
            present: 700,
            absent: 20,
            percentage: "97.2%"
        }
    ]
};

export default function AttendanceReports() {
    return <ModuleView path="/attendance/reports" config={config} />;
}

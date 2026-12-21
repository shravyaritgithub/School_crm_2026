import { AlertCircle, Award, TrendingUp } from 'lucide-react';
import ModuleView from '../../components/ModuleView';

const config = {
    type: "list",
    title: "Attendance Reports",
    subtitle: "School-wide attendance analytics",
    stats: [
        {
            label: "Avg. Attendance",
            value: "91.4%",
            icon: TrendingUp
        },
        {
            label: "Best Month",
            value: "September (94.1%)",
            icon: Award
        },
        {
            label: "Lowest Month",
            value: "July (86.2%)",
            icon: AlertCircle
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
        }
    ],
    columns: [
        {
            key: "month",
            label: "Month"
        },
        {
            key: "avg",
            label: "Avg. Attendance"
        },
        {
            key: "present",
            label: "Present Days"
        },
        {
            key: "absent",
            label: "Absent Days"
        }
    ],
    rows: [
        {
            id: 1,
            month: "July 2026",
            avg: "86.2%",
            present: "19,420",
            absent: "3,110"
        },
        {
            id: 2,
            month: "August 2026",
            avg: "89.8%",
            present: "20,150",
            absent: "2,290"
        },
        {
            id: 3,
            month: "September 2026",
            avg: "94.1%",
            present: "21,080",
            absent: "1,320"
        },
        {
            id: 4,
            month: "October 2026",
            avg: "92.6%",
            present: "20,760",
            absent: "1,640"
        },
        {
            id: 5,
            month: "November 2026",
            avg: "91.0%",
            present: "20,430",
            absent: "1,970"
        }
    ]
};

export default function AttendanceReports() {
    return <ModuleView path="/reports/attendance" config={config} />;
}

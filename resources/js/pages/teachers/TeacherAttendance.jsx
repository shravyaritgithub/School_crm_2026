import { CalendarCheck, CalendarOff, Clock, FileText } from 'lucide-react';
import ModuleView from '../../components/ModuleView';

const config = {
    type: "list",
    title: "Teacher Attendance",
    subtitle: "Daily staff attendance register",
    stats: [
        {
            label: "Present Today",
            value: "78",
            icon: CalendarCheck
        },
        {
            label: "Absent",
            value: "4",
            icon: CalendarOff
        },
        {
            label: "Late",
            value: "6",
            icon: Clock
        },
        {
            label: "On Leave",
            value: "4",
            icon: FileText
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
                "Present",
                "Absent",
                "Late",
                "Leave"
            ]
        }
    ],
    columns: [
        {
            key: "name",
            label: "Teacher"
        },
        {
            key: "dept",
            label: "Department"
        },
        {
            key: "checkin",
            label: "Check-in"
        },
        {
            key: "status",
            label: "Status",
            badge: {
                Present: "green",
                Absent: "red",
                Late: "amber",
                Leave: "blue"
            }
        }
    ],
    rows: [
        {
            id: 1,
            name: "Mrs. Anita Desai",
            dept: "Mathematics",
            checkin: "08:02 AM",
            status: "Present"
        },
        {
            id: 2,
            name: "Mr. Vikram Joshi",
            dept: "Science",
            checkin: "08:15 AM",
            status: "Late"
        },
        {
            id: 3,
            name: "Ms. Priya Nair",
            dept: "English",
            checkin: "—",
            status: "Leave"
        },
        {
            id: 4,
            name: "Mr. Arvind Menon",
            dept: "Computer Science",
            checkin: "07:58 AM",
            status: "Present"
        },
        {
            id: 5,
            name: "Mrs. Sunita Rao",
            dept: "Social Studies",
            checkin: "—",
            status: "Absent"
        }
    ]
};

export default function TeacherAttendance() {
    return <ModuleView path="/teachers/attendance" config={config} />;
}

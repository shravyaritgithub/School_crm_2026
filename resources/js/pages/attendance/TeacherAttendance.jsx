import { CalendarCheck, CalendarOff, Clock } from 'lucide-react';
import ModuleView from '../../components/ModuleView';

const config = {
    type: "list",
    title: "Teacher Attendance",
    subtitle: "Daily staff attendance register",
    stats: [
        {
            label: "Present",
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
        }
    ],
    columns: [
        {
            key: "id",
            label: "Teacher ID"
        },
        {
            key: "name",
            label: "Name"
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
            id: "TCH-001",
            name: "Mrs. Anita Desai",
            dept: "Mathematics",
            checkin: "08:02",
            status: "Present"
        },
        {
            id: "TCH-002",
            name: "Mr. Vikram Joshi",
            dept: "Science",
            checkin: "08:15",
            status: "Late"
        },
        {
            id: "TCH-003",
            name: "Ms. Priya Nair",
            dept: "English",
            checkin: "—",
            status: "Leave"
        },
        {
            id: "TCH-004",
            name: "Mr. Arvind Menon",
            dept: "Computer Science",
            checkin: "07:58",
            status: "Present"
        }
    ]
};

export default function TeacherAttendance() {
    return <ModuleView path="/attendance/teachers" config={config} />;
}

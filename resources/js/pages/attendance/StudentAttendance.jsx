import { CalendarCheck, CalendarOff, Clock } from 'lucide-react';
import ModuleView from '../../components/ModuleView';

const config = {
    type: "list",
    title: "Student Attendance",
    subtitle: "Mark daily attendance by class and section",
    actionLabel: "Mark Attendance",
    stats: [
        {
            label: "Present Today",
            value: "1,142",
            icon: CalendarCheck
        },
        {
            label: "Absent",
            value: "68",
            icon: CalendarOff
        },
        {
            label: "Late",
            value: "31",
            icon: Clock
        },
        {
            label: "Half Day",
            value: "7",
            icon: Clock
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
            label: "All Sections",
            options: [
                "A",
                "B",
                "C",
                "D"
            ]
        },
        {
            label: "All Status",
            options: [
                "Present",
                "Absent",
                "Late",
                "Half Day"
            ]
        }
    ],
    columns: [
        {
            key: "roll",
            label: "Roll"
        },
        {
            key: "admission",
            label: "Admission No"
        },
        {
            key: "name",
            label: "Student"
        },
        {
            key: "class",
            label: "Class"
        },
        {
            key: "status",
            label: "Status",
            badge: {
                Present: "green",
                Absent: "red",
                Late: "amber",
                "Half Day": "blue"
            }
        }
    ],
    rows: [
        {
            id: 1,
            roll: 1,
            admission: "ADM-2026-001",
            name: "Aarav Sharma",
            class: "Grade 8-A",
            status: "Present"
        },
        {
            id: 2,
            roll: 2,
            admission: "ADM-2026-002",
            name: "Diya Patel",
            class: "Grade 8-A",
            status: "Present"
        },
        {
            id: 3,
            roll: 3,
            admission: "ADM-2026-003",
            name: "Rohan Verma",
            class: "Grade 8-A",
            status: "Late"
        },
        {
            id: 4,
            roll: 4,
            admission: "ADM-2026-004",
            name: "Ananya Iyer",
            class: "Grade 8-A",
            status: "Absent"
        },
        {
            id: 5,
            roll: 5,
            admission: "ADM-2026-005",
            name: "Vihaan Singh",
            class: "Grade 8-A",
            status: "Half Day"
        }
    ]
};

export default function StudentAttendance() {
    return <ModuleView path="/attendance/students" config={config} />;
}

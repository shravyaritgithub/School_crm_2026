import { CalendarDays, Layers } from 'lucide-react';
import ModuleView from '../../components/ModuleView';

const config = {
    type: "list",
    title: "Exam Schedule",
    subtitle: "Dates and subjects for upcoming exams",
    actionLabel: "Add Exam",
    stats: [
        {
            label: "Upcoming Exams",
            value: "3",
            icon: CalendarDays
        },
        {
            label: "Classes Appearing",
            value: "15",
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
            label: "All Subjects",
            options: [
                "Mathematics",
                "Science",
                "English",
                "Social Studies",
                "Hindi",
                "Computer Science"
            ]
        }
    ],
    columns: [
        {
            key: "exam",
            label: "Exam"
        },
        {
            key: "class",
            label: "Class"
        },
        {
            key: "subject",
            label: "Subject"
        },
        {
            key: "date",
            label: "Date"
        },
        {
            key: "time",
            label: "Time"
        },
        {
            key: "maxMarks",
            label: "Max Marks"
        }
    ],
    rows: [
        {
            id: 1,
            exam: "Unit Test 2",
            class: "Grade 8-A",
            subject: "Mathematics",
            date: "2026-12-22",
            time: "09:00 AM",
            maxMarks: 25
        },
        {
            id: 2,
            exam: "Unit Test 2",
            class: "Grade 8-A",
            subject: "Science",
            date: "2026-12-23",
            time: "09:00 AM",
            maxMarks: 25
        },
        {
            id: 3,
            exam: "Unit Test 2",
            class: "Grade 8-A",
            subject: "English",
            date: "2026-12-24",
            time: "09:00 AM",
            maxMarks: 25
        },
        {
            id: 4,
            exam: "Unit Test 2",
            class: "Grade 10-A",
            subject: "Mathematics",
            date: "2026-12-26",
            time: "10:00 AM",
            maxMarks: 80
        }
    ]
};

export default function ExamSchedule() {
    return <ModuleView path="/examinations/schedule" config={config} />;
}

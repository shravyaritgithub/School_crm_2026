import { CalendarDays, ClipboardList } from 'lucide-react';
import ModuleView from '../../components/ModuleView';

const config = {
    type: "list",
    title: "Exam Types",
    subtitle: "Types of examinations conducted",
    actionLabel: "Add Exam Type",
    stats: [
        {
            label: "Exam Types",
            value: "6",
            icon: ClipboardList
        },
        {
            label: "Upcoming Exams",
            value: "3",
            icon: CalendarDays
        }
    ],
    columns: [
        {
            key: "name",
            label: "Exam Type"
        },
        {
            key: "classes",
            label: "Classes"
        },
        {
            key: "weightage",
            label: "Weightage"
        },
        {
            key: "status",
            label: "Status",
            badge: {
                Active: "green",
                Scheduled: "blue",
                Completed: "slate"
            }
        }
    ],
    rows: [
        {
            id: 1,
            name: "Unit Test 1",
            classes: "All classes",
            weightage: "10%",
            status: "Completed"
        },
        {
            id: 2,
            name: "Half Yearly",
            classes: "All classes",
            weightage: "30%",
            status: "Completed"
        },
        {
            id: 3,
            name: "Unit Test 2",
            classes: "All classes",
            weightage: "10%",
            status: "Scheduled"
        },
        {
            id: 4,
            name: "Annual Examination",
            classes: "All classes",
            weightage: "50%",
            status: "Scheduled"
        }
    ]
};

export default function ExamTypes() {
    return <ModuleView path="/examinations/types" config={config} />;
}

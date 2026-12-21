import { Award, BookOpen, Layers } from 'lucide-react';
import ModuleView from '../../components/ModuleView';

const config = {
    type: "list",
    title: "Subjects",
    subtitle: "Subjects offered across classes",
    actionLabel: "Add Subject",
    stats: [
        {
            label: "Total Subjects",
            value: "24",
            icon: BookOpen
        },
        {
            label: "Core Subjects",
            value: "12",
            icon: Layers
        },
        {
            label: "Electives",
            value: "12",
            icon: Award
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
            key: "name",
            label: "Subject"
        },
        {
            key: "code",
            label: "Code"
        },
        {
            key: "dept",
            label: "Department"
        },
        {
            key: "type",
            label: "Type",
            badge: {
                Core: "blue",
                Elective: "violet",
                Activity: "amber"
            }
        },
        {
            key: "classes",
            label: "Classes"
        }
    ],
    rows: [
        {
            id: 1,
            name: "Mathematics",
            code: "MATH",
            dept: "Mathematics",
            type: "Core",
            classes: "Nursery – Grade 12"
        },
        {
            id: 2,
            name: "Science",
            code: "SCI",
            dept: "Science",
            type: "Core",
            classes: "Grade 1 – Grade 10"
        },
        {
            id: 3,
            name: "English",
            code: "ENG",
            dept: "English",
            type: "Core",
            classes: "Nursery – Grade 12"
        },
        {
            id: 4,
            name: "Computer Science",
            code: "CS",
            dept: "Computer Science",
            type: "Elective",
            classes: "Grade 6 – Grade 12"
        },
        {
            id: 5,
            name: "Physical Education",
            code: "PE",
            dept: "Physical Education",
            type: "Activity",
            classes: "All classes"
        },
        {
            id: 6,
            name: "Art",
            code: "ART",
            dept: "Arts",
            type: "Elective",
            classes: "Grade 1 – Grade 10"
        }
    ]
};

export default function Subjects() {
    return <ModuleView path="/academics/subjects" config={config} />;
}

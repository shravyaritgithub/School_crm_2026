import { Award, Clock } from 'lucide-react';
import ModuleView from '../../components/ModuleView';

const config = {
    type: "list",
    title: "Marks Entry",
    subtitle: "Enter subject-wise marks for students",
    stats: [
        {
            label: "Pending Entry",
            value: "12 exams",
            icon: Clock
        },
        {
            label: "Completed",
            value: "48 exams",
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
            key: "roll",
            label: "Roll"
        },
        {
            key: "name",
            label: "Student"
        },
        {
            key: "max",
            label: "Max"
        },
        {
            key: "marks",
            label: "Marks",
            editable: true,
            inputType: "number"
        },
        {
            key: "grade",
            label: "Grade"
        }
    ],
    rows: [
        {
            id: 1,
            roll: 1,
            name: "Aarav Sharma",
            max: 25,
            marks: 21,
            grade: "A"
        },
        {
            id: 2,
            roll: 2,
            name: "Diya Patel",
            max: 25,
            marks: 23,
            grade: "A+"
        },
        {
            id: 3,
            roll: 3,
            name: "Rohan Verma",
            max: 25,
            marks: 18,
            grade: "B+"
        },
        {
            id: 4,
            roll: 4,
            name: "Ananya Iyer",
            max: 25,
            marks: 20,
            grade: "A"
        },
        {
            id: 5,
            roll: 5,
            name: "Vihaan Singh",
            max: 25,
            marks: 16,
            grade: "B"
        }
    ],
    total: 30
};

export default function MarksEntry() {
    return <ModuleView path="/examinations/marks" config={config} />;
}

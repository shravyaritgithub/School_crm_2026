import { BookOpen, Layers, Users } from 'lucide-react';
import ModuleView from '../../components/ModuleView';

const config = {
    type: "list",
    title: "Classes",
    subtitle: "Class structure for the current academic session",
    actionLabel: "Add Class",
    stats: [
        {
            label: "Total Classes",
            value: "15",
            icon: Layers
        },
        {
            label: "Total Sections",
            value: "52",
            icon: BookOpen
        },
        {
            label: "Total Students",
            value: "1,248",
            icon: Users
        }
    ],
    columns: [
        {
            key: "name",
            label: "Class"
        },
        {
            key: "sections",
            label: "Sections"
        },
        {
            key: "classTeacher",
            label: "Class Teacher"
        },
        {
            key: "students",
            label: "Students"
        }
    ],
    rows: [
        {
            id: 1,
            name: "Nursery",
            sections: 2,
            classTeacher: "Mrs. Anita Desai",
            students: 48
        },
        {
            id: 2,
            name: "LKG",
            sections: 2,
            classTeacher: "Ms. Priya Nair",
            students: 52
        },
        {
            id: 3,
            name: "UKG",
            sections: 2,
            classTeacher: "Mr. Vikram Joshi",
            students: 55
        },
        {
            id: 4,
            name: "Grade 1",
            sections: 4,
            classTeacher: "Mrs. Sunita Rao",
            students: 96
        },
        {
            id: 5,
            name: "Grade 2",
            sections: 4,
            classTeacher: "Mr. Arvind Menon",
            students: 102
        },
        {
            id: 6,
            name: "Grade 3",
            sections: 4,
            classTeacher: "Ms. Kavita Shah",
            students: 98
        },
        {
            id: 7,
            name: "Grade 4",
            sections: 4,
            classTeacher: "Mr. Rahul Bose",
            students: 104
        },
        {
            id: 8,
            name: "Grade 5",
            sections: 4,
            classTeacher: "Mrs. Anita Desai",
            students: 110
        },
        {
            id: 9,
            name: "Grade 6",
            sections: 4,
            classTeacher: "Mr. Nikhil Jain",
            students: 118
        },
        {
            id: 10,
            name: "Grade 7",
            sections: 4,
            classTeacher: "Ms. Priya Nair",
            students: 124
        },
        {
            id: 11,
            name: "Grade 8",
            sections: 4,
            classTeacher: "Mr. Vikram Joshi",
            students: 96
        },
        {
            id: 12,
            name: "Grade 9",
            sections: 4,
            classTeacher: "Mrs. Sunita Rao",
            students: 88
        },
        {
            id: 13,
            name: "Grade 10",
            sections: 4,
            classTeacher: "Mr. Arvind Menon",
            students: 76
        },
        {
            id: 14,
            name: "Grade 11",
            sections: 4,
            classTeacher: "Ms. Kavita Shah",
            students: 64
        },
        {
            id: 15,
            name: "Grade 12",
            sections: 4,
            classTeacher: "Mr. Rahul Bose",
            students: 58
        }
    ]
};

export default function Classes() {
    return <ModuleView path="/academics/classes" config={config} />;
}

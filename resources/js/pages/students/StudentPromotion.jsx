import ModuleView from '../../components/ModuleView';

const config = {
    type: "form",
    title: "Student Promotion",
    subtitle: "Promote students to the next academic class",
    fields: [
        {
            name: "from_session",
            label: "From Academic Year",
            type: "select",
            options: [
                "2024-25",
                "2025-26",
                "2026-27"
            ],
            required: true
        },
        {
            name: "to_session",
            label: "To Academic Year",
            type: "select",
            options: [
                "2025-26",
                "2026-27",
                "2027-28"
            ],
            required: true
        },
        {
            name: "class",
            label: "Class",
            type: "select",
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
            ],
            required: true
        },
        {
            name: "section",
            label: "Section",
            type: "select",
            options: [
                "A",
                "B",
                "C",
                "D"
            ]
        },
        {
            name: "promotion_rule",
            label: "Promotion Rule",
            type: "select",
            options: [
                "Promote all students",
                "Promote only passing students",
                "Manual selection"
            ]
        }
    ]
};

export default function StudentPromotion() {
    return <ModuleView path="/students/promotion" config={config} />;
}

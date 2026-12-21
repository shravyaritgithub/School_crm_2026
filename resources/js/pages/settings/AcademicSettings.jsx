import ModuleView from '../../components/ModuleView';

const config = {
    type: "form",
    title: "Academic Settings",
    subtitle: "Sessions, grading and academic year configuration",
    fields: [
        {
            name: "current_session",
            label: "Current Academic Session",
            type: "select",
            options: [
                "2025-26",
                "2026-27",
                "2027-28"
            ],
            required: true
        },
        {
            name: "session_start",
            label: "Session Start Date",
            type: "date"
        },
        {
            name: "session_end",
            label: "Session End Date",
            type: "date"
        },
        {
            name: "grading_system",
            label: "Grading System",
            type: "select",
            options: [
                "Percentage",
                "CGPA (10-point)",
                "CGPA (4-point)",
                "Letter Grades"
            ]
        },
        {
            name: "passing_marks",
            label: "Passing Marks",
            type: "number"
        },
        {
            name: "attendance_threshold",
            label: "Min. Attendance %",
            type: "number"
        }
    ]
};

export default function AcademicSettings() {
    return <ModuleView path="/settings/academic" config={config} />;
}

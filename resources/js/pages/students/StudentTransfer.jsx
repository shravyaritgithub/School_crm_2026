import ModuleView from '../../components/ModuleView';

const config = {
    type: "form",
    title: "Student Transfer",
    subtitle: "Transfer a student to another school or class",
    fields: [
        {
            name: "student",
            label: "Student",
            type: "select",
            options: [
                "Aarav Sharma (ADM-2026-001)",
                "Diya Patel (ADM-2026-002)",
                "Rohan Verma (ADM-2026-003)"
            ],
            required: true
        },
        {
            name: "transfer_type",
            label: "Transfer Type",
            type: "select",
            options: [
                "Out of school (TC)",
                "Within school (class change)",
                "Other"
            ],
            required: true
        },
        {
            name: "destination",
            label: "Destination School / Class"
        },
        {
            name: "reason",
            label: "Reason",
            type: "textarea",
            required: true
        },
        {
            name: "transfer_date",
            label: "Transfer Date",
            type: "date",
            required: true
        }
    ]
};

export default function StudentTransfer() {
    return <ModuleView path="/students/transfer" config={config} />;
}

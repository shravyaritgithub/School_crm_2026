import ModuleView from '../../components/ModuleView';

const config = {
    type: "form",
    title: "General Settings",
    subtitle: "System-wide preferences",
    fields: [
        {
            name: "timezone",
            label: "Timezone",
            type: "select",
            options: [
                "Asia/Kolkata",
                "Asia/Dubai",
                "UTC"
            ]
        },
        {
            name: "date_format",
            label: "Date Format",
            type: "select",
            options: [
                "DD-MM-YYYY",
                "MM/DD/YYYY",
                "YYYY-MM-DD"
            ]
        },
        {
            name: "currency",
            label: "Currency",
            type: "select",
            options: [
                "INR (₹)",
                "USD ($)",
                "EUR (€)"
            ]
        },
        {
            name: "language",
            label: "Language",
            type: "select",
            options: [
                "English",
                "Hindi",
                "Marathi"
            ]
        },
        {
            name: "student_id_prefix",
            label: "Student ID Prefix",
            placeholder: "ADM-"
        },
        {
            name: "receipt_prefix",
            label: "Receipt Prefix",
            placeholder: "RCP-"
        }
    ]
};

export default function GeneralSettings() {
    return <ModuleView path="/settings/general" config={config} />;
}

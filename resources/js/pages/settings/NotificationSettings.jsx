import ModuleView from '../../components/ModuleView';

const config = {
    type: "form",
    title: "Notification Settings",
    subtitle: "Configure alerts and notifications",
    fields: [
        {
            name: "fee_reminders",
            label: "Fee Due Reminders",
            type: "select",
            options: [
                "Enabled",
                "Disabled"
            ]
        },
        {
            name: "attendance_alert",
            label: "Student Absence Alerts",
            type: "select",
            options: [
                "Enabled",
                "Disabled"
            ]
        },
        {
            name: "exam_schedule",
            label: "Exam Schedule Notifications",
            type: "select",
            options: [
                "Enabled",
                "Disabled"
            ]
        },
        {
            name: "email_notifications",
            label: "Email Notifications",
            type: "select",
            options: [
                "Enabled",
                "Disabled"
            ]
        },
        {
            name: "sms_notifications",
            label: "SMS Notifications",
            type: "select",
            options: [
                "Enabled",
                "Disabled"
            ]
        },
        {
            name: "whatsapp_notifications",
            label: "WhatsApp Notifications",
            type: "select",
            options: [
                "Enabled",
                "Disabled"
            ]
        }
    ]
};

export default function NotificationSettings() {
    return <ModuleView path="/settings/notifications" config={config} />;
}

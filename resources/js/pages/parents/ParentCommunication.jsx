import { MessageSquare, TrendingUp } from 'lucide-react';
import ModuleView from '../../components/ModuleView';

const config = {
    type: "list",
    title: "Parent Communication",
    subtitle: "Messages and notices sent to parents",
    actionLabel: "New Message",
    stats: [
        {
            label: "Messages Sent",
            value: "486",
            icon: MessageSquare
        },
        {
            label: "Delivery Rate",
            value: "96%",
            icon: TrendingUp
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
            label: "All Channels",
            options: [
                "SMS",
                "Email",
                "App Notification",
                "WhatsApp"
            ]
        }
    ],
    columns: [
        {
            key: "subject",
            label: "Subject"
        },
        {
            key: "audience",
            label: "Audience"
        },
        {
            key: "channel",
            label: "Channel"
        },
        {
            key: "sent",
            label: "Sent On"
        },
        {
            key: "status",
            label: "Status",
            badge: {
                Sent: "green",
                Scheduled: "blue",
                Failed: "red"
            }
        }
    ],
    rows: [
        {
            id: 1,
            subject: "Term 3 fee reminder",
            audience: "All parents",
            channel: "SMS",
            sent: "2026-12-15",
            status: "Sent"
        },
        {
            id: 2,
            subject: "Annual day rehearsal notice",
            audience: "Grade 8–10 parents",
            channel: "App Notification",
            sent: "2026-12-17",
            status: "Sent"
        },
        {
            id: 3,
            subject: "Unit Test 2 schedule",
            audience: "All parents",
            channel: "Email",
            sent: "2026-12-20",
            status: "Scheduled"
        }
    ]
};

export default function ParentCommunication() {
    return <ModuleView path="/parents/communication" config={config} />;
}

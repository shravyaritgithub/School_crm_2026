import { Award, CalendarDays } from 'lucide-react';
import ModuleView from '../../components/ModuleView';

const config = {
    type: "list",
    title: "Academic Sessions",
    subtitle: "School years and session settings",
    actionLabel: "Add Session",
    stats: [
        {
            label: "Total Sessions",
            value: "6",
            icon: CalendarDays
        },
        {
            label: "Current Session",
            value: "2026-27",
            icon: Award
        }
    ],
    columns: [
        {
            key: "name",
            label: "Session"
        },
        {
            key: "start",
            label: "Start Date"
        },
        {
            key: "end",
            label: "End Date"
        },
        {
            key: "status",
            label: "Status",
            badge: {
                Current: "green",
                Upcoming: "blue",
                Closed: "slate"
            }
        }
    ],
    rows: [
        {
            id: 1,
            name: "2024-25",
            start: "2024-04-01",
            end: "2025-03-31",
            status: "Closed"
        },
        {
            id: 2,
            name: "2025-26",
            start: "2025-04-01",
            end: "2026-03-31",
            status: "Closed"
        },
        {
            id: 3,
            name: "2026-27",
            start: "2026-04-01",
            end: "2027-03-31",
            status: "Current"
        },
        {
            id: 4,
            name: "2027-28",
            start: "2027-04-01",
            end: "2028-03-31",
            status: "Upcoming"
        }
    ]
};

export default function AcademicSessions() {
    return <ModuleView path="/academics/sessions" config={config} />;
}

import { AlertCircle, CalendarCheck, UserRound } from 'lucide-react';
import ModuleView from '../../components/ModuleView';

const config = {
    type: "list",
    title: "Drivers",
    subtitle: "Transport drivers and helpers",
    actionLabel: "Add Driver",
    stats: [
        {
            label: "Total Drivers",
            value: "24",
            icon: UserRound
        },
        {
            label: "On Duty Today",
            value: "21",
            icon: CalendarCheck
        },
        {
            label: "License Expiring",
            value: "3",
            icon: AlertCircle
        }
    ],
    columns: [
        {
            key: "name",
            label: "Name"
        },
        {
            key: "phone",
            label: "Phone"
        },
        {
            key: "license",
            label: "License No"
        },
        {
            key: "vehicle",
            label: "Assigned Vehicle"
        },
        {
            key: "experience",
            label: "Experience"
        },
        {
            key: "status",
            label: "Status",
            badge: {
                Active: "green",
                Leave: "amber",
                Inactive: "slate"
            }
        }
    ],
    rows: [
        {
            id: 1,
            name: "Ramesh Yadav",
            phone: "98220 33301",
            license: "MH1220110034567",
            vehicle: "MH-12-AB-1234",
            experience: "12 yrs",
            status: "Active"
        },
        {
            id: 2,
            name: "Suresh Kumar",
            phone: "98220 33302",
            license: "MH1220090012345",
            vehicle: "MH-12-CD-5678",
            experience: "9 yrs",
            status: "Active"
        },
        {
            id: 3,
            name: "Mahesh Singh",
            phone: "98220 33303",
            license: "MH1220080078901",
            vehicle: "MH-14-EF-9012",
            experience: "15 yrs",
            status: "Leave"
        }
    ]
};

export default function Drivers() {
    return <ModuleView path="/transport/drivers" config={config} />;
}

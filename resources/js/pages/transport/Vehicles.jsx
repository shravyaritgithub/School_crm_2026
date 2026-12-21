import { AlertCircle, Car, Route } from 'lucide-react';
import ModuleView from '../../components/ModuleView';

const config = {
    type: "list",
    title: "Vehicles",
    subtitle: "School transport fleet",
    actionLabel: "Add Vehicle",
    stats: [
        {
            label: "Total Vehicles",
            value: "24",
            icon: Car
        },
        {
            label: "Active Routes",
            value: "18",
            icon: Route
        },
        {
            label: "Under Maintenance",
            value: "2",
            icon: AlertCircle
        }
    ],
    columns: [
        {
            key: "number",
            label: "Vehicle No"
        },
        {
            key: "model",
            label: "Model"
        },
        {
            key: "capacity",
            label: "Capacity"
        },
        {
            key: "driver",
            label: "Driver"
        },
        {
            key: "status",
            label: "Status",
            badge: {
                Active: "green",
                Maintenance: "amber",
                Inactive: "slate"
            }
        }
    ],
    rows: [
        {
            id: 1,
            number: "MH-12-AB-1234",
            model: "Tata Winger",
            capacity: 13,
            driver: "Ramesh Yadav",
            status: "Active"
        },
        {
            id: 2,
            number: "MH-12-CD-5678",
            model: "Force Traveller",
            capacity: 17,
            driver: "Suresh Kumar",
            status: "Active"
        },
        {
            id: 3,
            number: "MH-14-EF-9012",
            model: "Ashok Leyland",
            capacity: 32,
            driver: "Mahesh Singh",
            status: "Maintenance"
        },
        {
            id: 4,
            number: "MH-12-GH-3456",
            model: "Tata Marcopolo",
            capacity: 40,
            driver: "Dinesh Patel",
            status: "Active"
        }
    ]
};

export default function Vehicles() {
    return <ModuleView path="/transport/vehicles" config={config} />;
}

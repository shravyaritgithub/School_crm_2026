import { Route, Users } from 'lucide-react';
import ModuleView from '../../components/ModuleView';

const config = {
    type: "list",
    title: "Routes",
    subtitle: "Transport routes and stops",
    actionLabel: "Add Route",
    stats: [
        {
            label: "Total Routes",
            value: "18",
            icon: Route
        },
        {
            label: "Students Using Transport",
            value: "486",
            icon: Users
        }
    ],
    columns: [
        {
            key: "name",
            label: "Route"
        },
        {
            key: "vehicle",
            label: "Vehicle"
        },
        {
            key: "stops",
            label: "Stops"
        },
        {
            key: "students",
            label: "Students"
        },
        {
            key: "distance",
            label: "Distance"
        }
    ],
    rows: [
        {
            id: 1,
            name: "Route 1 – Andheri West",
            vehicle: "MH-12-AB-1234",
            stops: 12,
            students: 28,
            distance: "14 km"
        },
        {
            id: 2,
            name: "Route 2 – Bandra East",
            vehicle: "MH-12-CD-5678",
            stops: 15,
            students: 32,
            distance: "18 km"
        },
        {
            id: 3,
            name: "Route 5 – Juhu",
            vehicle: "MH-12-GH-3456",
            stops: 10,
            students: 36,
            distance: "11 km"
        },
        {
            id: 4,
            name: "Route 8 – Versova",
            vehicle: "MH-14-EF-9012",
            stops: 9,
            students: 24,
            distance: "9 km"
        }
    ]
};

export default function Routes() {
    return <ModuleView path="/transport/routes" config={config} />;
}

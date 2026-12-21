import { AlertCircle, Users } from 'lucide-react';
import ModuleView from '../../components/ModuleView';

const config = {
    type: "list",
    title: "Student Transport Allocation",
    subtitle: "Assign students to routes and vehicles",
    actionLabel: "Allocate Student",
    stats: [
        {
            label: "Allocated Students",
            value: "486",
            icon: Users
        },
        {
            label: "Unallocated",
            value: "24",
            icon: AlertCircle
        }
    ],
    filters: [
        {
            label: "All Routes",
            options: [
                "Route 1 – Andheri West",
                "Route 2 – Bandra East",
                "Route 5 – Juhu",
                "Route 8 – Versova"
            ]
        }
    ],
    columns: [
        {
            key: "admission",
            label: "Admission No"
        },
        {
            key: "student",
            label: "Student"
        },
        {
            key: "class",
            label: "Class"
        },
        {
            key: "route",
            label: "Route"
        },
        {
            key: "stop",
            label: "Pickup Stop"
        },
        {
            key: "fee",
            label: "Monthly Fee"
        }
    ],
    rows: [
        {
            id: 1,
            admission: "ADM-2026-001",
            student: "Aarav Sharma",
            class: "Grade 8-A",
            route: "Route 1",
            stop: "Andheri Station",
            fee: "₹2,500"
        },
        {
            id: 2,
            admission: "ADM-2026-002",
            student: "Diya Patel",
            class: "Grade 8-A",
            route: "Route 2",
            stop: "Bandra Fort",
            fee: "₹2,800"
        },
        {
            id: 3,
            admission: "ADM-2026-003",
            student: "Rohan Verma",
            class: "Grade 10-A",
            route: "Route 5",
            stop: "Juhu Circle",
            fee: "₹2,200"
        }
    ]
};

export default function StudentTransportAllocation() {
    return <ModuleView path="/transport/allocation" config={config} />;
}

import { RotateCcw, Wallet } from 'lucide-react';
import ModuleView from '../../components/ModuleView';

const config = {
    type: "list",
    title: "Return Books",
    subtitle: "Process book returns and fines",
    stats: [
        {
            label: "Returned This Month",
            value: "486",
            icon: RotateCcw
        },
        {
            label: "Fines Collected",
            value: "₹2,340",
            icon: Wallet
        }
    ],
    columns: [
        {
            key: "book",
            label: "Book"
        },
        {
            key: "student",
            label: "Student"
        },
        {
            key: "issued",
            label: "Issued On"
        },
        {
            key: "returned",
            label: "Returned On"
        },
        {
            key: "fine",
            label: "Fine"
        }
    ],
    rows: [
        {
            id: 1,
            book: "The Story of My Experiments",
            student: "Ananya Iyer",
            issued: "2026-11-28",
            returned: "2026-12-12",
            fine: "₹0"
        },
        {
            id: 2,
            book: "Wings of Fire",
            student: "Vihaan Singh",
            issued: "2026-12-01",
            returned: "2026-12-14",
            fine: "₹20"
        },
        {
            id: 3,
            book: "History of India",
            student: "Kabir Singh",
            issued: "2026-11-20",
            returned: "2026-12-04",
            fine: "₹60"
        }
    ]
};

export default function ReturnBooks() {
    return <ModuleView path="/library/returns" config={config} />;
}

import { BookMarked, Library, PackageOpen } from 'lucide-react';
import ModuleView from '../../components/ModuleView';

const config = {
    type: "list",
    title: "Books",
    subtitle: "Library book inventory",
    actionLabel: "Add Book",
    stats: [
        {
            label: "Total Books",
            value: "4,820",
            icon: Library
        },
        {
            label: "Issued",
            value: "612",
            icon: PackageOpen
        },
        {
            label: "Available",
            value: "4,208",
            icon: BookMarked
        }
    ],
    filters: [
        {
            label: "All Categories",
            options: [
                "Fiction",
                "Science",
                "Mathematics",
                "History",
                "Reference",
                "Comics"
            ]
        },
        {
            label: "Availability",
            options: [
                "Available",
                "Issued"
            ]
        }
    ],
    columns: [
        {
            key: "isbn",
            label: "ISBN"
        },
        {
            key: "title",
            label: "Title"
        },
        {
            key: "author",
            label: "Author"
        },
        {
            key: "category",
            label: "Category"
        },
        {
            key: "copies",
            label: "Copies"
        },
        {
            key: "status",
            label: "Status",
            badge: {
                Available: "green",
                Issued: "amber",
                Lost: "red"
            }
        }
    ],
    rows: [
        {
            id: 1,
            isbn: "978-81-291-0001",
            title: "The Story of My Experiments",
            author: "M.K. Gandhi",
            category: "Biography",
            copies: 4,
            status: "Available"
        },
        {
            id: 2,
            isbn: "978-93-5000-112",
            title: "Wings of Fire",
            author: "A.P.J. Abdul Kalam",
            category: "Biography",
            copies: 6,
            status: "Issued"
        },
        {
            id: 3,
            isbn: "978-81-291-2233",
            title: "The Science of Life",
            author: "H.G. Wells",
            category: "Science",
            copies: 3,
            status: "Available"
        },
        {
            id: 4,
            isbn: "978-93-5118-445",
            title: "Algebra Made Easy",
            author: "Hall & Knight",
            category: "Mathematics",
            copies: 10,
            status: "Available"
        }
    ]
};

export default function Books() {
    return <ModuleView path="/library/books" config={config} />;
}

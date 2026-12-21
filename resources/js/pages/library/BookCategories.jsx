import { Library, Tag } from 'lucide-react';
import ModuleView from '../../components/ModuleView';

const config = {
    type: "list",
    title: "Book Categories",
    subtitle: "Library classification categories",
    actionLabel: "Add Category",
    stats: [
        {
            label: "Total Categories",
            value: "12",
            icon: Tag
        },
        {
            label: "Total Books",
            value: "4,820",
            icon: Library
        }
    ],
    columns: [
        {
            key: "name",
            label: "Category"
        },
        {
            key: "books",
            label: "Books"
        },
        {
            key: "issued",
            label: "Currently Issued"
        }
    ],
    rows: [
        {
            id: 1,
            name: "Fiction",
            books: 1240,
            issued: 148
        },
        {
            id: 2,
            name: "Science",
            books: 820,
            issued: 96
        },
        {
            id: 3,
            name: "Mathematics",
            books: 640,
            issued: 72
        },
        {
            id: 4,
            name: "History",
            books: 510,
            issued: 44
        },
        {
            id: 5,
            name: "Reference",
            books: 380,
            issued: 18
        },
        {
            id: 6,
            name: "Comics & Journals",
            books: 460,
            issued: 88
        }
    ]
};

export default function BookCategories() {
    return <ModuleView path="/library/categories" config={config} />;
}

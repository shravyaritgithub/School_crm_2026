import { CalendarDays, Clock } from 'lucide-react';
import ModuleView from '../../components/ModuleView';

const config = {
    type: "list",
    title: "Timetable",
    subtitle: "Weekly class schedule",
    stats: [
        {
            label: "Periods / Day",
            value: "8",
            icon: Clock
        },
        {
            label: "Working Days",
            value: "6",
            icon: CalendarDays
        }
    ],
    columns: [
        {
            key: "day",
            label: "Day"
        },
        {
            key: "p1",
            label: "Period 1"
        },
        {
            key: "p2",
            label: "Period 2"
        },
        {
            key: "p3",
            label: "Period 3"
        },
        {
            key: "p4",
            label: "Period 4"
        },
        {
            key: "p5",
            label: "Period 5"
        },
        {
            key: "p6",
            label: "Period 6"
        }
    ],
    rows: [
        {
            id: 1,
            day: "Monday",
            p1: "Maths",
            p2: "Science",
            p3: "English",
            p4: "Social",
            p5: "Hindi",
            p6: "Games"
        },
        {
            id: 2,
            day: "Tuesday",
            p1: "English",
            p2: "Maths",
            p3: "Computer",
            p4: "Science",
            p5: "Art",
            p6: "Library"
        },
        {
            id: 3,
            day: "Wednesday",
            p1: "Science",
            p2: "Hindi",
            p3: "Maths",
            p4: "English",
            p5: "PE",
            p6: "Music"
        },
        {
            id: 4,
            day: "Thursday",
            p1: "Maths",
            p2: "Social",
            p3: "English",
            p4: "Science",
            p5: "Computer",
            p6: "Games"
        },
        {
            id: 5,
            day: "Friday",
            p1: "Hindi",
            p2: "Maths",
            p3: "Science",
            p4: "English",
            p5: "Art",
            p6: "Assembly"
        }
    ],
    total: 5
};

export default function Timetable() {
    return <ModuleView path="/academics/timetable" config={config} />;
}

import {
    LayoutDashboard, Users, GraduationCap, BookOpen, CalendarCheck,
    Wallet, ClipboardList, HeartHandshake, Bus, Library, UserCog,
    BarChart3, Settings,
} from 'lucide-react';

export const navItems = [
    { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
    {
        label: 'Students', to: '/students', icon: Users,
        children: [
            { label: 'All Students', to: '/students' },
            { label: 'Add Student', to: '/students/add' },
            { label: 'Admissions', to: '/students/admissions' },
            { label: 'Student Categories', to: '/students/categories' },
            { label: 'Student Promotion', to: '/students/promotion' },
            { label: 'Student Transfer', to: '/students/transfer' },
        ],
    },
    {
        label: 'Teachers', to: '/teachers', icon: GraduationCap,
        children: [
            { label: 'All Teachers', to: '/teachers' },
            { label: 'Add Teacher', to: '/teachers/add' },
            { label: 'Departments', to: '/teachers/departments' },
            { label: 'Teacher Attendance', to: '/teachers/attendance' },
        ],
    },
    {
        label: 'Academics', to: '/academics', icon: BookOpen,
        children: [
            { label: 'Classes', to: '/academics/classes' },
            { label: 'Sections', to: '/academics/sections' },
            { label: 'Subjects', to: '/academics/subjects' },
            { label: 'Timetable', to: '/academics/timetable' },
            { label: 'Academic Sessions', to: '/academics/sessions' },
        ],
    },
    {
        label: 'Attendance', to: '/attendance', icon: CalendarCheck,
        children: [
            { label: 'Student Attendance', to: '/attendance/students' },
            { label: 'Teacher Attendance', to: '/attendance/teachers' },
            { label: 'Attendance Reports', to: '/attendance/reports' },
        ],
    },
    {
        label: 'Fees', to: '/fees', icon: Wallet,
        children: [
            { label: 'Fee Structure', to: '/fees/structure' },
            { label: 'Fee Collection', to: '/fees/collection' },
            { label: 'Fee Payments', to: '/fees/payments' },
            { label: 'Outstanding Fees', to: '/fees/outstanding' },
            { label: 'Fee Receipts', to: '/fees/receipts' },
        ],
    },
    {
        label: 'Examinations', to: '/examinations', icon: ClipboardList,
        children: [
            { label: 'Exam Types', to: '/examinations/types' },
            { label: 'Exam Schedule', to: '/examinations/schedule' },
            { label: 'Marks Entry', to: '/examinations/marks' },
            { label: 'Results', to: '/examinations/results' },
            { label: 'Report Cards', to: '/examinations/report-cards' },
        ],
    },
    {
        label: 'Parents', to: '/parents', icon: HeartHandshake,
        children: [
            { label: 'Parent Directory', to: '/parents' },
            { label: 'Parent Details', to: '/parents/details' },
            { label: 'Communication', to: '/parents/communication' },
        ],
    },
    {
        label: 'Transport', to: '/transport', icon: Bus,
        children: [
            { label: 'Vehicles', to: '/transport/vehicles' },
            { label: 'Drivers', to: '/transport/drivers' },
            { label: 'Routes', to: '/transport/routes' },
            { label: 'Student Transport Allocation', to: '/transport/allocation' },
        ],
    },
    {
        label: 'Library', to: '/library', icon: Library,
        children: [
            { label: 'Books', to: '/library/books' },
            { label: 'Book Categories', to: '/library/categories' },
            { label: 'Issue Books', to: '/library/issue' },
            { label: 'Return Books', to: '/library/returns' },
        ],
    },
    {
        label: 'Staff & HR', to: '/staff', icon: UserCog,
        children: [
            { label: 'Staff Directory', to: '/staff' },
            { label: 'Departments', to: '/staff/departments' },
            { label: 'Leave Management', to: '/staff/leave' },
            { label: 'Payroll', to: '/staff/payroll' },
        ],
    },
    {
        label: 'Reports', to: '/reports', icon: BarChart3,
        children: [
            { label: 'Student Reports', to: '/reports/students' },
            { label: 'Attendance Reports', to: '/reports/attendance' },
            { label: 'Financial Reports', to: '/reports/financial' },
            { label: 'Academic Reports', to: '/reports/academic' },
        ],
    },
    {
        label: 'Settings', to: '/settings', icon: Settings,
        children: [
            { label: 'School Profile', to: '/settings/profile' },
            { label: 'Academic Settings', to: '/settings/academic' },
            { label: 'User Management', to: '/settings/users' },
            { label: 'Roles & Permissions', to: '/settings/roles' },
            { label: 'Notifications', to: '/settings/notifications' },
            { label: 'General Settings', to: '/settings/general' },
        ],
    },
];

export function findModule(pathname) {
    let best = null;
    const walk = (items) => {
        for (const item of items) {
            if (item.to && (pathname === item.to || pathname.startsWith(item.to + '/'))) {
                if (!best || item.to.length > best.to.length) best = item;
            }
            if (item.children) walk(item.children);
        }
    };
    walk(navItems);
    return best;
}

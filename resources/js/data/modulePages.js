import {
    Users, GraduationCap, BookOpen, CalendarCheck, Wallet, ClipboardList,
    HeartHandshake, Bus, Library, UserCog, BarChart3, Settings, UserPlus,
    ArrowRightLeft, Tag, ArrowUpCircle, ArrowDownCircle, Layers, Clock,
    CalendarDays, FileText, Award, IdCard, MessageSquare, Car, UserRound,
    Route, PackageOpen, BookMarked, RotateCcw, Building2, CalendarOff,
    Banknote, Receipt, AlertCircle, FileBarChart, TrendingUp, Globe,
    ShieldCheck, Bell, KeyRound, School,
} from 'lucide-react';

const list = (o) => ({ type: 'list', ...o });
const form = (o) => ({ type: 'form', ...o });

const GENDERS = ['Male', 'Female', 'Other'];
const CLASSES = ['Nursery', 'LKG', 'UKG', 'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'];
const SECTIONS = ['A', 'B', 'C', 'D'];
const BLOOD = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];
const DEPTS = ['Mathematics', 'Science', 'English', 'Social Studies', 'Computer Science', 'Physical Education', 'Arts', 'Administration'];
const TERMS = ['Term 1 (Apr–Jun)', 'Term 2 (Jul–Sep)', 'Term 3 (Oct–Dec)', 'Term 4 (Jan–Mar)', 'Annual'];

export const modulePages = {
    // ---------------- STUDENTS ----------------
    '/students': list({
        title: 'All Students', subtitle: 'Manage student records, admissions and profiles',
        actionLabel: 'Add Student', statsIcon: Users,
        stats: [
            { label: 'Total Students', value: '1,248', icon: Users },
            { label: 'Active Students', value: '1,196', icon: GraduationCap },
            { label: 'New This Month', value: '42', icon: UserPlus },
            { label: 'Female Students', value: '612', icon: Users },
        ],
        filters: [
            { label: 'All Classes', options: CLASSES },
            { label: 'All Sections', options: SECTIONS },
            { label: 'All Status', options: ['Active', 'Inactive', 'Alumni', 'Suspended'] },
        ],
        columns: [
            { key: 'admission', label: 'Admission No' },
            { key: 'name', label: 'Student Name' },
            { key: 'class', label: 'Class' },
            { key: 'section', label: 'Section' },
            { key: 'gender', label: 'Gender' },
            { key: 'phone', label: 'Phone' },
            { key: 'status', label: 'Status', badge: { Active: 'green', Inactive: 'slate', Alumni: 'blue', Suspended: 'red' } },
        ],
        rows: [
            { id: 1, admission: 'ADM-2026-001', name: 'Aarav Sharma', class: 'Grade 8', section: 'A', gender: 'Male', phone: '98765 43210', status: 'Active' },
            { id: 2, admission: 'ADM-2026-002', name: 'Diya Patel', class: 'Grade 7', section: 'B', gender: 'Female', phone: '98765 43211', status: 'Active' },
            { id: 3, admission: 'ADM-2026-003', name: 'Rohan Verma', class: 'Grade 10', section: 'A', gender: 'Male', phone: '98765 43212', status: 'Active' },
            { id: 4, admission: 'ADM-2026-004', name: 'Ananya Iyer', class: 'Grade 5', section: 'C', gender: 'Female', phone: '98765 43213', status: 'Suspended' },
            { id: 5, admission: 'ADM-2025-118', name: 'Kabir Singh', class: 'Grade 12', section: 'B', gender: 'Male', phone: '98765 43214', status: 'Active' },
            { id: 6, admission: 'ADM-2024-096', name: 'Meera Nair', class: 'Grade 9', section: 'A', gender: 'Female', phone: '98765 43215', status: 'Alumni' },
        ],
    }),
    '/students/add': form({
        title: 'Add Student', subtitle: 'Create a new student admission record',
        fields: [
            { name: 'first_name', label: 'First Name', required: true },
            { name: 'last_name', label: 'Last Name', required: true },
            { name: 'dob', label: 'Date of Birth', type: 'date', required: true },
            { name: 'gender', label: 'Gender', type: 'select', options: GENDERS, required: true },
            { name: 'blood_group', label: 'Blood Group', type: 'select', options: BLOOD },
            { name: 'class', label: 'Class', type: 'select', options: CLASSES, required: true },
            { name: 'section', label: 'Section', type: 'select', options: SECTIONS, required: true },
            { name: 'roll_number', label: 'Roll Number', type: 'number' },
            { name: 'academic_year', label: 'Academic Year', type: 'select', options: ['2025-26', '2026-27', '2027-28'], required: true },
            { name: 'admission_number', label: 'Admission Number', placeholder: 'Auto-generated if blank' },
            { name: 'address', label: 'Address', type: 'textarea', span: 'full' },
            { name: 'city', label: 'City' },
            { name: 'pincode', label: 'Pincode' },
            { name: 'parent_name', label: 'Parent / Guardian Name', required: true },
            { name: 'parent_phone', label: 'Parent Phone', type: 'tel', required: true },
            { name: 'parent_email', label: 'Parent Email', type: 'email' },
            { name: 'emergency_contact', label: 'Emergency Contact', type: 'tel' },
            { name: 'medical_info', label: 'Medical Information', type: 'textarea', span: 'full' },
            { name: 'photo', label: 'Student Photograph', type: 'file', span: 'full' },
        ],
    }),
    '/students/admissions': list({
        title: 'Admissions', subtitle: 'Incoming admission applications and enquiries',
        actionLabel: 'New Admission',
        stats: [
            { label: 'Pending Applications', value: '18', icon: FileText },
            { label: 'Approved This Month', value: '24', icon: Award },
            { label: 'Waitlisted', value: '6', icon: Clock },
            { label: 'Total Enquiries', value: '310', icon: Users },
        ],
        filters: [
            { label: 'All Classes', options: CLASSES },
            { label: 'All Status', options: ['Pending', 'Approved', 'Rejected', 'Waitlisted'] },
        ],
        columns: [
            { key: 'name', label: 'Applicant' },
            { key: 'class', label: 'Class Applied' },
            { key: 'parent', label: 'Parent Name' },
            { key: 'phone', label: 'Phone' },
            { key: 'date', label: 'Applied On' },
            { key: 'status', label: 'Status', badge: { Pending: 'amber', Approved: 'green', Rejected: 'red', Waitlisted: 'blue' } },
        ],
        rows: [
            { id: 1, name: 'Vivaan Kapoor', class: 'Grade 1', parent: 'Rajesh Kapoor', phone: '98111 22334', date: '2026-12-10', status: 'Pending' },
            { id: 2, name: 'Saanvi Reddy', class: 'Grade 3', parent: 'Kiran Reddy', phone: '98111 22335', date: '2026-12-08', status: 'Approved' },
            { id: 3, name: 'Arjun Malhotra', class: 'Grade 6', parent: 'Sunita Malhotra', phone: '98111 22336', date: '2026-12-05', status: 'Waitlisted' },
            { id: 4, name: 'Ira Choudhury', class: 'Grade 2', parent: 'Debasish Choudhury', phone: '98111 22337', date: '2026-12-01', status: 'Rejected' },
        ],
    }),
    '/students/categories': list({
        title: 'Student Categories', subtitle: 'Groups used for fee concessions and reporting',
        actionLabel: 'Add Category',
        stats: [
            { label: 'Total Categories', value: '8', icon: Tag },
            { label: 'Students Categorized', value: '1,102', icon: Users },
            { label: 'Concession Applied', value: '₹1.8L', icon: Wallet },
        ],
        columns: [
            { key: 'name', label: 'Category' },
            { key: 'description', label: 'Description' },
            { key: 'students', label: 'Students' },
            { key: 'concession', label: 'Fee Concession' },
        ],
        rows: [
            { id: 1, name: 'General', description: 'Regular fee-paying students', students: 890, concession: 'None' },
            { id: 2, name: 'Sibling Discount', description: 'Second child onwards in a family', students: 148, concession: '10%' },
            { id: 3, name: 'Staff Ward', description: 'Children of school staff', students: 36, concession: '25%' },
            { id: 4, name: 'Scholarship', description: 'Merit and need-based scholarships', students: 28, concession: '50–100%' },
        ],
    }),
    '/students/promotion': form({
        title: 'Student Promotion', subtitle: 'Promote students to the next academic class',
        fields: [
            { name: 'from_session', label: 'From Academic Year', type: 'select', options: ['2024-25', '2025-26', '2026-27'], required: true },
            { name: 'to_session', label: 'To Academic Year', type: 'select', options: ['2025-26', '2026-27', '2027-28'], required: true },
            { name: 'class', label: 'Class', type: 'select', options: CLASSES, required: true },
            { name: 'section', label: 'Section', type: 'select', options: SECTIONS },
            { name: 'promotion_rule', label: 'Promotion Rule', type: 'select', options: ['Promote all students', 'Promote only passing students', 'Manual selection'] },
        ],
    }),
    '/students/transfer': form({
        title: 'Student Transfer', subtitle: 'Transfer a student to another school or class',
        fields: [
            { name: 'student', label: 'Student', type: 'select', options: ['Aarav Sharma (ADM-2026-001)', 'Diya Patel (ADM-2026-002)', 'Rohan Verma (ADM-2026-003)'], required: true },
            { name: 'transfer_type', label: 'Transfer Type', type: 'select', options: ['Out of school (TC)', 'Within school (class change)', 'Other'], required: true },
            { name: 'destination', label: 'Destination School / Class' },
            { name: 'reason', label: 'Reason', type: 'textarea', required: true },
            { name: 'transfer_date', label: 'Transfer Date', type: 'date', required: true },
        ],
    }),

    // ---------------- TEACHERS ----------------
    '/teachers': list({
        title: 'All Teachers', subtitle: 'Teaching staff records and assignments',
        actionLabel: 'Add Teacher',
        stats: [
            { label: 'Total Teachers', value: '86', icon: GraduationCap },
            { label: 'Active', value: '82', icon: Users },
            { label: 'On Leave Today', value: '4', icon: CalendarOff },
            { label: 'New Hires', value: '5', icon: UserPlus },
        ],
        filters: [
            { label: 'All Departments', options: DEPTS },
            { label: 'All Status', options: ['Active', 'On Leave', 'Resigned'] },
        ],
        columns: [
            { key: 'id', label: 'Teacher ID' },
            { key: 'name', label: 'Name' },
            { key: 'dept', label: 'Department' },
            { key: 'subject', label: 'Subject' },
            { key: 'phone', label: 'Phone' },
            { key: 'joined', label: 'Joined' },
            { key: 'status', label: 'Status', badge: { Active: 'green', 'On Leave': 'amber', Resigned: 'slate' } },
        ],
        rows: [
            { id: 'TCH-001', name: 'Mrs. Anita Desai', dept: 'Mathematics', subject: 'Maths', phone: '98220 11111', joined: '2019-04-01', status: 'Active' },
            { id: 'TCH-002', name: 'Mr. Vikram Joshi', dept: 'Science', subject: 'Physics', phone: '98220 11112', joined: '2021-07-15', status: 'Active' },
            { id: 'TCH-003', name: 'Ms. Priya Nair', dept: 'English', subject: 'English', phone: '98220 11113', joined: '2020-06-10', status: 'On Leave' },
            { id: 'TCH-004', name: 'Mr. Arvind Menon', dept: 'Computer Science', subject: 'CS', phone: '98220 11114', joined: '2023-01-08', status: 'Active' },
            { id: 'TCH-005', name: 'Mrs. Sunita Rao', dept: 'Social Studies', subject: 'History', phone: '98220 11115', joined: '2018-05-20', status: 'Active' },
        ],
    }),
    '/teachers/add': form({
        title: 'Add Teacher', subtitle: 'Register a new teaching staff member',
        fields: [
            { name: 'name', label: 'Full Name', required: true },
            { name: 'dob', label: 'Date of Birth', type: 'date' },
            { name: 'gender', label: 'Gender', type: 'select', options: GENDERS },
            { name: 'phone', label: 'Phone', type: 'tel', required: true },
            { name: 'email', label: 'Email', type: 'email' },
            { name: 'address', label: 'Address', type: 'textarea', span: 'full' },
            { name: 'qualification', label: 'Highest Qualification', type: 'select', options: ['B.Ed', 'M.Ed', 'M.A.', 'M.Sc.', 'Ph.D', 'Other'] },
            { name: 'experience', label: 'Experience (years)', type: 'number' },
            { name: 'department', label: 'Department', type: 'select', options: DEPTS, required: true },
            { name: 'subjects', label: 'Assigned Subjects', type: 'select', options: ['Mathematics', 'Science', 'English', 'Hindi', 'Social Studies', 'Computer Science', 'Physical Education', 'Art'] },
            { name: 'joining_date', label: 'Joining Date', type: 'date', required: true },
            { name: 'salary', label: 'Monthly Salary (₹)', type: 'number' },
            { name: 'photo', label: 'Photograph', type: 'file', span: 'full' },
        ],
    }),
    '/teachers/departments': list({
        title: 'Departments', subtitle: 'Academic departments and head assignments',
        actionLabel: 'Add Department',
        stats: [
            { label: 'Total Departments', value: '8', icon: Building2 },
            { label: 'Total Staff', value: '86', icon: Users },
            { label: 'Vacant Heads', value: '2', icon: AlertCircle },
        ],
        columns: [
            { key: 'name', label: 'Department' },
            { key: 'head', label: 'Department Head' },
            { key: 'teachers', label: 'Teachers' },
            { key: 'subjects', label: 'Subjects' },
        ],
        rows: DEPTS.map((d, i) => ({
            id: i + 1, name: d,
            head: i % 3 === 0 ? '—' : ['Mrs. Anita Desai', 'Mr. Vikram Joshi', 'Ms. Priya Nair', 'Mr. Arvind Menon', 'Mrs. Sunita Rao', 'Mr. Rahul Bose', 'Ms. Kavita Shah', 'Mr. Nikhil Jain'][i % 8],
            teachers: [14, 12, 10, 9, 11, 8, 6, 6][i],
            subjects: [3, 4, 2, 2, 3, 2, 1, 1][i],
        })),
    }),
    '/teachers/attendance': list({
        title: 'Teacher Attendance', subtitle: 'Daily staff attendance register',
        stats: [
            { label: 'Present Today', value: '78', icon: CalendarCheck },
            { label: 'Absent', value: '4', icon: CalendarOff },
            { label: 'Late', value: '6', icon: Clock },
            { label: 'On Leave', value: '4', icon: FileText },
        ],
        filters: [
            { label: 'All Departments', options: DEPTS },
            { label: 'All Status', options: ['Present', 'Absent', 'Late', 'Leave'] },
        ],
        columns: [
            { key: 'name', label: 'Teacher' },
            { key: 'dept', label: 'Department' },
            { key: 'checkin', label: 'Check-in' },
            { key: 'status', label: 'Status', badge: { Present: 'green', Absent: 'red', Late: 'amber', Leave: 'blue' } },
        ],
        rows: [
            { id: 1, name: 'Mrs. Anita Desai', dept: 'Mathematics', checkin: '08:02 AM', status: 'Present' },
            { id: 2, name: 'Mr. Vikram Joshi', dept: 'Science', checkin: '08:15 AM', status: 'Late' },
            { id: 3, name: 'Ms. Priya Nair', dept: 'English', checkin: '—', status: 'Leave' },
            { id: 4, name: 'Mr. Arvind Menon', dept: 'Computer Science', checkin: '07:58 AM', status: 'Present' },
            { id: 5, name: 'Mrs. Sunita Rao', dept: 'Social Studies', checkin: '—', status: 'Absent' },
        ],
    }),

    // ---------------- ACADEMICS ----------------
    '/academics/classes': list({
        title: 'Classes', subtitle: 'Class structure for the current academic session',
        actionLabel: 'Add Class',
        stats: [
            { label: 'Total Classes', value: '15', icon: Layers },
            { label: 'Total Sections', value: '52', icon: BookOpen },
            { label: 'Total Students', value: '1,248', icon: Users },
        ],
        columns: [
            { key: 'name', label: 'Class' },
            { key: 'sections', label: 'Sections' },
            { key: 'classTeacher', label: 'Class Teacher' },
            { key: 'students', label: 'Students' },
        ],
        rows: CLASSES.map((c, i) => ({
            id: i + 1, name: c,
            sections: i < 3 ? 2 : 4,
            classTeacher: ['Mrs. Anita Desai', 'Ms. Priya Nair', 'Mr. Vikram Joshi', 'Mrs. Sunita Rao', 'Mr. Arvind Menon', 'Ms. Kavita Shah', 'Mr. Rahul Bose', 'Mrs. Anita Desai', 'Mr. Nikhil Jain', 'Ms. Priya Nair', 'Mr. Vikram Joshi', 'Mrs. Sunita Rao', 'Mr. Arvind Menon', 'Ms. Kavita Shah', 'Mr. Rahul Bose'][i],
            students: [48, 52, 55, 96, 102, 98, 104, 110, 118, 124, 96, 88, 76, 64, 58][i],
        })),
    }),
    '/academics/sections': list({
        title: 'Sections', subtitle: 'Sections within each class',
        actionLabel: 'Add Section',
        stats: [
            { label: 'Total Sections', value: '52', icon: Layers },
            { label: 'Avg. Students / Section', value: '24', icon: Users },
        ],
        filters: [
            { label: 'All Classes', options: CLASSES },
        ],
        columns: [
            { key: 'name', label: 'Section' },
            { key: 'class', label: 'Class' },
            { key: 'teacher', label: 'Section Teacher' },
            { key: 'students', label: 'Students' },
            { key: 'capacity', label: 'Capacity' },
        ],
        rows: [
            { id: 1, name: 'A', class: 'Grade 8', teacher: 'Mrs. Anita Desai', students: 30, capacity: 35 },
            { id: 2, name: 'B', class: 'Grade 8', teacher: 'Mr. Vikram Joshi', students: 28, capacity: 35 },
            { id: 3, name: 'C', class: 'Grade 8', teacher: 'Ms. Priya Nair', students: 31, capacity: 35 },
            { id: 4, name: 'D', class: 'Grade 8', teacher: 'Mr. Arvind Menon', students: 27, capacity: 35 },
            { id: 5, name: 'A', class: 'Grade 9', teacher: 'Mrs. Sunita Rao', students: 29, capacity: 35 },
            { id: 6, name: 'B', class: 'Grade 9', teacher: 'Mr. Rahul Bose', students: 30, capacity: 35 },
        ],
    }),
    '/academics/subjects': list({
        title: 'Subjects', subtitle: 'Subjects offered across classes',
        actionLabel: 'Add Subject',
        stats: [
            { label: 'Total Subjects', value: '24', icon: BookOpen },
            { label: 'Core Subjects', value: '12', icon: Layers },
            { label: 'Electives', value: '12', icon: Award },
        ],
        filters: [
            { label: 'All Departments', options: DEPTS },
        ],
        columns: [
            { key: 'name', label: 'Subject' },
            { key: 'code', label: 'Code' },
            { key: 'dept', label: 'Department' },
            { key: 'type', label: 'Type', badge: { Core: 'blue', Elective: 'violet', Activity: 'amber' } },
            { key: 'classes', label: 'Classes' },
        ],
        rows: [
            { id: 1, name: 'Mathematics', code: 'MATH', dept: 'Mathematics', type: 'Core', classes: 'Nursery – Grade 12' },
            { id: 2, name: 'Science', code: 'SCI', dept: 'Science', type: 'Core', classes: 'Grade 1 – Grade 10' },
            { id: 3, name: 'English', code: 'ENG', dept: 'English', type: 'Core', classes: 'Nursery – Grade 12' },
            { id: 4, name: 'Computer Science', code: 'CS', dept: 'Computer Science', type: 'Elective', classes: 'Grade 6 – Grade 12' },
            { id: 5, name: 'Physical Education', code: 'PE', dept: 'Physical Education', type: 'Activity', classes: 'All classes' },
            { id: 6, name: 'Art', code: 'ART', dept: 'Arts', type: 'Elective', classes: 'Grade 1 – Grade 10' },
        ],
    }),
    '/academics/timetable': list({
        title: 'Timetable', subtitle: 'Weekly class schedule',
        stats: [
            { label: 'Periods / Day', value: '8', icon: Clock },
            { label: 'Working Days', value: '6', icon: CalendarDays },
        ],
        columns: [
            { key: 'day', label: 'Day' },
            { key: 'p1', label: 'Period 1' },
            { key: 'p2', label: 'Period 2' },
            { key: 'p3', label: 'Period 3' },
            { key: 'p4', label: 'Period 4' },
            { key: 'p5', label: 'Period 5' },
            { key: 'p6', label: 'Period 6' },
        ],
        rows: [
            { id: 1, day: 'Monday', p1: 'Maths', p2: 'Science', p3: 'English', p4: 'Social', p5: 'Hindi', p6: 'Games' },
            { id: 2, day: 'Tuesday', p1: 'English', p2: 'Maths', p3: 'Computer', p4: 'Science', p5: 'Art', p6: 'Library' },
            { id: 3, day: 'Wednesday', p1: 'Science', p2: 'Hindi', p3: 'Maths', p4: 'English', p5: 'PE', p6: 'Music' },
            { id: 4, day: 'Thursday', p1: 'Maths', p2: 'Social', p3: 'English', p4: 'Science', p5: 'Computer', p6: 'Games' },
            { id: 5, day: 'Friday', p1: 'Hindi', p2: 'Maths', p3: 'Science', p4: 'English', p5: 'Art', p6: 'Assembly' },
        ],
        total: 5,
    }),
    '/academics/sessions': list({
        title: 'Academic Sessions', subtitle: 'School years and session settings',
        actionLabel: 'Add Session',
        stats: [
            { label: 'Total Sessions', value: '6', icon: CalendarDays },
            { label: 'Current Session', value: '2026-27', icon: Award },
        ],
        columns: [
            { key: 'name', label: 'Session' },
            { key: 'start', label: 'Start Date' },
            { key: 'end', label: 'End Date' },
            { key: 'status', label: 'Status', badge: { Current: 'green', Upcoming: 'blue', Closed: 'slate' } },
        ],
        rows: [
            { id: 1, name: '2024-25', start: '2024-04-01', end: '2025-03-31', status: 'Closed' },
            { id: 2, name: '2025-26', start: '2025-04-01', end: '2026-03-31', status: 'Closed' },
            { id: 3, name: '2026-27', start: '2026-04-01', end: '2027-03-31', status: 'Current' },
            { id: 4, name: '2027-28', start: '2027-04-01', end: '2028-03-31', status: 'Upcoming' },
        ],
    }),

    // ---------------- ATTENDANCE ----------------
    '/attendance/students': list({
        title: 'Student Attendance', subtitle: 'Mark daily attendance by class and section',
        actionLabel: 'Mark Attendance',
        stats: [
            { label: 'Present Today', value: '1,142', icon: CalendarCheck },
            { label: 'Absent', value: '68', icon: CalendarOff },
            { label: 'Late', value: '31', icon: Clock },
            { label: 'Half Day', value: '7', icon: Clock },
        ],
        filters: [
            { label: 'All Classes', options: CLASSES },
            { label: 'All Sections', options: SECTIONS },
            { label: 'All Status', options: ['Present', 'Absent', 'Late', 'Half Day'] },
        ],
        columns: [
            { key: 'roll', label: 'Roll' },
            { key: 'admission', label: 'Admission No' },
            { key: 'name', label: 'Student' },
            { key: 'class', label: 'Class' },
            { key: 'status', label: 'Status', badge: { Present: 'green', Absent: 'red', Late: 'amber', 'Half Day': 'blue' } },
        ],
        rows: [
            { id: 1, roll: 1, admission: 'ADM-2026-001', name: 'Aarav Sharma', class: 'Grade 8-A', status: 'Present' },
            { id: 2, roll: 2, admission: 'ADM-2026-002', name: 'Diya Patel', class: 'Grade 8-A', status: 'Present' },
            { id: 3, roll: 3, admission: 'ADM-2026-003', name: 'Rohan Verma', class: 'Grade 8-A', status: 'Late' },
            { id: 4, roll: 4, admission: 'ADM-2026-004', name: 'Ananya Iyer', class: 'Grade 8-A', status: 'Absent' },
            { id: 5, roll: 5, admission: 'ADM-2026-005', name: 'Vihaan Singh', class: 'Grade 8-A', status: 'Half Day' },
        ],
    }),
    '/attendance/teachers': list({
        title: 'Teacher Attendance', subtitle: 'Daily staff attendance register',
        stats: [
            { label: 'Present', value: '78', icon: CalendarCheck },
            { label: 'Absent', value: '4', icon: CalendarOff },
            { label: 'Late', value: '6', icon: Clock },
        ],
        filters: [
            { label: 'All Departments', options: DEPTS },
        ],
        columns: [
            { key: 'id', label: 'Teacher ID' },
            { key: 'name', label: 'Name' },
            { key: 'dept', label: 'Department' },
            { key: 'checkin', label: 'Check-in' },
            { key: 'status', label: 'Status', badge: { Present: 'green', Absent: 'red', Late: 'amber', Leave: 'blue' } },
        ],
        rows: [
            { id: 'TCH-001', name: 'Mrs. Anita Desai', dept: 'Mathematics', checkin: '08:02', status: 'Present' },
            { id: 'TCH-002', name: 'Mr. Vikram Joshi', dept: 'Science', checkin: '08:15', status: 'Late' },
            { id: 'TCH-003', name: 'Ms. Priya Nair', dept: 'English', checkin: '—', status: 'Leave' },
            { id: 'TCH-004', name: 'Mr. Arvind Menon', dept: 'Computer Science', checkin: '07:58', status: 'Present' },
        ],
    }),
    '/attendance/reports': list({
        title: 'Attendance Reports', subtitle: 'Monthly and class-wise attendance summaries',
        stats: [
            { label: 'School Avg. Attendance', value: '91.4%', icon: TrendingUp },
            { label: 'Lowest Class', value: 'Grade 10-B (84%)', icon: AlertCircle },
            { label: 'Highest Class', value: 'Grade 5-A (97%)', icon: Award },
        ],
        filters: [
            { label: 'All Months', options: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] },
            { label: 'All Classes', options: CLASSES },
        ],
        columns: [
            { key: 'class', label: 'Class' },
            { key: 'section', label: 'Section' },
            { key: 'workingDays', label: 'Working Days' },
            { key: 'present', label: 'Present' },
            { key: 'absent', label: 'Absent' },
            { key: 'percentage', label: 'Attendance %' },
        ],
        rows: [
            { id: 1, class: 'Grade 8', section: 'A', workingDays: 22, present: 652, absent: 28, percentage: '95.9%' },
            { id: 2, class: 'Grade 8', section: 'B', workingDays: 22, present: 618, absent: 42, percentage: '93.7%' },
            { id: 3, class: 'Grade 10', section: 'B', workingDays: 22, present: 540, absent: 104, percentage: '84.0%' },
            { id: 4, class: 'Grade 5', section: 'A', workingDays: 22, present: 700, absent: 20, percentage: '97.2%' },
        ],
    }),

    // ---------------- FEES ----------------
    '/fees/structure': list({
        title: 'Fee Structure', subtitle: 'Class-wise fee setup per term',
        actionLabel: 'Add Fee Structure',
        stats: [
            { label: 'Fee Heads', value: '12', icon: Layers },
            { label: 'Classes Covered', value: '15', icon: BookOpen },
            { label: 'Avg. Annual Fee', value: '₹42,500', icon: Wallet },
        ],
        filters: [
            { label: 'All Classes', options: CLASSES },
            { label: 'All Terms', options: TERMS },
        ],
        columns: [
            { key: 'class', label: 'Class' },
            { key: 'term', label: 'Term' },
            { key: 'tuition', label: 'Tuition' },
            { key: 'transport', label: 'Transport' },
            { key: 'activity', label: 'Activity' },
            { key: 'total', label: 'Total' },
        ],
        rows: [
            { id: 1, class: 'Grade 1', term: 'Term 1', tuition: '₹8,000', transport: '₹2,500', activity: '₹1,500', total: '₹12,000' },
            { id: 2, class: 'Grade 5', term: 'Term 1', tuition: '₹10,000', transport: '₹2,500', activity: '₹2,000', total: '₹14,500' },
            { id: 3, class: 'Grade 8', term: 'Term 1', tuition: '₹12,000', transport: '₹3,000', activity: '₹2,500', total: '₹17,500' },
            { id: 4, class: 'Grade 10', term: 'Term 1', tuition: '₹14,000', transport: '₹3,000', activity: '₹3,000', total: '₹20,000' },
        ],
    }),
    '/fees/collection': list({
        title: 'Fee Collection', subtitle: 'Collect fee payments from students',
        actionLabel: 'Collect Fee',
        stats: [
            { label: 'Collected This Month', value: '₹18.4L', icon: Banknote },
            { label: 'Transactions Today', value: '46', icon: Receipt },
            { label: 'Collection Target', value: '72%', icon: TrendingUp },
        ],
        filters: [
            { label: 'All Classes', options: CLASSES },
            { label: 'All Payment Modes', options: ['Cash', 'UPI', 'Card', 'Cheque', 'Bank Transfer'] },
        ],
        columns: [
            { key: 'receipt', label: 'Receipt No' },
            { key: 'student', label: 'Student' },
            { key: 'class', label: 'Class' },
            { key: 'feeHead', label: 'Fee Head' },
            { key: 'amount', label: 'Amount' },
            { key: 'mode', label: 'Mode' },
            { key: 'date', label: 'Date' },
        ],
        rows: [
            { id: 1, receipt: 'RCP-1042', student: 'Aarav Sharma', class: 'Grade 8-A', feeHead: 'Tuition – Term 3', amount: '₹6,000', mode: 'UPI', date: '2026-12-18' },
            { id: 2, receipt: 'RCP-1041', student: 'Diya Patel', class: 'Grade 8-A', feeHead: 'Transport – Term 3', amount: '₹1,500', mode: 'Cash', date: '2026-12-18' },
            { id: 3, receipt: 'RCP-1040', student: 'Rohan Verma', class: 'Grade 10-A', feeHead: 'Tuition – Term 3', amount: '₹7,000', mode: 'Card', date: '2026-12-17' },
            { id: 4, receipt: 'RCP-1039', student: 'Ananya Iyer', class: 'Grade 5-C', feeHead: 'Activity – Term 3', amount: '₹1,000', mode: 'Cheque', date: '2026-12-17' },
        ],
    }),
    '/fees/payments': list({
        title: 'Fee Payments', subtitle: 'All recorded fee transactions',
        stats: [
            { label: 'Total Payments', value: '3,842', icon: Receipt },
            { label: 'This Month', value: '₹18.4L', icon: Banknote },
            { label: 'Avg. Payment', value: '₹4,790', icon: TrendingUp },
        ],
        filters: [
            { label: 'All Classes', options: CLASSES },
            { label: 'All Modes', options: ['Cash', 'UPI', 'Card', 'Cheque', 'Bank Transfer'] },
        ],
        columns: [
            { key: 'receipt', label: 'Receipt No' },
            { key: 'student', label: 'Student' },
            { key: 'feeHead', label: 'Fee Head' },
            { key: 'amount', label: 'Amount' },
            { key: 'mode', label: 'Mode' },
            { key: 'date', label: 'Date' },
            { key: 'status', label: 'Status', badge: { Completed: 'green', Pending: 'amber', Refunded: 'slate' } },
        ],
        rows: [
            { id: 1, receipt: 'RCP-1042', student: 'Aarav Sharma', feeHead: 'Tuition – Term 3', amount: '₹6,000', mode: 'UPI', date: '2026-12-18', status: 'Completed' },
            { id: 2, receipt: 'RCP-1041', student: 'Diya Patel', feeHead: 'Transport – Term 3', amount: '₹1,500', mode: 'Cash', date: '2026-12-18', status: 'Completed' },
            { id: 3, receipt: 'RCP-1038', student: 'Kabir Singh', feeHead: 'Tuition – Term 3', amount: '₹7,500', mode: 'Bank Transfer', date: '2026-12-16', status: 'Pending' },
            { id: 4, receipt: 'RCP-1030', student: 'Meera Nair', feeHead: 'Lab Fee', amount: '₹2,000', mode: 'Card', date: '2026-12-12', status: 'Refunded' },
        ],
    }),
    '/fees/outstanding': list({
        title: 'Outstanding Fees', subtitle: 'Pending and overdue fee balances',
        stats: [
            { label: 'Total Outstanding', value: '₹24.6L', icon: AlertCircle },
            { label: 'Students with Dues', value: '342', icon: Users },
            { label: 'Overdue (>30 days)', value: '₹9.1L', icon: CalendarOff },
        ],
        filters: [
            { label: 'All Classes', options: CLASSES },
            { label: 'Overdue Only', options: ['Yes', 'No'] },
        ],
        columns: [
            { key: 'admission', label: 'Admission No' },
            { key: 'student', label: 'Student' },
            { key: 'class', label: 'Class' },
            { key: 'due', label: 'Amount Due' },
            { key: 'dueDate', label: 'Due Date' },
            { key: 'status', label: 'Status', badge: { Overdue: 'red', Pending: 'amber', Partial: 'blue' } },
        ],
        rows: [
            { id: 1, admission: 'ADM-2026-004', student: 'Ananya Iyer', class: 'Grade 5-C', due: '₹8,500', dueDate: '2026-10-15', status: 'Overdue' },
            { id: 2, admission: 'ADM-2026-007', student: 'Advait Rao', class: 'Grade 9-B', due: '₹12,000', dueDate: '2026-11-30', status: 'Overdue' },
            { id: 3, admission: 'ADM-2026-009', student: 'Myra Joshi', class: 'Grade 3-A', due: '₹4,200', dueDate: '2026-12-20', status: 'Pending' },
            { id: 4, admission: 'ADM-2026-012', student: 'Reyansh Gupta', class: 'Grade 7-A', due: '₹6,800', dueDate: '2026-12-25', status: 'Partial' },
        ],
    }),
    '/fees/receipts': list({
        title: 'Fee Receipts', subtitle: 'Generated fee payment receipts',
        stats: [
            { label: 'Receipts Generated', value: '3,842', icon: Receipt },
            { label: 'This Month', value: '46', icon: FileText },
        ],
        filters: [
            { label: 'All Classes', options: CLASSES },
        ],
        columns: [
            { key: 'receipt', label: 'Receipt No' },
            { key: 'student', label: 'Student' },
            { key: 'amount', label: 'Amount' },
            { key: 'mode', label: 'Mode' },
            { key: 'date', label: 'Date' },
            { key: 'status', label: 'Status', badge: { Generated: 'green', Printed: 'blue', Cancelled: 'red' } },
        ],
        rows: [
            { id: 1, receipt: 'RCP-1042', student: 'Aarav Sharma', amount: '₹6,000', mode: 'UPI', date: '2026-12-18', status: 'Generated' },
            { id: 2, receipt: 'RCP-1041', student: 'Diya Patel', amount: '₹1,500', mode: 'Cash', date: '2026-12-18', status: 'Printed' },
            { id: 3, receipt: 'RCP-1040', student: 'Rohan Verma', amount: '₹7,000', mode: 'Card', date: '2026-12-17', status: 'Generated' },
        ],
    }),

    // ---------------- EXAMINATIONS ----------------
    '/examinations/types': list({
        title: 'Exam Types', subtitle: 'Types of examinations conducted',
        actionLabel: 'Add Exam Type',
        stats: [
            { label: 'Exam Types', value: '6', icon: ClipboardList },
            { label: 'Upcoming Exams', value: '3', icon: CalendarDays },
        ],
        columns: [
            { key: 'name', label: 'Exam Type' },
            { key: 'classes', label: 'Classes' },
            { key: 'weightage', label: 'Weightage' },
            { key: 'status', label: 'Status', badge: { Active: 'green', Scheduled: 'blue', Completed: 'slate' } },
        ],
        rows: [
            { id: 1, name: 'Unit Test 1', classes: 'All classes', weightage: '10%', status: 'Completed' },
            { id: 2, name: 'Half Yearly', classes: 'All classes', weightage: '30%', status: 'Completed' },
            { id: 3, name: 'Unit Test 2', classes: 'All classes', weightage: '10%', status: 'Scheduled' },
            { id: 4, name: 'Annual Examination', classes: 'All classes', weightage: '50%', status: 'Scheduled' },
        ],
    }),
    '/examinations/schedule': list({
        title: 'Exam Schedule', subtitle: 'Dates and subjects for upcoming exams',
        actionLabel: 'Add Exam',
        stats: [
            { label: 'Upcoming Exams', value: '3', icon: CalendarDays },
            { label: 'Classes Appearing', value: '15', icon: Layers },
        ],
        filters: [
            { label: 'All Classes', options: CLASSES },
            { label: 'All Subjects', options: ['Mathematics', 'Science', 'English', 'Social Studies', 'Hindi', 'Computer Science'] },
        ],
        columns: [
            { key: 'exam', label: 'Exam' },
            { key: 'class', label: 'Class' },
            { key: 'subject', label: 'Subject' },
            { key: 'date', label: 'Date' },
            { key: 'time', label: 'Time' },
            { key: 'maxMarks', label: 'Max Marks' },
        ],
        rows: [
            { id: 1, exam: 'Unit Test 2', class: 'Grade 8-A', subject: 'Mathematics', date: '2026-12-22', time: '09:00 AM', maxMarks: 25 },
            { id: 2, exam: 'Unit Test 2', class: 'Grade 8-A', subject: 'Science', date: '2026-12-23', time: '09:00 AM', maxMarks: 25 },
            { id: 3, exam: 'Unit Test 2', class: 'Grade 8-A', subject: 'English', date: '2026-12-24', time: '09:00 AM', maxMarks: 25 },
            { id: 4, exam: 'Unit Test 2', class: 'Grade 10-A', subject: 'Mathematics', date: '2026-12-26', time: '10:00 AM', maxMarks: 80 },
        ],
    }),
    '/examinations/marks': list({
        title: 'Marks Entry', subtitle: 'Enter subject-wise marks for students',
        stats: [
            { label: 'Pending Entry', value: '12 exams', icon: Clock },
            { label: 'Completed', value: '48 exams', icon: Award },
        ],
        filters: [
            { label: 'All Exams', options: ['Unit Test 2', 'Half Yearly', 'Annual Examination'] },
            { label: 'All Classes', options: CLASSES },
        ],
        columns: [
            { key: 'roll', label: 'Roll' },
            { key: 'name', label: 'Student' },
            { key: 'max', label: 'Max' },
            { key: 'marks', label: 'Marks', editable: true, inputType: 'number' },
            { key: 'grade', label: 'Grade' },
        ],
        rows: [
            { id: 1, roll: 1, name: 'Aarav Sharma', max: 25, marks: 21, grade: 'A' },
            { id: 2, roll: 2, name: 'Diya Patel', max: 25, marks: 23, grade: 'A+' },
            { id: 3, roll: 3, name: 'Rohan Verma', max: 25, marks: 18, grade: 'B+' },
            { id: 4, roll: 4, name: 'Ananya Iyer', max: 25, marks: 20, grade: 'A' },
            { id: 5, roll: 5, name: 'Vihaan Singh', max: 25, marks: 16, grade: 'B' },
        ],
        total: 30,
    }),
    '/examinations/results': list({
        title: 'Results', subtitle: 'Computed exam results and rankings',
        stats: [
            { label: 'Pass Percentage', value: '94.2%', icon: TrendingUp },
            { label: 'Topper', value: 'Diya Patel (98%)', icon: Award },
        ],
        filters: [
            { label: 'All Exams', options: ['Unit Test 2', 'Half Yearly', 'Annual Examination'] },
            { label: 'All Classes', options: CLASSES },
        ],
        columns: [
            { key: 'rank', label: 'Rank' },
            { key: 'roll', label: 'Roll' },
            { key: 'name', label: 'Student' },
            { key: 'total', label: 'Total Marks' },
            { key: 'percentage', label: 'Percentage' },
            { key: 'grade', label: 'Grade', badge: { A: 'green', 'A+': 'green', B: 'blue', 'B+': 'blue', C: 'amber' } },
        ],
        rows: [
            { id: 1, rank: 1, roll: 2, name: 'Diya Patel', total: '245/250', percentage: '98%', grade: 'A+' },
            { id: 2, rank: 2, roll: 1, name: 'Aarav Sharma', total: '238/250', percentage: '95.2%', grade: 'A' },
            { id: 3, rank: 3, roll: 4, name: 'Ananya Iyer', total: '231/250', percentage: '92.4%', grade: 'A' },
            { id: 4, rank: 4, roll: 3, name: 'Rohan Verma', total: '224/250', percentage: '89.6%', grade: 'B+' },
        ],
    }),
    '/examinations/report-cards': list({
        title: 'Report Cards', subtitle: 'Generate and print student report cards',
        actionLabel: 'Generate Report Cards',
        stats: [
            { label: 'Generated', value: '1,248', icon: FileText },
            { label: 'Pending', value: '0', icon: Clock },
        ],
        filters: [
            { label: 'All Exams', options: ['Unit Test 2', 'Half Yearly', 'Annual Examination'] },
            { label: 'All Classes', options: CLASSES },
        ],
        columns: [
            { key: 'student', label: 'Student' },
            { key: 'class', label: 'Class' },
            { key: 'exam', label: 'Exam' },
            { key: 'percentage', label: 'Percentage' },
            { key: 'grade', label: 'Grade' },
            { key: 'status', label: 'Status', badge: { Generated: 'green', Printed: 'blue' } },
        ],
        rows: [
            { id: 1, student: 'Diya Patel', class: 'Grade 8-A', exam: 'Half Yearly', percentage: '96.4%', grade: 'A+', status: 'Printed' },
            { id: 2, student: 'Aarav Sharma', class: 'Grade 8-A', exam: 'Half Yearly', percentage: '94.1%', grade: 'A', status: 'Generated' },
            { id: 3, student: 'Rohan Verma', class: 'Grade 10-A', exam: 'Half Yearly', percentage: '88.2%', grade: 'B+', status: 'Generated' },
        ],
    }),

    // ---------------- PARENTS ----------------
    '/parents': list({
        title: 'Parent Directory', subtitle: 'Parent and guardian records',
        actionLabel: 'Add Parent',
        stats: [
            { label: 'Total Parents', value: '1,102', icon: HeartHandshake },
            { label: 'With Multiple Children', value: '186', icon: Users },
            { label: 'Active Contacts', value: '94%', icon: TrendingUp },
        ],
        filters: [
            { label: 'All Classes', options: CLASSES },
        ],
        columns: [
            { key: 'name', label: 'Parent Name' },
            { key: 'phone', label: 'Phone' },
            { key: 'email', label: 'Email' },
            { key: 'children', label: 'Children' },
            { key: 'occupation', label: 'Occupation' },
        ],
        rows: [
            { id: 1, name: 'Rajesh Sharma', phone: '98765 43210', email: 'rajesh.sharma@email.com', children: 'Aarav (Gr 8)', occupation: 'Engineer' },
            { id: 2, name: 'Sunita Patel', phone: '98765 43211', email: 'sunita.patel@email.com', children: 'Diya (Gr 7)', occupation: 'Doctor' },
            { id: 3, name: 'Vikram Verma', phone: '98765 43212', email: 'vikram.verma@email.com', children: 'Rohan (Gr 10)', occupation: 'Business' },
            { id: 4, name: 'Meena Iyer', phone: '98765 43213', email: 'meena.iyer@email.com', children: 'Ananya (Gr 5), Arjun (Gr 2)', occupation: 'Teacher' },
        ],
    }),
    '/parents/details': list({
        title: 'Parent Details', subtitle: 'Detailed parent profiles and linked children',
        stats: [
            { label: 'Total Parents', value: '1,102', icon: HeartHandshake },
            { label: 'Verified', value: '1,048', icon: ShieldCheck },
        ],
        columns: [
            { key: 'name', label: 'Parent' },
            { key: 'relation', label: 'Relation' },
            { key: 'student', label: 'Student' },
            { key: 'class', label: 'Class' },
            { key: 'phone', label: 'Phone' },
        ],
        rows: [
            { id: 1, name: 'Rajesh Sharma', relation: 'Father', student: 'Aarav Sharma', class: 'Grade 8-A', phone: '98765 43210' },
            { id: 2, name: 'Kavita Sharma', relation: 'Mother', student: 'Aarav Sharma', class: 'Grade 8-A', phone: '98765 43216' },
            { id: 3, name: 'Sunita Patel', relation: 'Mother', student: 'Diya Patel', class: 'Grade 8-A', phone: '98765 43211' },
            { id: 4, name: 'Meena Iyer', relation: 'Mother', student: 'Ananya Iyer', class: 'Grade 5-C', phone: '98765 43213' },
        ],
    }),
    '/parents/communication': list({
        title: 'Parent Communication', subtitle: 'Messages and notices sent to parents',
        actionLabel: 'New Message',
        stats: [
            { label: 'Messages Sent', value: '486', icon: MessageSquare },
            { label: 'Delivery Rate', value: '96%', icon: TrendingUp },
        ],
        filters: [
            { label: 'All Classes', options: CLASSES },
            { label: 'All Channels', options: ['SMS', 'Email', 'App Notification', 'WhatsApp'] },
        ],
        columns: [
            { key: 'subject', label: 'Subject' },
            { key: 'audience', label: 'Audience' },
            { key: 'channel', label: 'Channel' },
            { key: 'sent', label: 'Sent On' },
            { key: 'status', label: 'Status', badge: { Sent: 'green', Scheduled: 'blue', Failed: 'red' } },
        ],
        rows: [
            { id: 1, subject: 'Term 3 fee reminder', audience: 'All parents', channel: 'SMS', sent: '2026-12-15', status: 'Sent' },
            { id: 2, subject: 'Annual day rehearsal notice', audience: 'Grade 8–10 parents', channel: 'App Notification', sent: '2026-12-17', status: 'Sent' },
            { id: 3, subject: 'Unit Test 2 schedule', audience: 'All parents', channel: 'Email', sent: '2026-12-20', status: 'Scheduled' },
        ],
    }),

    // ---------------- TRANSPORT ----------------
    '/transport/vehicles': list({
        title: 'Vehicles', subtitle: 'School transport fleet',
        actionLabel: 'Add Vehicle',
        stats: [
            { label: 'Total Vehicles', value: '24', icon: Car },
            { label: 'Active Routes', value: '18', icon: Route },
            { label: 'Under Maintenance', value: '2', icon: AlertCircle },
        ],
        columns: [
            { key: 'number', label: 'Vehicle No' },
            { key: 'model', label: 'Model' },
            { key: 'capacity', label: 'Capacity' },
            { key: 'driver', label: 'Driver' },
            { key: 'status', label: 'Status', badge: { Active: 'green', Maintenance: 'amber', Inactive: 'slate' } },
        ],
        rows: [
            { id: 1, number: 'MH-12-AB-1234', model: 'Tata Winger', capacity: 13, driver: 'Ramesh Yadav', status: 'Active' },
            { id: 2, number: 'MH-12-CD-5678', model: 'Force Traveller', capacity: 17, driver: 'Suresh Kumar', status: 'Active' },
            { id: 3, number: 'MH-14-EF-9012', model: 'Ashok Leyland', capacity: 32, driver: 'Mahesh Singh', status: 'Maintenance' },
            { id: 4, number: 'MH-12-GH-3456', model: 'Tata Marcopolo', capacity: 40, driver: 'Dinesh Patel', status: 'Active' },
        ],
    }),
    '/transport/drivers': list({
        title: 'Drivers', subtitle: 'Transport drivers and helpers',
        actionLabel: 'Add Driver',
        stats: [
            { label: 'Total Drivers', value: '24', icon: UserRound },
            { label: 'On Duty Today', value: '21', icon: CalendarCheck },
            { label: 'License Expiring', value: '3', icon: AlertCircle },
        ],
        columns: [
            { key: 'name', label: 'Name' },
            { key: 'phone', label: 'Phone' },
            { key: 'license', label: 'License No' },
            { key: 'vehicle', label: 'Assigned Vehicle' },
            { key: 'experience', label: 'Experience' },
            { key: 'status', label: 'Status', badge: { Active: 'green', Leave: 'amber', Inactive: 'slate' } },
        ],
        rows: [
            { id: 1, name: 'Ramesh Yadav', phone: '98220 33301', license: 'MH1220110034567', vehicle: 'MH-12-AB-1234', experience: '12 yrs', status: 'Active' },
            { id: 2, name: 'Suresh Kumar', phone: '98220 33302', license: 'MH1220090012345', vehicle: 'MH-12-CD-5678', experience: '9 yrs', status: 'Active' },
            { id: 3, name: 'Mahesh Singh', phone: '98220 33303', license: 'MH1220080078901', vehicle: 'MH-14-EF-9012', experience: '15 yrs', status: 'Leave' },
        ],
    }),
    '/transport/routes': list({
        title: 'Routes', subtitle: 'Transport routes and stops',
        actionLabel: 'Add Route',
        stats: [
            { label: 'Total Routes', value: '18', icon: Route },
            { label: 'Students Using Transport', value: '486', icon: Users },
        ],
        columns: [
            { key: 'name', label: 'Route' },
            { key: 'vehicle', label: 'Vehicle' },
            { key: 'stops', label: 'Stops' },
            { key: 'students', label: 'Students' },
            { key: 'distance', label: 'Distance' },
        ],
        rows: [
            { id: 1, name: 'Route 1 – Andheri West', vehicle: 'MH-12-AB-1234', stops: 12, students: 28, distance: '14 km' },
            { id: 2, name: 'Route 2 – Bandra East', vehicle: 'MH-12-CD-5678', stops: 15, students: 32, distance: '18 km' },
            { id: 3, name: 'Route 5 – Juhu', vehicle: 'MH-12-GH-3456', stops: 10, students: 36, distance: '11 km' },
            { id: 4, name: 'Route 8 – Versova', vehicle: 'MH-14-EF-9012', stops: 9, students: 24, distance: '9 km' },
        ],
    }),
    '/transport/allocation': list({
        title: 'Student Transport Allocation', subtitle: 'Assign students to routes and vehicles',
        actionLabel: 'Allocate Student',
        stats: [
            { label: 'Allocated Students', value: '486', icon: Users },
            { label: 'Unallocated', value: '24', icon: AlertCircle },
        ],
        filters: [
            { label: 'All Routes', options: ['Route 1 – Andheri West', 'Route 2 – Bandra East', 'Route 5 – Juhu', 'Route 8 – Versova'] },
        ],
        columns: [
            { key: 'admission', label: 'Admission No' },
            { key: 'student', label: 'Student' },
            { key: 'class', label: 'Class' },
            { key: 'route', label: 'Route' },
            { key: 'stop', label: 'Pickup Stop' },
            { key: 'fee', label: 'Monthly Fee' },
        ],
        rows: [
            { id: 1, admission: 'ADM-2026-001', student: 'Aarav Sharma', class: 'Grade 8-A', route: 'Route 1', stop: 'Andheri Station', fee: '₹2,500' },
            { id: 2, admission: 'ADM-2026-002', student: 'Diya Patel', class: 'Grade 8-A', route: 'Route 2', stop: 'Bandra Fort', fee: '₹2,800' },
            { id: 3, admission: 'ADM-2026-003', student: 'Rohan Verma', class: 'Grade 10-A', route: 'Route 5', stop: 'Juhu Circle', fee: '₹2,200' },
        ],
    }),

    // ---------------- LIBRARY ----------------
    '/library/books': list({
        title: 'Books', subtitle: 'Library book inventory',
        actionLabel: 'Add Book',
        stats: [
            { label: 'Total Books', value: '4,820', icon: Library },
            { label: 'Issued', value: '612', icon: PackageOpen },
            { label: 'Available', value: '4,208', icon: BookMarked },
        ],
        filters: [
            { label: 'All Categories', options: ['Fiction', 'Science', 'Mathematics', 'History', 'Reference', 'Comics'] },
            { label: 'Availability', options: ['Available', 'Issued'] },
        ],
        columns: [
            { key: 'isbn', label: 'ISBN' },
            { key: 'title', label: 'Title' },
            { key: 'author', label: 'Author' },
            { key: 'category', label: 'Category' },
            { key: 'copies', label: 'Copies' },
            { key: 'status', label: 'Status', badge: { Available: 'green', Issued: 'amber', Lost: 'red' } },
        ],
        rows: [
            { id: 1, isbn: '978-81-291-0001', title: 'The Story of My Experiments', author: 'M.K. Gandhi', category: 'Biography', copies: 4, status: 'Available' },
            { id: 2, isbn: '978-93-5000-112', title: 'Wings of Fire', author: 'A.P.J. Abdul Kalam', category: 'Biography', copies: 6, status: 'Issued' },
            { id: 3, isbn: '978-81-291-2233', title: 'The Science of Life', author: 'H.G. Wells', category: 'Science', copies: 3, status: 'Available' },
            { id: 4, isbn: '978-93-5118-445', title: 'Algebra Made Easy', author: 'Hall & Knight', category: 'Mathematics', copies: 10, status: 'Available' },
        ],
    }),
    '/library/categories': list({
        title: 'Book Categories', subtitle: 'Library classification categories',
        actionLabel: 'Add Category',
        stats: [
            { label: 'Total Categories', value: '12', icon: Tag },
            { label: 'Total Books', value: '4,820', icon: Library },
        ],
        columns: [
            { key: 'name', label: 'Category' },
            { key: 'books', label: 'Books' },
            { key: 'issued', label: 'Currently Issued' },
        ],
        rows: [
            { id: 1, name: 'Fiction', books: 1240, issued: 148 },
            { id: 2, name: 'Science', books: 820, issued: 96 },
            { id: 3, name: 'Mathematics', books: 640, issued: 72 },
            { id: 4, name: 'History', books: 510, issued: 44 },
            { id: 5, name: 'Reference', books: 380, issued: 18 },
            { id: 6, name: 'Comics & Journals', books: 460, issued: 88 },
        ],
    }),
    '/library/issue': list({
        title: 'Issue Books', subtitle: 'Books currently issued to students',
        actionLabel: 'Issue Book',
        stats: [
            { label: 'Books Issued', value: '612', icon: PackageOpen },
            { label: 'Due This Week', value: '84', icon: Clock },
            { label: 'Overdue', value: '23', icon: AlertCircle },
        ],
        filters: [
            { label: 'All Classes', options: CLASSES },
        ],
        columns: [
            { key: 'book', label: 'Book' },
            { key: 'student', label: 'Student' },
            { key: 'class', label: 'Class' },
            { key: 'issued', label: 'Issued On' },
            { key: 'due', label: 'Due Date' },
            { key: 'status', label: 'Status', badge: { Issued: 'blue', Overdue: 'red', Returned: 'green' } },
        ],
        rows: [
            { id: 1, book: 'Wings of Fire', student: 'Aarav Sharma', class: 'Grade 8-A', issued: '2026-12-10', due: '2026-12-24', status: 'Issued' },
            { id: 2, book: 'Algebra Made Easy', student: 'Diya Patel', class: 'Grade 8-A', issued: '2026-12-05', due: '2026-12-19', status: 'Overdue' },
            { id: 3, book: 'The Science of Life', student: 'Rohan Verma', class: 'Grade 10-A', issued: '2026-12-15', due: '2026-12-29', status: 'Issued' },
        ],
    }),
    '/library/returns': list({
        title: 'Return Books', subtitle: 'Process book returns and fines',
        stats: [
            { label: 'Returned This Month', value: '486', icon: RotateCcw },
            { label: 'Fines Collected', value: '₹2,340', icon: Wallet },
        ],
        columns: [
            { key: 'book', label: 'Book' },
            { key: 'student', label: 'Student' },
            { key: 'issued', label: 'Issued On' },
            { key: 'returned', label: 'Returned On' },
            { key: 'fine', label: 'Fine' },
        ],
        rows: [
            { id: 1, book: 'The Story of My Experiments', student: 'Ananya Iyer', issued: '2026-11-28', returned: '2026-12-12', fine: '₹0' },
            { id: 2, book: 'Wings of Fire', student: 'Vihaan Singh', issued: '2026-12-01', returned: '2026-12-14', fine: '₹20' },
            { id: 3, book: 'History of India', student: 'Kabir Singh', issued: '2026-11-20', returned: '2026-12-04', fine: '₹60' },
        ],
    }),

    // ---------------- STAFF & HR ----------------
    '/staff': list({
        title: 'Staff Directory', subtitle: 'Non-teaching staff records',
        actionLabel: 'Add Staff',
        stats: [
            { label: 'Total Staff', value: '42', icon: UserCog },
            { label: 'Active', value: '40', icon: Users },
            { label: 'On Leave', value: '2', icon: CalendarOff },
        ],
        filters: [
            { label: 'All Departments', options: ['Administration', 'Accounts', 'Transport', 'Library', 'Security', 'Maintenance', 'IT'] },
        ],
        columns: [
            { key: 'id', label: 'Staff ID' },
            { key: 'name', label: 'Name' },
            { key: 'dept', label: 'Department' },
            { key: 'designation', label: 'Designation' },
            { key: 'phone', label: 'Phone' },
            { key: 'joined', label: 'Joined' },
            { key: 'status', label: 'Status', badge: { Active: 'green', 'On Leave': 'amber', Resigned: 'slate' } },
        ],
        rows: [
            { id: 'STF-001', name: 'Mr. Suresh Kulkarni', dept: 'Administration', designation: 'Office Manager', phone: '98220 44401', joined: '2017-03-01', status: 'Active' },
            { id: 'STF-002', name: 'Mrs. Lata Sharma', dept: 'Accounts', designation: 'Accountant', phone: '98220 44402', joined: '2019-08-15', status: 'Active' },
            { id: 'STF-003', name: 'Mr. Imran Sheikh', dept: 'Transport', designation: 'Transport Manager', phone: '98220 44403', joined: '2020-01-10', status: 'On Leave' },
            { id: 'STF-004', name: 'Ms. Neha Gupta', dept: 'Library', designation: 'Librarian', phone: '98220 44404', joined: '2021-06-20', status: 'Active' },
            { id: 'STF-005', name: 'Mr. Prakash Jadhav', dept: 'Security', designation: 'Security Head', phone: '98220 44405', joined: '2018-11-05', status: 'Active' },
        ],
    }),
    '/staff/departments': list({
        title: 'Staff Departments', subtitle: 'Non-teaching departments',
        actionLabel: 'Add Department',
        stats: [
            { label: 'Total Departments', value: '7', icon: Building2 },
            { label: 'Total Staff', value: '42', icon: Users },
        ],
        columns: [
            { key: 'name', label: 'Department' },
            { key: 'head', label: 'Head' },
            { key: 'staff', label: 'Staff Count' },
        ],
        rows: [
            { id: 1, name: 'Administration', head: 'Mr. Suresh Kulkarni', staff: 8 },
            { id: 2, name: 'Accounts', head: 'Mrs. Lata Sharma', staff: 4 },
            { id: 3, name: 'Transport', head: 'Mr. Imran Sheikh', staff: 6 },
            { id: 4, name: 'Library', head: 'Ms. Neha Gupta', staff: 3 },
            { id: 5, name: 'Security', head: 'Mr. Prakash Jadhav', staff: 12 },
            { id: 6, name: 'Maintenance', head: 'Mr. Ravi Patil', staff: 7 },
            { id: 7, name: 'IT', head: 'Mr. Sameer Khan', staff: 2 },
        ],
    }),
    '/staff/leave': list({
        title: 'Leave Management', subtitle: 'Staff leave requests and approvals',
        stats: [
            { label: 'Pending Requests', value: '7', icon: Clock },
            { label: 'Approved This Month', value: '18', icon: Award },
            { label: 'On Leave Today', value: '2', icon: CalendarOff },
        ],
        filters: [
            { label: 'All Types', options: ['Casual Leave', 'Sick Leave', 'Earned Leave', 'Maternity', 'Unpaid'] },
            { label: 'All Status', options: ['Pending', 'Approved', 'Rejected'] },
        ],
        columns: [
            { key: 'name', label: 'Staff Member' },
            { key: 'type', label: 'Leave Type' },
            { key: 'from', label: 'From' },
            { key: 'to', label: 'To' },
            { key: 'days', label: 'Days' },
            { key: 'status', label: 'Status', badge: { Pending: 'amber', Approved: 'green', Rejected: 'red' } },
        ],
        rows: [
            { id: 1, name: 'Mr. Imran Sheikh', type: 'Earned Leave', from: '2026-12-20', to: '2026-12-27', days: 8, status: 'Approved' },
            { id: 2, name: 'Mrs. Lata Sharma', type: 'Casual Leave', from: '2026-12-22', to: '2026-12-23', days: 2, status: 'Pending' },
            { id: 3, name: 'Mr. Ravi Patil', type: 'Sick Leave', from: '2026-12-18', to: '2026-12-19', days: 2, status: 'Approved' },
            { id: 4, name: 'Ms. Neha Gupta', type: 'Casual Leave', from: '2026-12-28', to: '2026-12-29', days: 2, status: 'Pending' },
        ],
    }),
    '/staff/payroll': list({
        title: 'Payroll', subtitle: 'Staff salary records and payouts',
        actionLabel: 'Run Payroll',
        stats: [
            { label: 'Monthly Payroll', value: '₹8.6L', icon: Banknote },
            { label: 'Staff Paid', value: '42', icon: Users },
            { label: 'Pending Payouts', value: '₹0', icon: Receipt },
        ],
        filters: [
            { label: 'All Months', options: ['December 2026', 'November 2026', 'October 2026'] },
            { label: 'All Departments', options: ['Administration', 'Accounts', 'Transport', 'Library', 'Security', 'Maintenance', 'IT'] },
        ],
        columns: [
            { key: 'name', label: 'Staff Member' },
            { key: 'dept', label: 'Department' },
            { key: 'month', label: 'Month' },
            { key: 'gross', label: 'Gross Salary' },
            { key: 'deductions', label: 'Deductions' },
            { key: 'net', label: 'Net Pay' },
            { key: 'status', label: 'Status', badge: { Paid: 'green', Pending: 'amber' } },
        ],
        rows: [
            { id: 1, name: 'Mr. Suresh Kulkarni', dept: 'Administration', month: 'Dec 2026', gross: '₹65,000', deductions: '₹8,125', net: '₹56,875', status: 'Paid' },
            { id: 2, name: 'Mrs. Lata Sharma', dept: 'Accounts', month: 'Dec 2026', gross: '₹42,000', deductions: '₹5,250', net: '₹36,750', status: 'Pending' },
            { id: 3, name: 'Mr. Imran Sheikh', dept: 'Transport', month: 'Dec 2026', gross: '₹38,000', deductions: '₹4,750', net: '₹33,250', status: 'Pending' },
        ],
    }),

    // ---------------- REPORTS ----------------
    '/reports/students': list({
        title: 'Student Reports', subtitle: 'Enrollment, demographics and academic reports',
        stats: [
            { label: 'Total Students', value: '1,248', icon: Users },
            { label: 'Growth YoY', value: '+6.2%', icon: TrendingUp },
            { label: 'Avg. Class Size', value: '24', icon: Layers },
        ],
        filters: [
            { label: 'All Classes', options: CLASSES },
            { label: 'All Sessions', options: ['2024-25', '2025-26', '2026-27'] },
        ],
        columns: [
            { key: 'class', label: 'Class' },
            { key: 'boys', label: 'Boys' },
            { key: 'girls', label: 'Girls' },
            { key: 'total', label: 'Total' },
            { key: 'growth', label: 'YoY Growth' },
        ],
        rows: CLASSES.slice(0, 8).map((c, i) => ({
            id: i + 1, class: c,
            boys: [62, 66, 70, 52, 55, 50, 54, 60][i],
            girls: [58, 62, 60, 48, 50, 44, 46, 54][i],
            total: [120, 128, 130, 100, 105, 94, 100, 114][i],
            growth: '+4.8%',
        })),
    }),
    '/reports/attendance': list({
        title: 'Attendance Reports', subtitle: 'School-wide attendance analytics',
        stats: [
            { label: 'Avg. Attendance', value: '91.4%', icon: TrendingUp },
            { label: 'Best Month', value: 'September (94.1%)', icon: Award },
            { label: 'Lowest Month', value: 'July (86.2%)', icon: AlertCircle },
        ],
        filters: [
            { label: 'All Months', options: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] },
        ],
        columns: [
            { key: 'month', label: 'Month' },
            { key: 'avg', label: 'Avg. Attendance' },
            { key: 'present', label: 'Present Days' },
            { key: 'absent', label: 'Absent Days' },
        ],
        rows: [
            { id: 1, month: 'July 2026', avg: '86.2%', present: '19,420', absent: '3,110' },
            { id: 2, month: 'August 2026', avg: '89.8%', present: '20,150', absent: '2,290' },
            { id: 3, month: 'September 2026', avg: '94.1%', present: '21,080', absent: '1,320' },
            { id: 4, month: 'October 2026', avg: '92.6%', present: '20,760', absent: '1,640' },
            { id: 5, month: 'November 2026', avg: '91.0%', present: '20,430', absent: '1,970' },
        ],
    }),
    '/reports/financial': list({
        title: 'Financial Reports', subtitle: 'Fee income, expenses and outstanding dues',
        stats: [
            { label: 'Collected (YTD)', value: '₹1.42Cr', icon: Banknote },
            { label: 'Outstanding', value: '₹24.6L', icon: AlertCircle },
            { label: 'Collection Rate', value: '85%', icon: TrendingUp },
        ],
        filters: [
            { label: 'All Sessions', options: ['2024-25', '2025-26', '2026-27'] },
        ],
        columns: [
            { key: 'month', label: 'Month' },
            { key: 'collected', label: 'Fees Collected' },
            { key: 'expenses', label: 'Expenses' },
            { key: 'net', label: 'Net' },
        ],
        rows: [
            { id: 1, month: 'August 2026', collected: '₹22.4L', expenses: '₹14.1L', net: '₹8.3L' },
            { id: 2, month: 'September 2026', collected: '₹24.8L', expenses: '₹15.6L', net: '₹9.2L' },
            { id: 3, month: 'October 2026', collected: '₹21.9L', expenses: '₹13.8L', net: '₹8.1L' },
            { id: 4, month: 'November 2026', collected: '₹19.6L', expenses: '₹14.9L', net: '₹4.7L' },
            { id: 5, month: 'December 2026', collected: '₹18.4L', expenses: '₹12.2L', net: '₹6.2L' },
        ],
    }),
    '/reports/academic': list({
        title: 'Academic Reports', subtitle: 'Exam performance and class-wise results',
        stats: [
            { label: 'School Average', value: '78.4%', icon: TrendingUp },
            { label: 'Pass Rate', value: '94.2%', icon: Award },
            { label: 'Distinction', value: '18.6%', icon: Award },
        ],
        filters: [
            { label: 'All Exams', options: ['Unit Test 1', 'Half Yearly', 'Unit Test 2'] },
            { label: 'All Classes', options: CLASSES },
        ],
        columns: [
            { key: 'class', label: 'Class' },
            { key: 'appeared', label: 'Appeared' },
            { key: 'passed', label: 'Passed' },
            { key: 'avg', label: 'Class Average' },
            { key: 'topper', label: 'Topper' },
        ],
        rows: [
            { id: 1, class: 'Grade 5-A', appeared: 96, passed: 96, avg: '84.2%', topper: 'Aadhya Shah' },
            { id: 2, class: 'Grade 8-A', appeared: 118, passed: 116, avg: '79.6%', topper: 'Diya Patel' },
            { id: 3, class: 'Grade 10-A', appeared: 94, passed: 90, avg: '74.8%', topper: 'Arnav Khanna' },
            { id: 4, class: 'Grade 12-A', appeared: 62, passed: 58, avg: '71.3%', topper: 'Ishaan Bose' },
        ],
    }),

    // ---------------- SETTINGS ----------------
    '/settings/profile': form({
        title: 'School Profile', subtitle: 'Basic school information and branding',
        fields: [
            { name: 'school_name', label: 'School Name', required: true },
            { name: 'affiliation', label: 'Affiliation / Board' },
            { name: 'established', label: 'Year Established', type: 'number' },
            { name: 'email', label: 'Email', type: 'email' },
            { name: 'phone', label: 'Phone', type: 'tel' },
            { name: 'website', label: 'Website' },
            { name: 'address', label: 'Address', type: 'textarea', span: 'full' },
            { name: 'city', label: 'City' },
            { name: 'state', label: 'State' },
            { name: 'pincode', label: 'Pincode' },
            { name: 'logo', label: 'School Logo', type: 'file', span: 'full' },
            { name: 'primary_color', label: 'Primary Brand Color', type: 'color' },
        ],
    }),
    '/settings/academic': form({
        title: 'Academic Settings', subtitle: 'Sessions, grading and academic year configuration',
        fields: [
            { name: 'current_session', label: 'Current Academic Session', type: 'select', options: ['2025-26', '2026-27', '2027-28'], required: true },
            { name: 'session_start', label: 'Session Start Date', type: 'date' },
            { name: 'session_end', label: 'Session End Date', type: 'date' },
            { name: 'grading_system', label: 'Grading System', type: 'select', options: ['Percentage', 'CGPA (10-point)', 'CGPA (4-point)', 'Letter Grades'] },
            { name: 'passing_marks', label: 'Passing Marks', type: 'number' },
            { name: 'attendance_threshold', label: 'Min. Attendance %', type: 'number' },
        ],
    }),
    '/settings/users': list({
        title: 'User Management', subtitle: 'System users and their roles',
        actionLabel: 'Add User',
        stats: [
            { label: 'Total Users', value: '14', icon: Users },
            { label: 'Active', value: '13', icon: ShieldCheck },
            { label: 'Roles', value: '8', icon: KeyRound },
        ],
        filters: [
            { label: 'All Roles', options: ['School Admin', 'Principal', 'Teacher', 'Accountant', 'Receptionist', 'Librarian', 'Transport Manager', 'Parent'] },
            { label: 'Status', options: ['Active', 'Inactive'] },
        ],
        columns: [
            { key: 'name', label: 'Name' },
            { key: 'username', label: 'Username' },
            { key: 'role', label: 'Role' },
            { key: 'lastLogin', label: 'Last Login' },
            { key: 'status', label: 'Status', badge: { Active: 'green', Inactive: 'slate' } },
        ],
        rows: [
            { id: 1, name: 'School Admin', username: 'admin', role: 'School Admin', lastLogin: '2026-12-18 09:12', status: 'Active' },
            { id: 2, name: 'Dr. Meena Kulkarni', username: 'principal', role: 'Principal', lastLogin: '2026-12-17 16:40', status: 'Active' },
            { id: 3, name: 'Mrs. Lata Sharma', username: 'accounts', role: 'Accountant', lastLogin: '2026-12-18 08:55', status: 'Active' },
            { id: 4, name: 'Ms. Neha Gupta', username: 'library', role: 'Librarian', lastLogin: '2026-12-16 11:20', status: 'Active' },
        ],
    }),
    '/settings/roles': list({
        title: 'Roles & Permissions', subtitle: 'Role-based access control configuration',
        actionLabel: 'Add Role',
        stats: [
            { label: 'Roles', value: '8', icon: ShieldCheck },
            { label: 'Permissions', value: '64', icon: KeyRound },
        ],
        columns: [
            { key: 'name', label: 'Role' },
            { key: 'users', label: 'Users' },
            { key: 'permissions', label: 'Permissions' },
            { key: 'status', label: 'Status', badge: { Active: 'green', System: 'blue' } },
        ],
        rows: [
            { id: 1, name: 'School Admin', users: 1, permissions: 'All modules', status: 'System' },
            { id: 2, name: 'Principal', users: 1, permissions: 'Academics, Exams, Reports, Attendance', status: 'Active' },
            { id: 3, name: 'Teacher', users: 6, permissions: 'Attendance, Marks Entry, Student View', status: 'Active' },
            { id: 4, name: 'Accountant', users: 2, permissions: 'Fees, Financial Reports', status: 'Active' },
            { id: 5, name: 'Receptionist', users: 2, permissions: 'Admissions, Students, Parents', status: 'Active' },
            { id: 6, name: 'Librarian', users: 1, permissions: 'Library', status: 'Active' },
            { id: 7, name: 'Transport Manager', users: 1, permissions: 'Transport', status: 'Active' },
            { id: 8, name: 'Parent', users: 'Portal', permissions: 'View own children, Fees, Attendance', status: 'System' },
        ],
    }),
    '/settings/notifications': form({
        title: 'Notification Settings', subtitle: 'Configure alerts and notifications',
        fields: [
            { name: 'fee_reminders', label: 'Fee Due Reminders', type: 'select', options: ['Enabled', 'Disabled'] },
            { name: 'attendance_alert', label: 'Student Absence Alerts', type: 'select', options: ['Enabled', 'Disabled'] },
            { name: 'exam_schedule', label: 'Exam Schedule Notifications', type: 'select', options: ['Enabled', 'Disabled'] },
            { name: 'email_notifications', label: 'Email Notifications', type: 'select', options: ['Enabled', 'Disabled'] },
            { name: 'sms_notifications', label: 'SMS Notifications', type: 'select', options: ['Enabled', 'Disabled'] },
            { name: 'whatsapp_notifications', label: 'WhatsApp Notifications', type: 'select', options: ['Enabled', 'Disabled'] },
        ],
    }),
    '/settings/general': form({
        title: 'General Settings', subtitle: 'System-wide preferences',
        fields: [
            { name: 'timezone', label: 'Timezone', type: 'select', options: ['Asia/Kolkata', 'Asia/Dubai', 'UTC'] },
            { name: 'date_format', label: 'Date Format', type: 'select', options: ['DD-MM-YYYY', 'MM/DD/YYYY', 'YYYY-MM-DD'] },
            { name: 'currency', label: 'Currency', type: 'select', options: ['INR (₹)', 'USD ($)', 'EUR (€)'] },
            { name: 'language', label: 'Language', type: 'select', options: ['English', 'Hindi', 'Marathi'] },
            { name: 'student_id_prefix', label: 'Student ID Prefix', placeholder: 'ADM-' },
            { name: 'receipt_prefix', label: 'Receipt Prefix', placeholder: 'RCP-' },
        ],
    }),
};

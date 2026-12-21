import ModuleView from '../../components/ModuleView';

const config = {
    type: "form",
    title: "Add Teacher",
    subtitle: "Register a new teaching staff member",
    fields: [
        {
            name: "name",
            label: "Full Name",
            required: true
        },
        {
            name: "dob",
            label: "Date of Birth",
            type: "date"
        },
        {
            name: "gender",
            label: "Gender",
            type: "select",
            options: [
                "Male",
                "Female",
                "Other"
            ]
        },
        {
            name: "phone",
            label: "Phone",
            type: "tel",
            required: true
        },
        {
            name: "email",
            label: "Email",
            type: "email"
        },
        {
            name: "address",
            label: "Address",
            type: "textarea",
            span: "full"
        },
        {
            name: "qualification",
            label: "Highest Qualification",
            type: "select",
            options: [
                "B.Ed",
                "M.Ed",
                "M.A.",
                "M.Sc.",
                "Ph.D",
                "Other"
            ]
        },
        {
            name: "experience",
            label: "Experience (years)",
            type: "number"
        },
        {
            name: "department",
            label: "Department",
            type: "select",
            options: [
                "Mathematics",
                "Science",
                "English",
                "Social Studies",
                "Computer Science",
                "Physical Education",
                "Arts",
                "Administration"
            ],
            required: true
        },
        {
            name: "subjects",
            label: "Assigned Subjects",
            type: "select",
            options: [
                "Mathematics",
                "Science",
                "English",
                "Hindi",
                "Social Studies",
                "Computer Science",
                "Physical Education",
                "Art"
            ]
        },
        {
            name: "joining_date",
            label: "Joining Date",
            type: "date",
            required: true
        },
        {
            name: "salary",
            label: "Monthly Salary (₹)",
            type: "number"
        },
        {
            name: "photo",
            label: "Photograph",
            type: "file",
            span: "full"
        }
    ]
};

export default function AddTeacher() {
    return <ModuleView path="/teachers/add" config={config} />;
}

import ModuleView from '../../components/ModuleView';

const config = {
    type: "form",
    title: "Add Student",
    subtitle: "Create a new student admission record",
    fields: [
        {
            name: "first_name",
            label: "First Name",
            required: true
        },
        {
            name: "last_name",
            label: "Last Name",
            required: true
        },
        {
            name: "dob",
            label: "Date of Birth",
            type: "date",
            required: true
        },
        {
            name: "gender",
            label: "Gender",
            type: "select",
            options: [
                "Male",
                "Female",
                "Other"
            ],
            required: true
        },
        {
            name: "blood_group",
            label: "Blood Group",
            type: "select",
            options: [
                "A+",
                "A-",
                "B+",
                "B-",
                "O+",
                "O-",
                "AB+",
                "AB-"
            ]
        },
        {
            name: "class",
            label: "Class",
            type: "select",
            options: [
                "Nursery",
                "LKG",
                "UKG",
                "Grade 1",
                "Grade 2",
                "Grade 3",
                "Grade 4",
                "Grade 5",
                "Grade 6",
                "Grade 7",
                "Grade 8",
                "Grade 9",
                "Grade 10",
                "Grade 11",
                "Grade 12"
            ],
            required: true
        },
        {
            name: "section",
            label: "Section",
            type: "select",
            options: [
                "A",
                "B",
                "C",
                "D"
            ],
            required: true
        },
        {
            name: "roll_number",
            label: "Roll Number",
            type: "number"
        },
        {
            name: "academic_year",
            label: "Academic Year",
            type: "select",
            options: [
                "2025-26",
                "2026-27",
                "2027-28"
            ],
            required: true
        },
        {
            name: "admission_number",
            label: "Admission Number",
            placeholder: "Auto-generated if blank"
        },
        {
            name: "address",
            label: "Address",
            type: "textarea",
            span: "full"
        },
        {
            name: "city",
            label: "City"
        },
        {
            name: "pincode",
            label: "Pincode"
        },
        {
            name: "parent_name",
            label: "Parent / Guardian Name",
            required: true
        },
        {
            name: "parent_phone",
            label: "Parent Phone",
            type: "tel",
            required: true
        },
        {
            name: "parent_email",
            label: "Parent Email",
            type: "email"
        },
        {
            name: "emergency_contact",
            label: "Emergency Contact",
            type: "tel"
        },
        {
            name: "medical_info",
            label: "Medical Information",
            type: "textarea",
            span: "full"
        },
        {
            name: "photo",
            label: "Student Photograph",
            type: "file",
            span: "full"
        }
    ]
};

export default function AddStudent() {
    return <ModuleView path="/students/add" config={config} />;
}

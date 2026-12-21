import ModuleView from '../../components/ModuleView';

const config = {
    type: "form",
    title: "School Profile",
    subtitle: "Basic school information and branding",
    fields: [
        {
            name: "school_name",
            label: "School Name",
            required: true
        },
        {
            name: "affiliation",
            label: "Affiliation / Board"
        },
        {
            name: "established",
            label: "Year Established",
            type: "number"
        },
        {
            name: "email",
            label: "Email",
            type: "email"
        },
        {
            name: "phone",
            label: "Phone",
            type: "tel"
        },
        {
            name: "website",
            label: "Website"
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
            name: "state",
            label: "State"
        },
        {
            name: "pincode",
            label: "Pincode"
        },
        {
            name: "logo",
            label: "School Logo",
            type: "file",
            span: "full"
        },
        {
            name: "primary_color",
            label: "Primary Brand Color",
            type: "color"
        }
    ]
};

export default function SchoolProfile() {
    return <ModuleView path="/settings/profile" config={config} />;
}

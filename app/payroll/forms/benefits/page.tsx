import { FormPage } from "@/components/shared/form-page";

export default function BenefitsEnrollmentPage() {
  return (
    <FormPage
      breadcrumbs={[
        { label: "Payroll", href: "/payroll" },
        { label: "Forms", href: "/payroll/forms/new-employee" },
        { label: "Benefits Enrollment" },
      ]}
      title="Benefits Enrollment"
      description="Enroll an employee in benefit plans or update their elections."
      submitLabel="Save Enrollment"
      sections={[
        {
          title: "Employee",
          fields: [
            { name: "employee", label: "Employee", type: "select", options: ["Sarah Johnson", "Michael Chen", "Emily Davis", "Robert Miller", "Lisa Anderson"] },
            { name: "enrollmentType", label: "Enrollment Type", type: "select", options: ["New Enrollment", "Change Election", "Add Dependent", "Cancel"] },
            { name: "effectiveDate", label: "Effective Date", type: "date" },
          ],
        },
        {
          title: "Plan Elections",
          fields: [
            { name: "medical", label: "Medical Plan", type: "select", options: ["PPO Health (Gold)", "HMO (Silver)", "Waive"] },
            { name: "dental", label: "Dental Plan", type: "select", options: ["Delta Dental", "Waive"] },
            { name: "vision", label: "Vision Plan", type: "select", options: ["Vision Care", "Waive"] },
            { name: "retirement", label: "401(k) Contribution %", type: "number", placeholder: "e.g. 4" },
            { name: "lifeInsurance", label: "Life Insurance", type: "select", options: ["Group Life $100K", "Waive"] },
            { name: "dependents", label: "Dependents", placeholder: "Names and dates of birth" },
          ],
        },
      ]}
      guidelines={[
        "Enrollment changes outside open enrollment need a qualifying event.",
        "401(k) changes take effect the first payroll of the next month.",
        "Dependent documentation is required within 30 days.",
      ]}
      relatedLinks={[
        { label: "Benefits Management", description: "Plans and enrollment status.", href: "/payroll/benefits" },
        { label: "New Employee Payroll", description: "Set up a new hire first.", href: "/payroll/forms/new-employee" },
        { label: "Documents", description: "Upload dependent paperwork.", href: "/documents" },
      ]}
    />
  );
}

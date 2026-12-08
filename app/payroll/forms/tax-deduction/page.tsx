import { FormPage } from "@/components/shared/form-page";

export default function TaxDeductionEntryPage() {
  return (
    <FormPage
      breadcrumbs={[
        { label: "Payroll", href: "/payroll" },
        { label: "Forms", href: "/payroll/forms/new-employee" },
        { label: "Tax Deduction Entry" },
      ]}
      title="Tax Deduction Entry"
      description="Adjust an employee's tax withholding setup."
      submitLabel="Save Withholding"
      sections={[
        {
          title: "Employee",
          fields: [
            { name: "employee", label: "Employee", type: "select", options: ["Sarah Johnson", "Michael Chen", "Emily Davis", "Robert Miller", "Lisa Anderson"] },
            { name: "effectiveDate", label: "Effective Date", type: "date" },
            { name: "filingStatus", label: "New Filing Status", type: "select", options: ["Single", "Married", "Head of Household", "No change"] },
            { name: "allowances", label: "New Allowances", type: "number", placeholder: "e.g. 2" },
          ],
        },
        {
          title: "Additional Withholding",
          fields: [
            { name: "extraFederal", label: "Extra Federal per Period", type: "number", placeholder: "0.00" },
            { name: "extraState", label: "Extra State per Period", type: "number", placeholder: "0.00" },
            { name: "exemptStatus", label: "Exemption Claim", type: "select", options: ["None", "Exempt from federal", "Exempt from state"] },
            { name: "document", label: "Supporting Form", placeholder: "e.g. W-4 revision reference" },
            { name: "reason", label: "Reason for Change", type: "textarea", placeholder: "Why the withholding is changing" },
          ],
        },
      ]}
      guidelines={[
        "Changes apply from the next pay period after approval.",
        "Exempt claims require a fresh form each calendar year.",
        "Mid-cycle changes are held until the following run.",
      ]}
      relatedLinks={[
        { label: "Tax Deductions", description: "Current withholding overview.", href: "/payroll/tax-deductions" },
        { label: "Tax Reports", description: "Withholding totals and remittances.", href: "/reports/tax" },
        { label: "Employee Payroll", description: "Employee records.", href: "/payroll/employee" },
      ]}
    />
  );
}

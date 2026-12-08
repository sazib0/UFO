import { FormPage } from "@/components/shared/form-page";

export default function NewTaxFilingPage() {
  return (
    <FormPage
      breadcrumbs={[
        { label: "Tax", href: "/tax" },
        { label: "Forms", href: "/tax/forms/new-filing" },
        { label: "New Tax Filing" },
      ]}
      title="New Tax Filing"
      description="Prepare a new tax filing for submission."
      submitLabel="Create Filing"
      sections={[
        {
          title: "Filing",
          fields: [
            { name: "taxType", label: "Tax Type", type: "select", options: ["Income Tax", "Sales Tax", "VAT", "Payroll Tax", "Property Tax"] },
            { name: "period", label: "Period", type: "select", options: ["Q2 2024", "Apr 2024", "May 2024", "FY 2024"] },
            { name: "dueDate", label: "Due Date", type: "date" },
            { name: "jurisdiction", label: "Jurisdiction", type: "select", options: ["Federal", "State", "Local"] },
            { name: "preparer", label: "Preparer", type: "select", options: ["Sarah Johnson", "Michael Chen", "External accountant"] },
            { name: "estimatedLiability", label: "Estimated Liability", type: "number", placeholder: "0.00" },
            { name: "notes", label: "Notes", type: "textarea", placeholder: "Method, assumptions, special items" },
          ],
        },
      ]}
      guidelines={[
        "Filings lock after submission; corrections need an amended return.",
        "Attach working papers in the Tax Documents area.",
        "Second-reviewer sign-off is required over $10,000.",
      ]}
      relatedLinks={[
        { label: "Tax Filings", description: "Track all filings.", href: "/tax/filings" },
        { label: "Tax Payment", description: "Pay once filed.", href: "/tax/forms/payment" },
        { label: "Tax Calendar", description: "Check the deadline.", href: "/tax/calendar" },
      ]}
    />
  );
}

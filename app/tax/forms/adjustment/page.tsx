import { FormPage } from "@/components/shared/form-page";

export default function TaxAdjustmentPage() {
  return (
    <FormPage
      breadcrumbs={[
        { label: "Tax", href: "/tax" },
        { label: "Forms", href: "/tax/forms/new-filing" },
        { label: "Tax Adjustment" },
      ]}
      title="Tax Adjustment"
      description="Adjust a filed or prepared tax amount, or record a refund."
      submitLabel="Submit Adjustment"
      sections={[
        {
          title: "Adjustment",
          fields: [
            { name: "filing", label: "Filing / Period", type: "select", options: ["Income Tax Q1 2024", "Sales Tax Mar 2024", "VAT Mar 2024", "Payroll Tax Q1 2024"] },
            { name: "adjustmentType", label: "Adjustment Type", type: "select", options: ["Correction", "Carryback claim", "Credit", "Refund request", "Penalty abatement"] },
            { name: "amount", label: "Amount (+ increase / - decrease)", type: "number", placeholder: "0.00" },
            { name: "reasonCode", label: "Reason Code", type: "select", options: ["Math error", "Missed deduction", "Amended source document", "Authority assessment"] },
            { name: "explanation", label: "Explanation", type: "textarea", placeholder: "Describe the adjustment and its basis" },
          ],
        },
      ]}
      guidelines={[
        "Adjustments over $5,000 require controller approval.",
        "Refund requests may take 60-90 days to process.",
        "Amended returns are filed separately after approval.",
      ]}
      relatedLinks={[
        { label: "Tax Filings", description: "Locate the original filing.", href: "/tax/filings" },
        { label: "Tax Reports", description: "See updated liability.", href: "/reports/tax" },
        { label: "Tax Documents", description: "Attach supporting evidence.", href: "/tax/documents" },
      ]}
    />
  );
}

import { FormPage } from "@/components/shared/form-page";

export default function BonusIncentivesPage() {
  return (
    <FormPage
      breadcrumbs={[
        { label: "Payroll", href: "/payroll" },
        { label: "Forms", href: "/payroll/forms/new-employee" },
        { label: "Bonus and Incentives" },
      ]}
      title="Bonus and Incentives"
      description="Record a bonus, commission or one-time incentive payment."
      submitLabel="Submit Bonus"
      sections={[
        {
          title: "Recipient",
          fields: [
            { name: "employee", label: "Employee", type: "select", options: ["Sarah Johnson", "Michael Chen", "Emily Davis", "Robert Miller", "Lisa Anderson"] },
            { name: "department", label: "Department", type: "select", options: ["Finance", "Engineering", "Marketing", "Operations", "HR"] },
          ],
        },
        {
          title: "Award",
          fields: [
            { name: "type", label: "Type", type: "select", options: ["Performance Bonus", "Spot Bonus", "Commission", "Referral Bonus", "Annual Incentive"] },
            { name: "amount", label: "Amount", type: "number", placeholder: "0.00" },
            { name: "payWith", label: "Pay With Cycle", type: "select", options: ["Apr 30, 2024", "May 15, 2024", "May 31, 2024"] },
            { name: "taxTreatment", label: "Tax Treatment", type: "select", options: ["Supplemental rate", "Aggregate with regular pay"] },
            { name: "reason", label: "Reason / Justification", type: "textarea", placeholder: "Achievement or metric this award recognizes" },
          ],
        },
      ]}
      guidelines={[
        "Bonuses over $5,000 need director approval.",
        "Commissions reconcile against the sales ledger.",
        "Once paid, bonuses cannot be modified - only corrected with a new entry.",
      ]}
      relatedLinks={[
        { label: "Payroll Processing", description: "See the upcoming cycle.", href: "/payroll/processing" },
        { label: "Bonuses Report", description: "View bonus history.", href: "/reports/payroll" },
        { label: "Payroll History", description: "Past payments.", href: "/payroll/history" },
      ]}
    />
  );
}

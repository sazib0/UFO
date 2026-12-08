import { FormPage } from "@/components/shared/form-page";

export default function NewBudgetPage() {
  return (
    <FormPage
      breadcrumbs={[
        { label: "FP&A", href: "/fpa" },
        { label: "Forms", href: "/fpa/forms/new-budget" },
        { label: "New Budget" },
      ]}
      title="New Budget"
      description="Create a budget for a department, project or cost center."
      submitLabel="Create Budget"
      sections={[
        {
          title: "Budget",
          fields: [
            { name: "budgetName", label: "Budget Name", placeholder: "e.g. FY 2024 Marketing" },
            { name: "fiscalYear", label: "Fiscal Year", type: "select", options: ["2024", "2025"] },
            { name: "periodType", label: "Period Type", type: "select", options: ["Annual", "Quarterly", "Monthly"] },
            { name: "department", label: "Department / Cost Center", type: "select", options: ["Finance", "Engineering", "Marketing", "Operations", "HR"] },
            { name: "totalAmount", label: "Total Amount", type: "number", placeholder: "0.00" },
            { name: "basedOn", label: "Based On", type: "select", options: ["Prior year + uplift", "Zero-based", "Driver-based", "Manual"] },
          ],
        },
        {
          title: "Notes & Approval",
          fields: [
            { name: "owner", label: "Budget Owner", type: "select", options: ["Sarah Johnson", "Michael Chen", "Emily Davis", "Robert Miller", "Lisa Anderson"] },
            { name: "approvalStatus", label: "Approval Status", type: "select", options: ["Draft", "Submitted", "Approved"] },
            { name: "notes", label: "Notes", type: "textarea", placeholder: "Assumptions behind this budget" },
          ],
        },
      ]}
      guidelines={[
        "Budgets sync to Variance Analysis when approved.",
        "Driver-based budgets update automatically with the model.",
        "Owners can revise before the period locks.",
      ]}
      relatedLinks={[
        { label: "Budgeting", description: "All department budgets.", href: "/fpa/budgeting" },
        { label: "Budget Allocation", description: "Accounting-side allocation.", href: "/accounting/forms/budget-allocation" },
        { label: "Variance Analysis", description: "Budget vs actual.", href: "/fpa/variance-analysis" },
      ]}
    />
  );
}

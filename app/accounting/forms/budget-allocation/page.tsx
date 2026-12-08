import { FormPage } from "@/components/shared/form-page";

export default function BudgetAllocationPage() {
  return (
    <FormPage
      breadcrumbs={[
        { label: "Accounting", href: "/accounting" },
        { label: "Forms", href: "/accounting/forms/new-transaction" },
        { label: "Budget Allocation" },
      ]}
      title="Budget Allocation"
      description="Assign a budget amount to an account or department for a period."
      submitLabel="Save Allocation"
      sections={[
        {
          title: "Allocation Header",
          fields: [
            { name: "fiscalYear", label: "Fiscal Year", type: "select", options: ["2024", "2025"] },
            { name: "period", label: "Period", type: "select", options: ["Annual", "Q1", "Q2", "Q3", "Q4", "Monthly"] },
            { name: "department", label: "Department", type: "select", options: ["Finance", "Engineering", "Marketing", "Operations", "HR"] },
            { name: "account", label: "Account", type: "select", options: ["6000 - Salaries & Wages", "6100 - Marketing", "6200 - Software & Tools", "6300 - Travel", "6400 - Office Supplies"] },
          ],
        },
        {
          title: "Amounts",
          fields: [
            { name: "budgetAmount", label: "Budget Amount", type: "number", placeholder: "0.00" },
            { name: "contingency", label: "Contingency %", type: "number", placeholder: "e.g. 5" },
            { name: "carryover", label: "Carry Over From Prior", type: "number", placeholder: "0.00" },
            { name: "approvalStatus", label: "Approval Status", type: "select", options: ["Draft", "Pending Approval", "Approved"] },
            { name: "justification", label: "Justification", type: "textarea", placeholder: "Why this budget level is needed" },
          ],
        },
      ]}
      guidelines={[
        "Allocations lock once the period starts.",
        "Amounts over 110% of last year require a written justification.",
        "Approved allocations sync to the FP&A module.",
      ]}
      relatedLinks={[
        { label: "Budgeting", description: "Department budgets in FP&A.", href: "/fpa/budgeting" },
        { label: "Variance Analysis", description: "Compare budget to actuals.", href: "/fpa/variance-analysis" },
        { label: "Chart of Accounts", description: "Pick the right account.", href: "/accounting/chart-of-accounts" },
      ]}
    />
  );
}

import { FormPage } from "@/components/shared/form-page";

export default function PayrollCalculationPage() {
  return (
    <FormPage
      breadcrumbs={[
        { label: "Payroll", href: "/payroll" },
        { label: "Forms", href: "/payroll/forms/new-employee" },
        { label: "Payroll Calculation" },
      ]}
      title="Payroll Calculation"
      description="Run or recalculate payroll for a pay period."
      submitLabel="Run Calculation"
      sections={[
        {
          title: "Period",
          fields: [
            { name: "payPeriod", label: "Pay Period", type: "select", options: ["Apr 16 - Apr 30, 2024", "Apr 1 - Apr 15, 2024", "Mar 16 - Mar 31, 2024"] },
            { name: "payDate", label: "Pay Date", type: "date" },
            { name: "employees", label: "Employee Scope", type: "select", options: ["All employees", "By department", "Selected employees"] },
            { name: "department", label: "Department (if scoped)", type: "select", options: ["Finance", "Engineering", "Marketing", "Operations", "HR"] },
          ],
        },
        {
          title: "Adjustments",
          fields: [
            { name: "overtime", label: "Include Overtime", type: "select", options: ["Yes", "No"] },
            { name: "bonuses", label: "Include Approved Bonuses", type: "select", options: ["Yes", "No"] },
            { name: "retroPay", label: "Retroactive Pay", type: "number", placeholder: "0.00" },
            { name: "offCycleReason", label: "Off-cycle Reason", placeholder: "Only for off-cycle runs" },
            { name: "notes", label: "Notes", type: "textarea", placeholder: "Anything reviewers should know" },
          ],
        },
      ]}
      guidelines={[
        "Time entries must be complete before running.",
        "A run cannot be edited once submitted to the bank.",
        "Exceptions are listed on the Payroll Processing page after calculation.",
      ]}
      relatedLinks={[
        { label: "Payroll Processing", description: "Review and approve the run.", href: "/payroll/processing" },
        { label: "Payroll History", description: "Past completed runs.", href: "/payroll/history" },
        { label: "Bonus and Incentives", description: "Add bonuses before calculating.", href: "/payroll/forms/bonus" },
      ]}
    />
  );
}

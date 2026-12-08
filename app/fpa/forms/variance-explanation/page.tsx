import { FormPage } from "@/components/shared/form-page";

export default function VarianceExplanationPage() {
  return (
    <FormPage
      breadcrumbs={[
        { label: "FP&A", href: "/fpa" },
        { label: "Forms", href: "/fpa/forms/new-budget" },
        { label: "Variance Explanation" },
      ]}
      title="Variance Explanation"
      description="Explain a budget variance that exceeded tolerance."
      submitLabel="Submit Explanation"
      sections={[
        {
          title: "Variance",
          fields: [
            { name: "lineItem", label: "Line Item", type: "select", options: ["Software & Tools", "Training", "Overtime", "Travel", "Marketing"] },
            { name: "period", label: "Period", type: "select", options: ["Apr 2024", "Mar 2024", "Q1 2024"] },
            { name: "variance", label: "Variance", type: "number", placeholder: "0.00" },
            { name: "variancePct", label: "Variance %", type: "number", placeholder: "e.g. -14.3" },
          ],
        },
        {
          title: "Explanation",
          fields: [
            { name: "causeType", label: "Cause Type", type: "select", options: ["Timing", "One-time event", "Permanent cost change", "Budget error", "Price change"] },
            { name: "recurring", label: "Will It Recur?", type: "select", options: ["No", "Yes - next period", "Yes - permanent"] },
            { name: "action", label: "Action Plan", type: "textarea", placeholder: "What will be done about it, if anything" },
            { name: "owner", label: "Explanation Owner", type: "select", options: ["Sarah Johnson", "Michael Chen", "Emily Davis", "Robert Miller", "Lisa Anderson"] },
          ],
        },
      ]}
      guidelines={[
        "Explanations are due within 5 working days of month close.",
        "Permanent variances trigger a budget revision discussion.",
        "This feeds the monthly leadership pack automatically.",
      ]}
      relatedLinks={[
        { label: "Variance Analysis", description: "All open variances.", href: "/fpa/variance-analysis" },
        { label: "Budgeting", description: "Revise the budget if needed.", href: "/fpa/budgeting" },
        { label: "Reports & Insights", description: "Where this will be published.", href: "/fpa/reports" },
      ]}
    />
  );
}

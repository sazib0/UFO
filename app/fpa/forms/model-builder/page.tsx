import { FormPage } from "@/components/shared/form-page";

export default function ModelBuilderPage() {
  return (
    <FormPage
      breadcrumbs={[
        { label: "FP&A", href: "/fpa" },
        { label: "Forms", href: "/fpa/forms/new-budget" },
        { label: "Financial Model Builder" },
      ]}
      title="Financial Model Builder"
      description="Assemble a long-range model from drivers and scenarios."
      submitLabel="Save Model"
      sections={[
        {
          title: "Model",
          fields: [
            { name: "modelName", label: "Model Name", placeholder: "e.g. 3-Year Operating Model" },
            { name: "horizon", label: "Horizon", type: "select", options: ["1 year", "3 years", "5 years"] },
            { name: "granularity", label: "Granularity", type: "select", options: ["Monthly (year 1), quarterly after", "Quarterly", "Annual"] },
            { name: "baseScenario", label: "Base Scenario", type: "select", options: ["Base case (plan)", "Other scenario"] },
          ],
        },
        {
          title: "Drivers",
          fields: [
            { name: "revenueDriver", label: "Revenue Driver", type: "select", options: ["New logos + ACV", "Recurring revenue growth %", "Bookings pipeline"] },
            { name: "costDriver", label: "Cost Driver", type: "select", options: ["Headcount plan", "% of revenue", "Fixed + variable split"] },
            { name: "marginAssumption", label: "Gross Margin Assumption %", type: "number", placeholder: "e.g. 64" },
            { name: "cashAssumption", label: "Working Capital Assumption", placeholder: "e.g. DSO 38, DPO 30" },
            { name: "sensitivity", label: "Sensitivity Analysis", type: "select", options: ["Include", "Exclude"] },
            { name: "notes", label: "Model Notes", type: "textarea", placeholder: "Key assumptions and exclusions" },
          ],
        },
      ]}
      guidelines={[
        "Models are versioned - major changes create a new version.",
        "Link at least one scenario for downside planning.",
        "Review drivers quarterly against actuals.",
      ]}
      relatedLinks={[
        { label: "Financial Modeling", description: "See saved models.", href: "/fpa/financial-modeling" },
        { label: "Scenario Planning", description: "Create scenarios to link.", href: "/fpa/forms/scenario-planning" },
        { label: "Forecasting", description: "Near-term forecast feeds.", href: "/fpa/forecasting" },
      ]}
    />
  );
}

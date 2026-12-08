import { FormPage } from "@/components/shared/form-page";

export default function ScenarioPlanningFormPage() {
  return (
    <FormPage
      breadcrumbs={[
        { label: "FP&A", href: "/fpa" },
        { label: "Forms", href: "/fpa/forms/new-budget" },
        { label: "Scenario Planning" },
      ]}
      title="Scenario Planning"
      description="Create a what-if scenario on top of the operating plan."
      submitLabel="Create Scenario"
      sections={[
        {
          title: "Scenario",
          fields: [
            { name: "scenarioName", label: "Scenario Name", placeholder: "e.g. Upside: 2 enterprise deals" },
            { name: "scenarioType", label: "Type", type: "select", options: ["Upside", "Base", "Downside"] },
            { name: "timeHorizon", label: "Time Horizon", type: "select", options: ["6 months", "12 months", "3 years"] },
            { name: "basedOn", label: "Based On", type: "select", options: ["Base case (plan)", "Existing scenario"] },
          ],
        },
        {
          title: "Assumptions",
          fields: [
            { name: "revenueImpact", label: "Revenue Impact per Month", type: "number", placeholder: "+/- amount" },
            { name: "headcountImpact", label: "Headcount Impact", type: "number", placeholder: "+/- roles" },
            { name: "costImpact", label: "One-time Cost", type: "number", placeholder: "0.00" },
            { name: "probability", label: "Probability", type: "select", options: ["High", "Medium", "Low"] },
            { name: "notes", label: "Assumption Details", type: "textarea", placeholder: "What has to happen for this scenario" },
          ],
        },
      ]}
      guidelines={[
        "Scenarios never change the base plan.",
        "Compare before activating - one scenario is active at a time.",
        "Archive stale scenarios to keep the list clean.",
      ]}
      relatedLinks={[
        { label: "Scenario Planning", description: "Compare your scenarios.", href: "/fpa/scenario-planning" },
        { label: "Forecast Entry", description: "Update the main forecast.", href: "/fpa/forms/forecast-entry" },
        { label: "Financial Modeling", description: "Driver assumptions.", href: "/fpa/financial-modeling" },
      ]}
    />
  );
}

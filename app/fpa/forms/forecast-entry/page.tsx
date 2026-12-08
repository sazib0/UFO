import { FormPage } from "@/components/shared/form-page";

export default function ForecastEntryPage() {
  return (
    <FormPage
      breadcrumbs={[
        { label: "FP&A", href: "/fpa" },
        { label: "Forms", href: "/fpa/forms/new-budget" },
        { label: "Forecast Entry" },
      ]}
      title="Forecast Entry"
      description="Submit or adjust a forecast for a period."
      submitLabel="Save Forecast"
      sections={[
        {
          title: "Forecast",
          fields: [
            { name: "forecastType", label: "Forecast Type", type: "select", options: ["Revenue", "Cash", "Expense", "Headcount"] },
            { name: "period", label: "Period", type: "select", options: ["May 2024", "Jun 2024", "Jul 2024", "Q3 2024"] },
            { name: "amount", label: "Forecast Amount", type: "number", placeholder: "0.00" },
            { name: "confidence", label: "Confidence", type: "select", options: ["High", "Medium", "Low"] },
            { name: "previousForecast", label: "Previous Forecast", type: "number", placeholder: "For reference" },
            { name: "owner", label: "Forecast Owner", type: "select", options: ["Sarah Johnson", "Michael Chen", "Emily Davis", "Robert Miller", "Lisa Anderson"] },
            { name: "assumptions", label: "Assumptions", type: "textarea", placeholder: "What drives this number" },
          ],
        },
      ]}
      guidelines={[
        "Forecast changes over 10% require a written assumption set.",
        "Forecasts lock when the month's books close.",
        "Accuracy is tracked on the Forecasting page.",
      ]}
      relatedLinks={[
        { label: "Forecasting", description: "See the full forecast.", href: "/fpa/forecasting" },
        { label: "Scenario Planning", description: "Model alternatives.", href: "/fpa/scenario-planning" },
        { label: "Financial Modeling", description: "Driver-based forecasts.", href: "/fpa/financial-modeling" },
      ]}
    />
  );
}

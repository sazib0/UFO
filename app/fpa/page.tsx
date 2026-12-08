import { ModulePage } from "@/components/shared/module-page";
import { Calculator, LineChart, GitBranch, BarChart2 } from "lucide-react";

export default function FPAPage() {
  return (
    <ModulePage
      breadcrumbs={[{ label: "FP&A" }]}
      title="FP&A"
      description="Planning, forecasting and financial analysis."
      stats={[
        { icon: Calculator, label: "Active Budgets", value: "5" },
        { icon: LineChart, label: "Forecast Accuracy", value: "94%" },
        { icon: GitBranch, label: "Open Scenarios", value: "3" },
        { icon: BarChart2, label: "Budget Variance", value: "+2.4%" },
      ]}
      links={[
        { label: "Budgeting", description: "Department budgets and revisions.", href: "/fpa/budgeting" },
        { label: "Forecasting", description: "Rolling revenue and cash forecasts.", href: "/fpa/forecasting" },
        { label: "Scenario Planning", description: "Best, base and worst case models.", href: "/fpa/scenario-planning" },
        { label: "Variance Analysis", description: "Budget vs actual differences.", href: "/fpa/variance-analysis" },
        { label: "KPIs", description: "Company and department KPIs.", href: "/fpa/kpis" },
        { label: "Financial Modeling", description: "Long-range models and drivers.", href: "/fpa/financial-modeling" },
        { label: "Reports & Insights", description: "Analysis reports and commentary.", href: "/fpa/reports" },
        { label: "Forms", description: "Budgets, forecasts and KPI setup.", href: "/fpa/forms/new-budget" },
      ]}
      tabs={[
        {
          name: "Budget vs Actual",
          columns: ["Department", "Budget", "Actual", "Variance", "Status"],
          rows: [
            ["Finance", "$95,000", "$92,800", "+2.3%", "Under budget"],
            ["Engineering", "$210,000", "$214,600", "-2.2%", "Over budget"],
            ["Marketing", "$100,000", "$97,400", "+2.6%", "Under budget"],
            ["Operations", "$124,000", "$126,900", "-2.3%", "Over budget"],
            ["HR", "$96,000", "$97,200", "-1.3%", "Over budget"],
          ],
        },
        {
          name: "Forecast Summary",
          columns: ["Month", "Revenue Forecast", "Confidence", "Cash Position", "Comment"],
          rows: [
            ["May 2024", "$221,000", "High", "$242,000", "Pipeline supports range"],
            ["Jun 2024", "$232,000", "Medium", "$238,000", "One deal pending"],
            ["Jul 2024", "$228,000", "Medium", "$231,000", "Seasonal dip expected"],
          ],
        },
      ]}
    />
  );
}

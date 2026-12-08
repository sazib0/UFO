import { ModulePage } from "@/components/shared/module-page";
import { BarChart2, Target, TrendingUp, Gauge } from "lucide-react";

export default function KPIsPage() {
  return (
    <ModulePage
      breadcrumbs={[{ label: "FP&A", href: "/fpa" }, { label: "KPIs" }]}
      title="KPIs"
      description="Company and department key performance indicators."
      stats={[
        { icon: BarChart2, label: "Tracked KPIs", value: "14" },
        { icon: Target, label: "On Target", value: "11" },
        { icon: TrendingUp, label: "Improving", value: "9" },
        { icon: Gauge, label: "Off Target", value: "3" },
      ]}
      tabs={[
        {
          name: "Financial KPIs",
          columns: ["KPI", "Target", "Actual", "Trend", "Status"],
          rows: [
            ["Gross Margin", "62%", "64%", "+1.1 pts", "On target"],
            ["Operating Margin", "24%", "25.8%", "+0.9 pts", "On target"],
            ["Current Ratio", "2.0", "2.3", "+0.1", "On target"],
            ["Days Sales Outstanding", "35", "38", "+2", "Off target"],
            ["Burn Multiple", "< 1.2", "1.1", "-0.1", "On target"],
          ],
        },
        {
          name: "Department KPIs",
          columns: ["Department", "KPI", "Target", "Actual", "Status"],
          rows: [
            ["Marketing", "CAC", "$1,850", "$1,720", "On target"],
            ["Marketing", "Marketing % Revenue", "18%", "17.4%", "On target"],
            ["Operations", "Order Cycle Time", "3.0 days", "3.4 days", "Off target"],
            ["Engineering", "Release Frequency", "Weekly", "Weekly", "On target"],
            ["Finance", "Close Time", "8 days", "7 days", "On target"],
          ],
        },
      ]}
    />
  );
}

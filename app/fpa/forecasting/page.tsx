import { ModulePage } from "@/components/shared/module-page";
import { LineChart, Target, CalendarRange, TrendingUp } from "lucide-react";

export default function ForecastingPage() {
  return (
    <ModulePage
      breadcrumbs={[{ label: "FP&A", href: "/fpa" }, { label: "Forecasting" }]}
      title="Forecasting"
      description="Rolling 12-month revenue and cash forecasts."
      stats={[
        { icon: LineChart, label: "Forecast Accuracy", value: "94%" },
        { icon: Target, label: "FY Revenue Forecast", value: "$2.71M" },
        { icon: CalendarRange, label: "Last Updated", value: "Apr 25" },
        { icon: TrendingUp, label: "YoY Growth Forecast", value: "+9.2%" },
      ]}
      tabs={[
        {
          name: "Revenue Forecast",
          columns: ["Month", "Forecast", "Previous Forecast", "Change", "Confidence"],
          rows: [
            ["May 2024", "$221,000", "$218,000", "+1.4%", "High"],
            ["Jun 2024", "$232,000", "$236,000", "-1.7%", "Medium"],
            ["Jul 2024", "$228,000", "$228,000", "0.0%", "Medium"],
            ["Aug 2024", "$239,000", "-", "-", "Low"],
          ],
        },
        {
          name: "Cash Forecast",
          columns: ["Month", "Inflows", "Outflows", "Net", "Closing Cash"],
          rows: [
            ["May 2024", "$214,000", "$196,400", "+$17,600", "$252,200"],
            ["Jun 2024", "$226,000", "$201,800", "+$24,200", "$276,400"],
            ["Jul 2024", "$222,000", "$207,300", "+$14,700", "$291,100"],
          ],
        },
      ]}
    />
  );
}

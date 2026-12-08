import { ModulePage } from "@/components/shared/module-page";
import { ArrowUpDown, CheckCircle2, AlertTriangle, Percent } from "lucide-react";

export default function VarianceAnalysisPage() {
  return (
    <ModulePage
      breadcrumbs={[{ label: "FP&A", href: "/fpa" }, { label: "Variance Analysis" }]}
      title="Variance Analysis"
      description="Where actuals differ from budget, and why."
      stats={[
        { icon: ArrowUpDown, label: "Net Variance", value: "-$7,900" },
        { icon: CheckCircle2, label: "Within Tolerance", value: "18 lines" },
        { icon: AlertTriangle, label: "Needs Explanation", value: "3" },
        { icon: Percent, label: "Accuracy", value: "96.7%" },
      ]}
      alert={{
        title: "3 variances need explanations",
        description: "Software & Tools (+14.3%), Training (+82% monthly) and Overtime (+11%) exceed the 10% tolerance.",
      }}
      tabs={[
        {
          name: "By Line Item",
          columns: ["Line Item", "Budget", "Actual", "Variance", "Explained?"],
          rows: [
            ["Salaries & Wages", "$145,000", "$146,050", "-0.7%", "Yes"],
            ["Software & Tools", "$16,400", "$18,750", "-14.3%", "No"],
            ["Marketing", "$13,200", "$11,325", "+14.2%", "Yes"],
            ["Travel", "$3,750", "$3,100", "+17.3%", "Yes"],
            ["Training", "$1,000", "$2,450", "-145.0%", "No"],
            ["Rent & Utilities", "$6,000", "$6,000", "0.0%", "Yes"],
          ],
        },
        {
          name: "By Department",
          columns: ["Department", "Budget", "Actual", "Variance", "Trend"],
          rows: [
            ["Finance", "$23,750", "$23,200", "+2.3%", "Improving"],
            ["Engineering", "$52,500", "$53,650", "-2.2%", "Stable"],
            ["Marketing", "$25,000", "$24,350", "+2.6%", "Improving"],
            ["Operations", "$31,000", "$31,725", "-2.3%", "Worsening"],
            ["HR", "$24,000", "$24,300", "-1.3%", "Stable"],
          ],
        },
      ]}
    />
  );
}

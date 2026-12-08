import { ModulePage } from "@/components/shared/module-page";
import { GitBranch, GitCompare, Trash2, PlayCircle } from "lucide-react";

export default function ScenarioPlanningPage() {
  return (
    <ModulePage
      breadcrumbs={[{ label: "FP&A", href: "/fpa" }, { label: "Scenario Planning" }]}
      title="Scenario Planning"
      description="Model best, base and worst cases against the operating plan."
      stats={[
        { icon: GitBranch, label: "Saved Scenarios", value: "3" },
        { icon: PlayCircle, label: "Active", value: "1" },
        { icon: GitCompare, label: "Comparisons Run", value: "5" },
        { icon: Trash2, label: "Archived", value: "2" },
      ]}
      tabs={[
        {
          name: "Scenarios",
          columns: ["Scenario", "Revenue Impact", "Headcount", "Cash at 6 Mo", "Status"],
          rows: [
            ["Base case (plan)", "-", "86", "$291,100", "Active"],
            ["Upside: 2 enterprise deals", "+$34,000/mo", "+3 (Aug)", "$318,900", "Draft"],
            ["Downside: key client loss", "-$41,000/mo", "-6 (Jul)", "$214,800", "Draft"],
          ],
        },
        {
          name: "Comparison",
          columns: ["Metric", "Base", "Upside", "Downside"],
          rows: [
            ["FY revenue", "$2.71M", "$2.91M", "$2.46M"],
            ["Net profit", "$666,700", "$760,000", "$560,400"],
            ["Headcount (Dec)", "88", "91", "82"],
            ["Cash runway", "14 months", "16 months", "11 months"],
          ],
        },
      ]}
    />
  );
}

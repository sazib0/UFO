import { ModulePage } from "@/components/shared/module-page";
import { Building2, GitBranch, Layers, Calculator } from "lucide-react";

export default function FinancialModelingPage() {
  return (
    <ModulePage
      breadcrumbs={[{ label: "FP&A", href: "/fpa" }, { label: "Financial Modeling" }]}
      title="Financial Modeling"
      description="Long-range models built from revenue, cost and headcount drivers."
      stats={[
        { icon: Building2, label: "Models", value: "3" },
        { icon: GitBranch, label: "Linked Scenarios", value: "3" },
        { icon: Layers, label: "Driver Sets", value: "9" },
        { icon: Calculator, label: "Horizon", value: "3 years" },
      ]}
      tabs={[
        {
          name: "Models",
          columns: ["Model", "Horizon", "Last Updated", "Owner", "Status"],
          rows: [
            ["3-Year Operating Model", "2024 - 2026", "Apr 24, 2024", "Finance", "Current"],
            ["New Market Expansion", "2025 - 2027", "Apr 10, 2024", "Finance", "Draft"],
            ["Hiring Plan Model", "2024 - 2026", "Mar 28, 2024", "HR / Finance", "Current"],
          ],
        },
        {
          name: "Key Drivers",
          columns: ["Driver", "Current", "Assumption", "Sensitivity"],
          rows: [
            ["New logos per month", "4", "4 - 6 depending on pipeline", "High"],
            ["Average contract value", "$28,400", "+3% annual uplift", "High"],
            ["Gross margin", "64%", "Stable, +1 pt at scale", "Medium"],
            ["Headcount growth", "+2/mo", "Tied to revenue triggers", "High"],
            ["Price increase", "None planned", "Jan 2025, 4%", "Medium"],
          ],
        },
      ]}
    />
  );
}

import { ModulePage } from "@/components/shared/module-page";
import { FileBarChart2, CalendarClock, Download, MessageSquare } from "lucide-react";

const links = [
  {
    label: "Financial Reports",
    description: "Income statement, balance sheet and cash flow.",
    href: "/accounting/financial-reports",
  },
  {
    label: "Tax Reports",
    description: "Liability and remittance reporting.",
    href: "/reports/tax",
  },
  {
    label: "Reports Hub",
    description: "All reporting across every module.",
    href: "/reports",
  },
];

export default function FPAReportsPage() {
  return (
    <ModulePage
      breadcrumbs={[{ label: "FP&A", href: "/fpa" }, { label: "Reports & Insights" }]}
      title="Reports & Insights"
      description="Analysis reports and finance commentary for leadership."
      links={links}
      stats={[
        { icon: FileBarChart2, label: "Insight Notes", value: "6" },
        { icon: CalendarClock, label: "Monthly Pack Due", value: "May 3" },
        { icon: Download, label: "Packs Exported", value: "3" },
        { icon: MessageSquare, label: "Comments Open", value: "2" },
      ]}
      tabs={[
        {
          name: "Insight Notes",
          columns: ["Date", "Topic", "Author", "Key Takeaway"],
          rows: [
            ["Apr 25, 2024", "Q2 revenue trajectory", "Finance", "Pipeline supports plan; watch July seasonality"],
            ["Apr 18, 2024", "Software spend increase", "Finance", "Seat growth outpacing plan; renegotiation in May"],
            ["Apr 11, 2024", "Cash runway update", "Finance", "14 months at plan; 11 months in downside case"],
            ["Apr 4, 2024", "Hiring plan vs budget", "HR / Finance", "Contractor conversions need +$25K in Q3"],
          ],
        },
        {
          name: "Monthly Packs",
          columns: ["Period", "Published", "Sections", "Status"],
          rows: [
            ["Mar 2024", "Apr 3, 2024", "5", "Published"],
            ["Feb 2024", "Mar 4, 2024", "5", "Published"],
            ["Apr 2024", "May 3, 2024", "5", "In progress"],
          ],
        },
      ]}
    />
  );
}

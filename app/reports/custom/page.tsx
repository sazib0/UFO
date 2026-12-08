import { ModulePage } from "@/components/shared/module-page";
import { BarChart2, Plus, CalendarClock } from "lucide-react";

const links = [
  {
    label: "Income Statement",
    description: "Revenue and expenses over a selected period with net profit summary.",
    href: "/cheque/financial",
  },
  {
    label: "Balance Sheet",
    description: "Assets, liabilities and equity snapshot at a point in time.",
    href: "/cheque/financial",
  },
  {
    label: "Cash Flow Statement",
    description: "Cash movements across operating, investing and financing activities.",
    href: "/cheque/financial",
  },
  {
    label: "Profit & Loss Summary",
    description: "High-level P&L with period-over-period comparison.",
    href: "/cheque/financial",
  },
  {
    label: "Expense and Revenue Breakdown",
    description: "Detailed categorization of income and spending.",
    href: "/cheque/financial",
  },
];

export default function CustomReportsPage() {
  return (
    <ModulePage
      breadcrumbs={[{ label: "Reports", href: "/reports" }, { label: "Custom Reports" }]}
      title="Custom Reports"
      description="Build a report from any data source, filter it, and save it for reuse."
      links={links}
      stats={[
        { icon: BarChart2, label: "Saved Reports", value: "7" },
        { icon: Plus, label: "Data Sources", value: "12" },
        { icon: CalendarClock, label: "Last Built", value: "2 days ago" },
      ]}
    />
  );
}

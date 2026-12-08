import { ModulePage } from "@/components/shared/module-page";
import {
  BarChart2,
  FileText,
  CalendarClock,
  Archive,
} from "lucide-react";

const links = [
  {
    label: "Cheque Reports",
    description: "Issued, cleared, outstanding and returned cheque summaries with bank reconciliation.",
    href: "/reports/cheque",
  },
  {
    label: "Payroll Reports",
    description: "Salary breakdowns, monthly payroll summaries and deductions reports.",
    href: "/reports/payroll",
  },
  {
    label: "Tax Reports",
    description: "Income tax summaries, filing status and compliance reporting.",
    href: "/reports/tax",
  },
  {
    label: "Financial Reports",
    description: "Income statement, balance sheet and cash flow reporting.",
    href: "/cheque/financial",
  },
  {
    label: "Custom Reports",
    description: "Build a custom report from any data source in the system.",
    href: "/reports/custom",
  },
  {
    label: "Scheduled Reports",
    description: "Reports that run automatically and are delivered on a schedule.",
    href: "/reports/scheduled",
  },
  {
    label: "Archive Reports",
    description: "Browse and retrieve previously generated report history.",
    href: "/reports/archive",
  },
];

export default function ReportsPage() {
  return (
    <ModulePage
      breadcrumbs={[{ label: "Reports" }]}
      title="Reports"
      description="Central hub for all reporting across every module."
      links={links}
      stats={[
        { icon: FileText, label: "Available Reports", value: "20" },
        { icon: CalendarClock, label: "Scheduled", value: "4" },
        { icon: Archive, label: "Archived", value: "128" },
        { icon: BarChart2, label: "Generated This Month", value: "36" },
      ]}
    />
  );
}

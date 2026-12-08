import { ModulePage } from "@/components/shared/module-page";
import { BarChart2, FileText, Download, CalendarClock } from "lucide-react";

const links = [
  {
    label: "Tax Reports Hub",
    description: "Income tax summary, deductions and compliance reporting.",
    href: "/reports/tax",
  },
  {
    label: "Scheduled Reports",
    description: "Automate tax report delivery.",
    href: "/reports/scheduled",
  },
  {
    label: "Archive Reports",
    description: "Retrieve a past generated report.",
    href: "/reports/archive",
  },
];

export default function TaxReportsPage() {
  return (
    <ModulePage
      breadcrumbs={[{ label: "Tax", href: "/tax" }, { label: "Tax Reports" }]}
      title="Tax Reports"
      description="Reporting hub for tax liability, deductions and compliance."
      links={links}
      stats={[
        { icon: BarChart2, label: "Report Types", value: "5" },
        { icon: FileText, label: "Generated (Month)", value: "8" },
        { icon: CalendarClock, label: "Last Generated", value: "Apr 20" },
        { icon: Download, label: "Exports (Month)", value: "5" },
      ]}
      tabs={[
        {
          name: "Liability by Type",
          columns: ["Tax Type", "Q1 2024", "Q2 2024", "YTD Total", "Change"],
          rows: [
            ["Income Tax", "$12,400", "$13,800", "$26,200", "+11%"],
            ["Sales / VAT", "$18,000", "$17,900", "$35,900", "-1%"],
            ["Payroll Tax", "$15,200", "$15,500", "$30,700", "+2%"],
            ["Total", "$45,600", "$47,200", "$92,800", "+4%"],
          ],
        },
        {
          name: "Remittance Status",
          columns: ["Period", "Due", "Paid", "Balance", "Status"],
          rows: [
            ["Mar 2024", "$30,000", "$30,000", "$0", "Paid"],
            ["Apr 2024", "$62,100", "$0", "$62,100", "Open"],
            ["May 2024", "$27,900", "$0", "$27,900", "Not yet due"],
          ],
        },
      ]}
    />
  );
}

import { ModulePage } from "@/components/shared/module-page";
import { BarChart2, FileText, Download, CalendarClock } from "lucide-react";

const links = [
  {
    label: "Payroll Reports Hub",
    description: "All payroll reports with period selection and exports.",
    href: "/reports/payroll",
  },
  {
    label: "Scheduled Reports",
    description: "Automate payroll report delivery.",
    href: "/reports/scheduled",
  },
  {
    label: "Archive Reports",
    description: "Retrieve a past generated report.",
    href: "/reports/archive",
  },
];

export default function PayrollReportsPage() {
  return (
    <ModulePage
      breadcrumbs={[{ label: "Payroll", href: "/payroll" }, { label: "Reports" }]}
      title="Payroll Reports"
      description="Reporting hub for salaries, deductions and payroll costs."
      links={links}
      stats={[
        { icon: BarChart2, label: "Report Types", value: "5" },
        { icon: FileText, label: "Generated (Month)", value: "14" },
        { icon: CalendarClock, label: "Last Generated", value: "Apr 25" },
        { icon: Download, label: "Exports (Month)", value: "9" },
      ]}
      tabs={[
        {
          name: "Monthly Summary",
          columns: ["Month", "Employees", "Gross", "Deductions", "Net", "Employer Tax"],
          rows: [
            ["Apr 2024", "86", "$584,200", "$121,400", "$462,800", "$48,900"],
            ["Mar 2024", "85", "$579,600", "$120,200", "$459,400", "$48,600"],
            ["Feb 2024", "84", "$572,400", "$118,800", "$453,600", "$47,900"],
            ["Jan 2024", "84", "$571,900", "$118,500", "$453,400", "$47,800"],
          ],
        },
        {
          name: "Department Costs",
          columns: ["Department", "Headcount", "Gross Payroll", "Benefits", "Total Cost", "Share"],
          rows: [
            ["Finance", "12", "$82,000", "$6,100", "$88,100", "15%"],
            ["Engineering", "28", "$195,000", "$14,800", "$209,800", "36%"],
            ["Marketing", "15", "$96,000", "$7,400", "$103,400", "18%"],
            ["Operations", "19", "$118,000", "$8,900", "$126,900", "22%"],
            ["HR", "12", "$93,200", "$4,000", "$97,200", "9%"],
          ],
        },
      ]}
    />
  );
}

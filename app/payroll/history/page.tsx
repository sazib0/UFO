import { ModulePage } from "@/components/shared/module-page";
import { History, FileText, DollarSign, Download } from "lucide-react";

export default function PayrollHistoryPage() {
  return (
    <ModulePage
      breadcrumbs={[{ label: "Payroll", href: "/payroll" }, { label: "Payroll History" }]}
      title="Payroll History"
      description="Completed pay runs, payslips and year-to-date totals."
      stats={[
        { icon: History, label: "Pay Runs (YTD)", value: "8" },
        { icon: DollarSign, label: "Paid (YTD)", value: "$2,284,600" },
        { icon: FileText, label: "Payslips Issued", value: "688" },
        { icon: Download, label: "Exports Available", value: "8" },
      ]}
      tabs={[
        {
          name: "Pay Runs",
          columns: ["Pay Date", "Period", "Employees", "Gross", "Deductions", "Net", "Status"],
          rows: [
            ["Apr 15, 2024", "Apr 1 - Apr 15", "86", "$292,100", "$60,700", "$231,400", "Paid"],
            ["Mar 31, 2024", "Mar 16 - Mar 31", "85", "$289,800", "$60,100", "$229,700", "Paid"],
            ["Mar 15, 2024", "Mar 1 - Mar 15", "85", "$289,800", "$60,100", "$229,700", "Paid"],
            ["Feb 29, 2024", "Feb 16 - Feb 29", "84", "$286,200", "$59,400", "$226,800", "Paid"],
            ["Feb 15, 2024", "Feb 1 - Feb 15", "84", "$286,200", "$59,400", "$226,800", "Paid"],
          ],
        },
        {
          name: "Payslips",
          columns: ["Employee", "Pay Date", "Gross", "Deductions", "Net", "Slip"],
          rows: [
            ["Sarah Johnson", "Apr 15, 2024", "$4,600", "$920", "$3,680", "PDF"],
            ["Michael Chen", "Apr 15, 2024", "$5,060", "$1,012", "$4,048", "PDF"],
            ["Emily Davis", "Apr 15, 2024", "$3,650", "$730", "$2,920", "PDF"],
            ["Robert Miller", "Apr 15, 2024", "$3,780", "$756", "$3,024", "PDF"],
            ["Lisa Anderson", "Apr 15, 2024", "$3,200", "$672", "$2,528", "PDF"],
          ],
        },
      ]}
    />
  );
}

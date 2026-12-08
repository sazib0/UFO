import { ModulePage } from "@/components/shared/module-page";
import { Receipt, Percent, FileText, DollarSign } from "lucide-react";

export default function TaxDeductionsPage() {
  return (
    <ModulePage
      breadcrumbs={[{ label: "Payroll", href: "/payroll" }, { label: "Tax Deductions" }]}
      title="Tax Deductions"
      description="Employee withholding setup and monthly tax remittance totals."
      stats={[
        { icon: Receipt, label: "Withheld (YTD)", value: "$121,400" },
        { icon: Percent, label: "Effective Rate", value: "20.8%" },
        { icon: DollarSign, label: "Employer Contribution", value: "$48,900" },
        { icon: FileText, label: "Remittances Due", value: "1" },
      ]}
      tabs={[
        {
          name: "Employee Withholding",
          columns: ["Employee", "Filing Status", "Allowances", "Fed. Rate", "State Rate", "Monthly Withheld"],
          rows: [
            ["Sarah Johnson", "Married", "2", "18%", "5%", "$1,640"],
            ["Michael Chen", "Single", "1", "22%", "5%", "$1,900"],
            ["Emily Davis", "Single", "1", "18%", "5%", "$1,360"],
            ["Robert Miller", "Married", "3", "16%", "5%", "$1,440"],
            ["Lisa Anderson", "Single", "1", "17%", "5%", "$1,280"],
          ],
        },
        {
          name: "Remittances",
          columns: ["Period", "Type", "Amount", "Due Date", "Status"],
          rows: [
            ["Mar 2024", "Federal Payroll Tax", "$61,200", "Apr 15, 2024", "Paid"],
            ["Mar 2024", "State Payroll Tax", "$14,800", "Apr 15, 2024", "Paid"],
            ["Apr 2024", "Federal Payroll Tax", "$62,100", "May 15, 2024", "Open"],
            ["Apr 2024", "State Payroll Tax", "$15,000", "May 15, 2024", "Open"],
          ],
        },
      ]}
    />
  );
}

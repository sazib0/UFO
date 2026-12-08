import { ReportPage } from "@/components/shared/report-page";
import { Users, DollarSign, CalendarClock, Receipt } from "lucide-react";

export default function PayrollReportsPage() {
  return (
    <ReportPage
      breadcrumbs={[{ label: "Reports", href: "/reports" }, { label: "Payroll Reports" }]}
      title="Payroll Reports"
      description="Salary, deduction and payroll cost reporting across the organization."
      stats={[
        { icon: Users, label: "Employees Paid", value: "86" },
        { icon: DollarSign, label: "Gross Payroll", value: "$584,200" },
        { icon: Receipt, label: "Total Deductions", value: "$121,400" },
        { icon: CalendarClock, label: "Next Pay Run", value: "Apr 30" },
      ]}
      chart={{
        label: "Monthly Payroll Cost",
        data: [
          { label: "Jan", value: 545 },
          { label: "Feb", value: 552 },
          { label: "Mar", value: 560 },
          { label: "Apr", value: 584 },
          { label: "May", value: 571 },
          { label: "Jun", value: 590 },
        ],
      }}
      table={{
        summary: [
          { label: "Overtime Cost", value: "$23,100" },
          { label: "Bonus Payouts", value: "$18,750" },
          { label: "Benefits Cost", value: "$41,200" },
          { label: "Avg. Salary", value: "$6,793/mo" },
        ],
        columns: ["Employee", "Department", "Base Salary", "Deductions", "Net Pay", "Status"],
        rows: [
          ["Sarah Johnson", "Finance", "$8,200", "$1,640", "$6,560", "Paid"],
          ["Michael Chen", "Engineering", "$9,500", "$1,900", "$7,600", "Paid"],
          ["Emily Davis", "Marketing", "$6,800", "$1,360", "$5,440", "Paid"],
          ["Robert Miller", "Operations", "$7,200", "$1,440", "$5,760", "Paid"],
          ["Lisa Anderson", "HR", "$6,400", "$1,280", "$5,120", "Paid"],
        ],
      }}
    />
  );
}

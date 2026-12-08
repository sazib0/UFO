import { ModulePage } from "@/components/shared/module-page";
import { Users, DollarSign, CalendarClock, TrendingUp } from "lucide-react";

export default function PayrollPage() {
  return (
    <ModulePage
      breadcrumbs={[{ label: "Payroll" }]}
      title="Payroll Management"
      description="Run payroll, manage employees and track compensation."
      stats={[
        { icon: Users, label: "Active Employees", value: "86" },
        { icon: DollarSign, label: "Monthly Payroll", value: "$584,200" },
        { icon: CalendarClock, label: "Next Pay Run", value: "Apr 30" },
        { icon: TrendingUp, label: "YoY Change", value: "+4.2%" },
      ]}
      links={[
        { label: "Employee Payroll", description: "Salaries, profiles and pay methods.", href: "/payroll/employee" },
        { label: "Payroll Processing", description: "Run and review payroll cycles.", href: "/payroll/processing" },
        { label: "Payroll History", description: "Past pay runs and payslips.", href: "/payroll/history" },
        { label: "Leave and Attendance", description: "Time off balances and attendance.", href: "/payroll/attendance" },
        { label: "Tax Deductions", description: "Withholding setup and totals.", href: "/payroll/tax-deductions" },
        { label: "Benefits Management", description: "Enrollment and benefit costs.", href: "/payroll/benefits" },
        { label: "Reports", description: "Payroll reporting and exports.", href: "/payroll/reports" },
        { label: "Forms", description: "New employees, bonuses and more.", href: "/payroll/forms/new-employee" },
      ]}
      tabs={[
        {
          name: "Recent Pay Runs",
          columns: ["Pay Date", "Period", "Employees", "Gross", "Deductions", "Net", "Status"],
          rows: [
            ["Apr 15, 2024", "Apr 1 - Apr 15", "86", "$292,100", "$60,700", "$231,400", "Paid"],
            ["Mar 31, 2024", "Mar 16 - Mar 31", "85", "$289,800", "$60,100", "$229,700", "Paid"],
            ["Mar 15, 2024", "Mar 1 - Mar 15", "85", "$289,800", "$60,100", "$229,700", "Paid"],
          ],
        },
        {
          name: "Pending Changes",
          columns: ["Employee", "Change", "Effective", "Requested By", "Status"],
          rows: [
            ["Michael Chen", "Salary increase to $9,500/mo", "May 1, 2024", "HR", "Pending"],
            ["Lisa Anderson", "New benefit enrollment", "May 1, 2024", "Employee", "Pending"],
            ["Robert Miller", "Department transfer", "Jun 1, 2024", "Manager", "Pending"],
          ],
        },
      ]}
    />
  );
}

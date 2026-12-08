import { ModulePage } from "@/components/shared/module-page";
import { Users, UserPlus, Building2, DollarSign } from "lucide-react";

const departments = [
  { name: "Finance", count: 12, payroll: 82000 },
  { name: "Engineering", count: 28, payroll: 195000 },
  { name: "Marketing", count: 15, payroll: 96000 },
  { name: "Operations", count: 19, payroll: 118000 },
  { name: "HR", count: 12, payroll: 93200 },
];

export default function EmployeePayrollPage() {
  return (
    <ModulePage
      breadcrumbs={[{ label: "Payroll", href: "/payroll" }, { label: "Employee Payroll" }]}
      title="Employee Payroll"
      description="Salaries, pay methods and employment details for every employee."
      stats={[
        { icon: Users, label: "Employees", value: "86" },
        { icon: UserPlus, label: "New This Quarter", value: "5" },
        { icon: Building2, label: "Departments", value: "5" },
        { icon: DollarSign, label: "Avg. Salary", value: "$6,793/mo" },
      ]}
      tabs={[
        {
          name: "Employees",
          columns: ["Employee", "Department", "Position", "Base Salary", "Pay Method", "Status"],
          rows: [
            ["Sarah Johnson", "Finance", "Controller", "$8,200", "Direct Deposit", "Active"],
            ["Michael Chen", "Engineering", "Senior Engineer", "$9,500", "Direct Deposit", "Active"],
            ["Emily Davis", "Marketing", "Marketing Manager", "$6,800", "Direct Deposit", "Active"],
            ["Robert Miller", "Operations", "Ops Lead", "$7,200", "Check", "Active"],
            ["Lisa Anderson", "HR", "HR Generalist", "$6,400", "Direct Deposit", "Active"],
            ["David Kim", "Engineering", "Engineer", "$7,800", "Direct Deposit", "On Leave"],
          ],
        },
        {
          name: "By Department",
          columns: ["Department", "Headcount", "Monthly Payroll", "Avg. Salary", "Share of Total"],
          rows: departments.map((d) => [
            d.name,
            String(d.count),
            `$${d.payroll.toLocaleString()}`,
            `$${Math.round(d.payroll / d.count).toLocaleString()}`,
            `${Math.round((d.payroll / 584200) * 100)}%`,
          ]),
        },
      ]}
    />
  );
}

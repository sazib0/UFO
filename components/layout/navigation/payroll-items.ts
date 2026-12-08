import {
  Home,
  Users,
  Calculator,
  History,
  Calendar,
  Receipt,
  Heart,
  BarChart2,
  FormInput,
} from "lucide-react";
import { SidebarItem } from "@/types/navigation";

export const payrollItems: SidebarItem = {
  icon: Users,
  label: "Payroll Management",
  href: "/payroll",
  subItems: [
    { icon: Home, label: "Dashboard", href: "/payroll" },
    { icon: Users, label: "Employee Payroll", href: "/payroll/employee" },
    { icon: Calculator, label: "Payroll Processing", href: "/payroll/processing" },
    { icon: History, label: "Payroll History", href: "/payroll/history" },
    { icon: Calendar, label: "Leave and Attendance", href: "/payroll/attendance" },
    { icon: Receipt, label: "Tax Deductions", href: "/payroll/tax-deductions" },
    { icon: Heart, label: "Benefits Management", href: "/payroll/benefits" },
    { icon: BarChart2, label: "Reports", href: "/payroll/reports" },
    {
      icon: FormInput,
      label: "Forms",
      href: "/payroll/forms",
      subItems: [
        { icon: FormInput, label: "New Employee Payroll", href: "/payroll/forms/new-employee" },
        { icon: FormInput, label: "Payroll Calculation", href: "/payroll/forms/calculation" },
        { icon: FormInput, label: "Bonus and Incentives", href: "/payroll/forms/bonus" },
        { icon: FormInput, label: "Leave Request", href: "/payroll/forms/leave" },
        { icon: FormInput, label: "Tax Deduction Entry", href: "/payroll/forms/tax-deduction" },
        { icon: FormInput, label: "Benefits Enrollment", href: "/payroll/forms/benefits" },
      ],
    },
  ],
};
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

export const reportItems: SidebarItem = {
  icon: Users,
  label: "Reports",
  href: "/reports",
  subItems: [
    { icon: Home, label: "Dashboard", href: "/reports" },
    {
      icon: FormInput,
      label: "Cheque Reports",
      href: "/reports/cheque",
      subItems: [
        { icon: FormInput, label: "Issued Cheques Summary", href: "/payroll/forms/new-employee" },
        { icon: FormInput, label: "Cheque Clearing Summary", href: "/payroll/forms/calculation" },
        { icon: FormInput, label: "Outstanding Cheques Report", href: "/payroll/forms/bonus" },
        { icon: FormInput, label: "Returned Cheques Report", href: "/payroll/forms/leave" },
        { icon: FormInput, label: "Bank Reconciliation Report", href: "/payroll/forms/tax-deduction" },
      ],
    },
        {
      icon: FormInput,
      label: "Payroll Reports",
      href: "/reports/payroll",
      subItems: [
        { icon: FormInput, label: "Employee Salary Breakdown", href: "/payroll/forms/new-employee" },
        { icon: FormInput, label: "Monthly Payroll Summary", href: "/payroll/forms/calculation" },
        { icon: FormInput, label: "Tax Deductions Report", href: "/payroll/forms/bonus" },
        { icon: FormInput, label: "Bonuses and Incentives Report", href: "/payroll/forms/leave" },
        { icon: FormInput, label: "Leave and Absence Report", href: "/payroll/forms/tax-deduction" },
      ],
    },
        {
      icon: FormInput,
      label: "Tax Reports",
      href: "/reports/tax",
      subItems: [
        { icon: FormInput, label: "Income Tax Summary", href: "/payroll/forms/new-employee" },
        { icon: FormInput, label: "Tax Deduction Report", href: "/payroll/forms/calculation" },
        { icon: FormInput, label: "Compliance and Filing Report", href: "/payroll/forms/bonus" },
        { icon: FormInput, label: "Tax Refund Report", href: "/payroll/forms/leave" },
        { icon: FormInput, label: "Audit Readiness Report", href: "/payroll/forms/tax-deduction" },
      ],
    },
        {
      icon: FormInput,
      label: "Financial Reports",
      href: "/cheque/financial",
      subItems: [
        { icon: FormInput, label: "Income Statement", href: "/payroll/forms/new-employee" },
        { icon: FormInput, label: "Balance Sheet", href: "/payroll/forms/calculation" },
        { icon: FormInput, label: "Cash Flow Statement", href: "/payroll/forms/bonus" },
        { icon: FormInput, label: "Profit & Loss Summary", href: "/payroll/forms/leave" },
        { icon: FormInput, label: "Expense and Revenue Breakdown", href: "/payroll/forms/tax-deduction" },
      ],
    },
    {
      icon: FormInput,
      label: "Custom Reports",
      href: "/reports/custom",
    },
    {
      icon: FormInput,
      label: "Scheduled Reports",
      href: "/reports/scheduled",
    },
    {
      icon: FormInput,
      label: "Archive Reports",
      href: "/reports/archive",
      subItems: [
        { icon: FormInput, label: "Past Report History", href: "/payroll/forms/new-employee" },
      ],
    },
  ],
};
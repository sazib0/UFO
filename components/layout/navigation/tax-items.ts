import {
  Home,
  Receipt,
  FileText,
  CreditCard,
  FileCheck,
  Calendar,
  Search,
  BarChart2,
  FormInput,
} from "lucide-react";
import { SidebarItem } from "@/types/navigation";

export const taxItems: SidebarItem = {
  icon: Receipt,
  label: "Tax Management",
  href: "/tax",
  subItems: [
    { icon: Home, label: "Dashboard", href: "/tax" },
    { icon: FileText, label: "Tax Filings", href: "/tax/filings" },
    { icon: CreditCard, label: "Tax Payments", href: "/tax/payments" },
    { icon: FileText, label: "Tax Documents", href: "/tax/documents" },
    { icon: FileCheck, label: "Compliance Tracker", href: "/tax/compliance" },
    { icon: Calendar, label: "Tax Calendar", href: "/tax/calendar" },
    { icon: Search, label: "Audit Management", href: "/tax/audit" },
    { icon: BarChart2, label: "Tax Reports", href: "/tax/reports" },
    {
      icon: FormInput,
      label: "Forms",
      href: "/tax/forms",
      subItems: [
        { icon: FormInput, label: "New Tax Filing", href: "/tax/forms/new-filing" },
        { icon: FormInput, label: "Tax Payment", href: "/tax/forms/payment" },
        { icon: FormInput, label: "Tax Adjustment", href: "/tax/forms/adjustment" },
        { icon: FormInput, label: "Compliance Issue Reporting", href: "/tax/forms/compliance-issue" },
        { icon: FormInput, label: "Audit Response Submission", href: "/tax/forms/audit-response" },
      ],
    },
  ],
};
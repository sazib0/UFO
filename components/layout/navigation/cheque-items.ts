import {
  Home,
  CreditCard,
  CheckCircle2,
  Clock,
  AlertTriangle,
  BookOpen,
  BarChart2,
  Link2,
  FormInput,
} from "lucide-react";
import { SidebarItem } from "@/types/navigation";

export const chequeItems: SidebarItem = {
  icon: CreditCard,
  label: "Cheque Management",
  href: "/cheques",
  subItems: [
    { icon: Home, label: "Dashboard", href: "/cheques" },
    { icon: CreditCard, label: "Cheque Issuance", href: "/cheques/issuance" },
    { icon: CheckCircle2, label: "Cheque Clearing", href: "/cheques/clearing" },
    { icon: Clock, label: "Outstanding Cheques", href: "/cheques/outstanding" },
    { icon: AlertTriangle, label: "Cheque Return Management", href: "/cheques/returns" },
    { icon: BookOpen, label: "Cheque Register", href: "/cheques/register" },
    { icon: BarChart2, label: "Cheque Reports", href: "/cheques/reports" },
    { icon: Link2, label: "Bank Account Integration", href: "/cheques/bank-integration" },
    {
      icon: FormInput,
      label: "Forms",
      href: "/cheques/forms",
      subItems: [
        { icon: FormInput, label: "New Cheque Issuance", href: "/cheques/forms/new-issuance" },
        { icon: FormInput, label: "Cheque Clearance", href: "/cheques/forms/clearance" },
        { icon: FormInput, label: "Cheque Return Entry", href: "/cheques/forms/return" },
        { icon: FormInput, label: "Cheque Cancellation", href: "/cheques/forms/cancellation" },
        { icon: FormInput, label: "Bank Account Details", href: "/cheques/forms/bank-account" },
      ],
    },
  ],
};
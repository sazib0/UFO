import {
  Home,
  Calculator,
  LineChart,
  GitBranch,
  ArrowUpDown,
  BarChart2,
  Building2,
  FileBarChart2,
  FormInput,
} from "lucide-react";
import { SidebarItem } from "@/types/navigation";

export const fpaItems: SidebarItem = {
  icon: BarChart2,
  label: "FP&A",
  href: "/fpa",
  subItems: [
    { icon: Home, label: "Dashboard", href: "/fpa" },
    { icon: Calculator, label: "Budgeting", href: "/fpa/budgeting" },
    { icon: LineChart, label: "Forecasting", href: "/fpa/forecasting" },
    { icon: GitBranch, label: "Scenario Planning", href: "/fpa/scenario-planning" },
    { icon: ArrowUpDown, label: "Variance Analysis", href: "/fpa/variance-analysis" },
    { icon: BarChart2, label: "KPIs", href: "/fpa/kpis" },
    { icon: Building2, label: "Financial Modeling", href: "/fpa/financial-modeling" },
    { icon: FileBarChart2, label: "Reports & Insights", href: "/fpa/reports" },
    {
      icon: FormInput,
      label: "Forms",
      href: "/fpa/forms",
      subItems: [
        { icon: FormInput, label: "New Budget", href: "/fpa/forms/new-budget" },
        { icon: FormInput, label: "Forecast Entry", href: "/fpa/forms/forecast-entry" },
        { icon: FormInput, label: "Scenario Planning", href: "/fpa/forms/scenario-planning" },
        { icon: FormInput, label: "Variance Explanation", href: "/fpa/forms/variance-explanation" },
        { icon: FormInput, label: "Custom KPI Setup", href: "/fpa/forms/kpi-setup" },
        { icon: FormInput, label: "Financial Model Builder", href: "/fpa/forms/model-builder" },
      ],
    },
  ],
};
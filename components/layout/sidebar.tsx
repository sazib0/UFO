"use client";

import { cn } from "@/lib/utils";
import {
  Home,
  PieChart,
  Settings,
  Menu,
  X,
  Files
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { SidebarItem, SidebarSection } from "@/types/navigation";
import { fpaItems } from "./navigation/fpa-items";
import { accountingItems } from "./navigation/accounting-items";
import { taxItems } from "./navigation/tax-items";
import { payrollItems } from "./navigation/payroll-items";
import { chequeItems } from "./navigation/cheque-items";
import { reportItems } from "./navigation/report-items";

const sidebarItems: SidebarSection[] = [
  {
    label: "Overview",
    items: [
      {
        icon: Home,
        label: "Dashboard",
        href: "/",
      },
    ],
  },
  {
    label: "Financial Management",
    items: [
      accountingItems,
      fpaItems,
      taxItems,
    ],
  },
  {
    label: "Operations",
    items: [
      payrollItems,
      chequeItems,
      reportItems
    ],
  },
  {
    label: "System",
    items: [
      {
        icon: Settings,
        label: "Settings",
        href: "/settings",
      },
            {
        icon: Files,
        label: "Documents",
        href: "/documents",
      },
    ],
  },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [expandedItems, setExpandedItems] = useState<string[]>([]);
  const pathname = usePathname();

  const toggleExpanded = (href: string) => {
    setExpandedItems(prev =>
      prev.includes(href)
        ? prev.filter(item => item !== href)
        : [...prev, href]
    );
  };

  const renderSidebarItem = (item: SidebarItem, depth = 0) => {
    const isExpanded = expandedItems.includes(item.href);
    const hasSubItems = item.subItems && item.subItems.length > 0;
    const isActive = pathname === item.href;
    const showSubItems = !collapsed && isExpanded;

    return (
      <div key={item.href}>
        <Link
          href={item.href}
          onClick={(e) => {
            if (hasSubItems) {
              e.preventDefault();
              toggleExpanded(item.href);
            }
          }}
          className={cn(
            "flex items-center px-3 py-2 text-sm transition-colors",
            isActive ? "bg-accent text-accent-foreground" : "hover:bg-accent hover:text-accent-foreground",
            collapsed ? "justify-center" : "justify-start",
            depth > 0 && "pl-8"
          )}
        >
          <item.icon className={cn("h-5 w-5", !collapsed && "mr-2")} />
          {!collapsed && <span>{item.label}</span>}
          {!collapsed && hasSubItems && (
            <span className="ml-auto">{isExpanded ? "−" : "+"}</span>
          )}
        </Link>
        {showSubItems && item.subItems?.map(subItem => renderSidebarItem(subItem, depth + 1))}
      </div>
    );
  };

  return (
    <div
      className={cn(
        "flex flex-col border-r bg-card transition-all duration-300",
        collapsed ? "w-16" : "w-64"
      )}
    >
      <div className="flex h-14 items-center border-b px-3">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md hover:bg-accent"
        >
          {collapsed ? (
            <Menu className="h-5 w-5" />
          ) : (
            <X className="h-5 w-5" />
          )}
        </button>
        {!collapsed && (
          <span className="ml-2 text-lg font-semibold">UFO</span>
        )}
      </div>
      <div className="flex-1 overflow-y-auto">
        {sidebarItems.map((section, index) => (
          <div key={index} className="py-4">
            {!collapsed && (
              <div className="mb-2 px-3 text-sm font-medium text-muted-foreground">
                {section.label}
              </div>
            )}
            <div className="space-y-1">
              {section.items.map(item => renderSidebarItem(item))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
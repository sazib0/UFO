import { LucideIcon } from "lucide-react";

export interface SidebarItem {
  icon: LucideIcon;
  label: string;
  href: string;
  subItems?: SidebarItem[];
}

export interface SidebarSection {
  label: string;
  items: SidebarItem[];
}
import { ModulePage } from "@/components/shared/module-page";
import { Search, Clock, CheckCircle2, AlertTriangle } from "lucide-react";

export default function AuditManagementPage() {
  return (
    <ModulePage
      breadcrumbs={[{ label: "Tax", href: "/tax" }, { label: "Audit Management" }]}
      title="Audit Management"
      description="Track authority audits and manage responses and evidence."
      stats={[
        { icon: Search, label: "Open Audits", value: "1" },
        { icon: Clock, label: "Response Due", value: "May 8" },
        { icon: CheckCircle2, label: "Closed (12 mo)", value: "2" },
        { icon: AlertTriangle, label: "Findings", value: "1" },
      ]}
      alert={{
        title: "Audit response in progress",
        description: "The payroll tax variance notice needs a response by May 8, 2024. Draft is under review by the controller.",
      }}
      tabs={[
        {
          name: "Audits",
          columns: ["Audit", "Scope", "Opened", "Status", "Findings"],
          rows: [
            ["Payroll Tax Variance Review", "Q1 2024 payroll remittances", "Apr 8, 2024", "Response in progress", "1 minor"],
            ["Sales Tax Spot Check", "Mar 2024 returns", "Feb 2, 2024", "Closed - no findings", "0"],
            ["VAT Desk Review", "FY 2023", "Nov 10, 2023", "Closed - no findings", "0"],
          ],
        },
        {
          name: "Evidence Requests",
          columns: ["Audit", "Requested Item", "Requested On", "Provided On", "Status"],
          rows: [
            ["Payroll Tax Variance Review", "Apr payroll register", "Apr 18, 2024", "Apr 22, 2024", "Provided"],
            ["Payroll Tax Variance Review", "Q1 bank statements", "Apr 18, 2024", "-", "Pending"],
          ],
        },
      ]}
    />
  );
}

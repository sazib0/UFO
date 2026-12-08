import { ModulePage } from "@/components/shared/module-page";
import { ShieldCheck, AlertTriangle, CheckCircle2, Percent } from "lucide-react";

export default function ComplianceTrackerPage() {
  return (
    <ModulePage
      breadcrumbs={[{ label: "Tax", href: "/tax" }, { label: "Compliance Tracker" }]}
      title="Compliance Tracker"
      description="Every tax obligation and where it stands."
      stats={[
        { icon: ShieldCheck, label: "Compliance Score", value: "98%" },
        { icon: CheckCircle2, label: "Obligations Met", value: "26" },
        { icon: AlertTriangle, label: "At Risk", value: "1" },
        { icon: Percent, label: "On-time Rate", value: "100%" },
      ]}
      alert={{
        title: "1 obligation at risk",
        description: "The Q2 income tax return has no assigned preparer yet. Deadline: July 15, 2024.",
      }}
      tabs={[
        {
          name: "Obligations",
          columns: ["Obligation", "Frequency", "Next Due", "Owner", "Status"],
          rows: [
            ["Income Tax Return", "Quarterly", "Jul 15, 2024", "Unassigned", "At risk"],
            ["VAT Return", "Monthly", "May 20, 2024", "S. Johnson", "On track"],
            ["Payroll Tax Remittance", "Monthly", "May 15, 2024", "Payroll", "On track"],
            ["Sales Tax Return", "Monthly", "May 20, 2024", "S. Johnson", "On track"],
            ["Annual Report Filing", "Yearly", "Sep 1, 2024", "Legal", "On track"],
          ],
        },
        {
          name: "History",
          columns: ["Period", "Obligation", "Result", "Completed On"],
          rows: [
            ["Q1 2024", "Income Tax Return", "Accepted", "Apr 12, 2024"],
            ["Mar 2024", "VAT Return", "Accepted", "Apr 19, 2024"],
            ["Q1 2024", "Payroll Tax Return", "Accepted", "Apr 14, 2024"],
            ["FY 2023", "Annual Report Filing", "Accepted", "Aug 28, 2023"],
          ],
        },
      ]}
    />
  );
}

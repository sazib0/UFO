import { ModulePage } from "@/components/shared/module-page";
import { Receipt, FileText, CalendarClock, ShieldCheck } from "lucide-react";

export default function TaxPage() {
  return (
    <ModulePage
      breadcrumbs={[{ label: "Tax" }]}
      title="Tax Management"
      description="Filings, payments, compliance and audit management in one place."
      stats={[
        { icon: Receipt, label: "Tax Liability (YTD)", value: "$45,678" },
        { icon: FileText, label: "Open Filings", value: "2" },
        { icon: CalendarClock, label: "Next Deadline", value: "Jan 31" },
        { icon: ShieldCheck, label: "Compliance Score", value: "98%" },
      ]}
      links={[
        { label: "Tax Filings", description: "Prepare and track filings.", href: "/tax/filings" },
        { label: "Tax Payments", description: "Record and schedule payments.", href: "/tax/payments" },
        { label: "Tax Documents", description: "Returns, certificates and letters.", href: "/tax/documents" },
        { label: "Compliance Tracker", description: "Obligations and their status.", href: "/tax/compliance" },
        { label: "Tax Calendar", description: "Deadlines by month.", href: "/tax/calendar" },
        { label: "Audit Management", description: "Audits and responses.", href: "/tax/audit" },
        { label: "Tax Reports", description: "Liability and remittance reports.", href: "/tax/reports" },
      ]}
      tabs={[
        {
          name: "Upcoming Deadlines",
          columns: ["Obligation", "Period", "Amount", "Due Date", "Status"],
          rows: [
            ["Income Tax Return", "Q2 2024", "$13,800", "Jul 15, 2024", "Not started"],
            ["VAT Return", "Apr 2024", "$9,600", "May 20, 2024", "In progress"],
            ["Payroll Tax Remittance", "Apr 2024", "$62,100", "May 15, 2024", "Ready to file"],
          ],
        },
      ]}
    />
  );
}

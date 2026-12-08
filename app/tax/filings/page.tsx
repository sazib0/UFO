import { ModulePage } from "@/components/shared/module-page";
import { FileText, Clock, CheckCircle2, AlertTriangle } from "lucide-react";

export default function TaxFilingsPage() {
  return (
    <ModulePage
      breadcrumbs={[{ label: "Tax", href: "/tax" }, { label: "Tax Filings" }]}
      title="Tax Filings"
      description="Prepare, review and submit tax filings."
      stats={[
        { icon: FileText, label: "Filings (Year)", value: "14" },
        { icon: Clock, label: "In Preparation", value: "2" },
        { icon: CheckCircle2, label: "Submitted", value: "12" },
        { icon: AlertTriangle, label: "Late Filings", value: "0" },
      ]}
      tabs={[
        {
          name: "All Filings",
          columns: ["Filing", "Period", "Liability", "Due Date", "Filed On", "Status"],
          rows: [
            ["Income Tax Return", "Q1 2024", "$12,400", "Apr 15, 2024", "Apr 12, 2024", "Accepted"],
            ["Sales Tax Return", "Mar 2024", "$8,900", "Apr 20, 2024", "Apr 18, 2024", "Accepted"],
            ["Payroll Tax Return", "Q1 2024", "$15,200", "Apr 15, 2024", "Apr 14, 2024", "Accepted"],
            ["VAT Return", "Mar 2024", "$9,100", "Apr 20, 2024", "Apr 19, 2024", "Accepted"],
            ["Income Tax Return", "Q2 2024", "$13,800", "Jul 15, 2024", "-", "Draft"],
          ],
        },
        {
          name: "Drafts",
          columns: ["Filing", "Period", "Prepared By", "Reviewed", "Action Needed"],
          rows: [
            ["Income Tax Return Q2", "Q2 2024", "S. Johnson", "No", "Finalize revenue figures"],
            ["VAT Return Apr", "Apr 2024", "System", "No", "Attach supporting invoices"],
          ],
        },
      ]}
    />
  );
}

import { ModulePage } from "@/components/shared/module-page";
import { History, ShieldCheck, AlertTriangle, Search } from "lucide-react";

export default function AuditTrailPage() {
  return (
    <ModulePage
      breadcrumbs={[{ label: "Accounting", href: "/accounting" }, { label: "Audit Trail" }]}
      title="Audit Trail"
      description="Every change to financial records, with who made it and when."
      stats={[
        { icon: History, label: "Events (30 days)", value: "1,284" },
        { icon: ShieldCheck, label: "Compliance Checks", value: "Passed" },
        { icon: AlertTriangle, label: "Flagged Changes", value: "3" },
        { icon: Search, label: "Open Investigations", value: "0" },
      ]}
      tabs={[
        {
          name: "Recent Activity",
          columns: ["Timestamp", "User", "Action", "Record", "Details"],
          rows: [
            ["Apr 26, 2024 14:32", "s.johnson", "Updated", "Journal Entry JE-1042", "Changed amount $5,000 to $5,500"],
            ["Apr 26, 2024 13:10", "system", "Created", "Invoice INV-2024-032", "Auto-generated from billing"],
            ["Apr 26, 2024 11:45", "m.chen", "Approved", "Bill BILL-0188", "Approved payment of $7,250"],
            ["Apr 25, 2024 16:20", "e.davis", "Deleted", "Transaction TRX-2077", "Duplicate entry removed"],
            ["Apr 25, 2024 09:02", "system", "Reconciled", "Bank Statement Apr", "142 items matched"],
          ],
        },
        {
          name: "Flagged Changes",
          columns: ["Timestamp", "User", "Record", "Reason", "Status"],
          rows: [
            ["Apr 24, 2024 18:44", "r.miller", "Vendor bank details changed", "High-risk field modified", "Under review"],
            ["Apr 22, 2024 22:03", "s.johnson", "Journal entry posted after hours", "Unusual activity time", "Cleared"],
            ["Apr 20, 2024 15:37", "m.chen", "Credit note over $10,000", "Approval threshold exceeded", "Cleared"],
          ],
        },
      ]}
    />
  );
}

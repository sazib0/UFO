import { ReportPage } from "@/components/shared/report-page";
import { CreditCard, CheckCircle2, Clock, AlertTriangle } from "lucide-react";

export default function ChequeReportsPage() {
  return (
    <ReportPage
      breadcrumbs={[{ label: "Reports", href: "/reports" }, { label: "Cheque Reports" }]}
      title="Cheque Reports"
      description="Summaries of issued, cleared, outstanding and returned cheques."
      stats={[
        { icon: CreditCard, label: "Issued", value: "$412,300" },
        { icon: CheckCircle2, label: "Cleared", value: "$348,900" },
        { icon: Clock, label: "Outstanding", value: "$52,400" },
        { icon: AlertTriangle, label: "Returned", value: "$11,000" },
      ]}
      chart={{
        label: "Cheques Issued by Month",
        data: [
          { label: "Jan", value: 62 },
          { label: "Feb", value: 48 },
          { label: "Mar", value: 75 },
          { label: "Apr", value: 58 },
          { label: "May", value: 83 },
          { label: "Jun", value: 66 },
        ],
      }}
      table={{
        summary: [
          { label: "Avg. Clearance Time", value: "2.4 days" },
          { label: "Post-dated Value", value: "$18,200" },
          { label: "Bank Fees", value: "$340" },
          { label: "Reconciliation Status", value: "Pending" },
        ],
        columns: ["Cheque No.", "Payee", "Issue Date", "Due Date", "Amount", "Status"],
        rows: [
          ["CHQ-1042", "Office Supplies Co.", "Apr 1, 2024", "May 1, 2024", "$5,000", "Cleared"],
          ["CHQ-1043", "IT Services Ltd.", "Apr 2, 2024", "Apr 15, 2024", "$12,500", "Cleared"],
          ["CHQ-1044", "Marketing Agency", "Apr 3, 2024", "Apr 10, 2024", "$7,500", "Outstanding"],
          ["CHQ-1045", "Utilities Corp", "Apr 4, 2024", "May 5, 2024", "$2,500", "Issued"],
          ["CHQ-1046", "Landlord Properties", "Apr 5, 2024", "Apr 30, 2024", "$9,000", "Cleared"],
          ["CHQ-1047", "Staff Payroll", "Apr 28, 2024", "Apr 30, 2024", "$58,400", "Issued"],
        ],
      }}
    />
  );
}

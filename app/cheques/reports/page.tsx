import { ReportPage } from "@/components/shared/report-page";
import { CreditCard, CheckCircle2, Clock, AlertTriangle } from "lucide-react";

export default function ChequeReportsPage() {
  return (
    <ReportPage
      breadcrumbs={[{ label: "Cheques", href: "/cheques" }, { label: "Cheque Reports" }]}
      title="Cheque Reports"
      description="Issuance, clearing and outstanding cheque reporting."
      stats={[
        { icon: CreditCard, label: "Issued (QTD)", value: "$412,300" },
        { icon: CheckCircle2, label: "Cleared (QTD)", value: "$348,900" },
        { icon: Clock, label: "Outstanding", value: "$52,400" },
        { icon: AlertTriangle, label: "Returned", value: "$11,000" },
      ]}
      chart={{
        label: "Outstanding Value by Week",
        data: [
          { label: "W1", value: 61 },
          { label: "W2", value: 54 },
          { label: "W3", value: 47 },
          { label: "W4", value: 52 },
        ],
      }}
      table={{
        summary: [
          { label: "Avg. Issue to Clear", value: "6.2 days" },
          { label: "Largest Open Cheque", value: "$12,500" },
          { label: "Aging > 90 Days", value: "$4,100" },
          { label: "Bank Fees (Month)", value: "$340" },
        ],
        columns: ["Report", "Period", "Cheques", "Total Value", "Status"],
        rows: [
          ["Issued Cheques Summary", "Apr 2024", "18", "$119,400", "Ready"],
          ["Cheque Clearing Summary", "Apr 2024", "14", "$96,800", "Ready"],
          ["Outstanding Cheques Report", "Apr 2024", "12", "$52,400", "Ready"],
          ["Returned Cheques Report", "Q1-Q2 2024", "6", "$11,000", "Ready"],
          ["Bank Reconciliation Report", "Mar 2024", "-", "$0 variance", "Finalized"],
        ],
      }}
    />
  );
}

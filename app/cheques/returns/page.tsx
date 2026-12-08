import { ModulePage } from "@/components/shared/module-page";
import { AlertTriangle, Undo2, DollarSign, Clock } from "lucide-react";

export default function ChequeReturnsPage() {
  return (
    <ModulePage
      breadcrumbs={[{ label: "Cheques", href: "/cheques" }, { label: "Cheque Return Management" }]}
      title="Cheque Return Management"
      description="Handle returned cheques, reissue and record recovery."
      stats={[
        { icon: AlertTriangle, label: "Returned (YTD)", value: "6" },
        { icon: DollarSign, label: "Returned Value", value: "$11,000" },
        { icon: Undo2, label: "Reissued", value: "4" },
        { icon: Clock, label: "Avg. Resolution", value: "5 days" },
      ]}
      alert={{
        title: "2 returns unresolved",
        description: "CHQ-1012 ($3,000) and CHQ-1035 ($2,200) are still awaiting reissue or recovery.",
      }}
      tabs={[
        {
          name: "Returned Cheques",
          columns: ["Cheque No.", "Payee", "Amount", "Return Reason", "Returned On", "Status"],
          rows: [
            ["CHQ-1012", "Marketing Agency", "$3,000", "Insufficient funds", "Apr 18, 2024", "Open"],
            ["CHQ-1035", "Utilities Corp", "$2,200", "Insufficient funds", "Apr 21, 2024", "Open"],
            ["CHQ-0998", "IT Services Ltd.", "$3,800", "Stale (older than 6 months)", "Apr 5, 2024", "Reissued"],
            ["CHQ-0987", "Office Supplies Co.", "$1,000", "Account closed", "Mar 22, 2024", "Recovered"],
            ["CHQ-0964", "Landlord Properties", "$1,000", "Payment stopped", "Feb 14, 2024", "Written off"],
          ],
        },
        {
          name: "Recovery Actions",
          columns: ["Cheque No.", "Action", "Date", "Result"],
          rows: [
            ["CHQ-1012", "Payee contacted for re-deposit", "Apr 22, 2024", "Awaiting response"],
            ["CHQ-1035", "Reissuance initiated", "Apr 24, 2024", "Pending approval"],
            ["CHQ-0998", "Replacement cheque issued", "Apr 8, 2024", "Completed"],
          ],
        },
      ]}
    />
  );
}

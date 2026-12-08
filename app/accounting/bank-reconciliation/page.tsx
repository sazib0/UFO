import { ModulePage } from "@/components/shared/module-page";
import { CheckCircle2, AlertTriangle, Clock, DollarSign } from "lucide-react";

export default function BankReconciliationPage() {
  return (
    <ModulePage
      breadcrumbs={[{ label: "Accounting", href: "/accounting" }, { label: "Bank Reconciliation" }]}
      title="Bank Reconciliation"
      description="Match your book records against bank statements and resolve differences."
      stats={[
        { icon: CheckCircle2, label: "Matched", value: "142" },
        { icon: AlertTriangle, label: "Unmatched", value: "8" },
        { icon: DollarSign, label: "Unreconciled Amount", value: "$4,850" },
        { icon: Clock, label: "Last Statement", value: "Apr 25" },
      ]}
      tabs={[
        {
          name: "Unmatched",
          description: "Items in your books that have not been matched to the bank statement.",
          columns: ["Date", "Type", "Reference", "Description", "Amount"],
          rows: [
            ["Apr 24, 2024", "Payment", "TRX-2081", "Card processing fee", "-$45.00"],
            ["Apr 24, 2024", "Receipt", "INV-2024-018", "Acme Corp payment", "$12,000.00"],
            ["Apr 25, 2024", "Payment", "TRX-2093", "Bank transfer charge", "-$25.00"],
            ["Apr 25, 2024", "Receipt", "INV-2024-021", "Globex Ltd payment", "$8,300.00"],
          ],
        },
        {
          name: "Statement Lines",
          columns: ["Date", "Description", "Bank Amount", "Book Amount", "Difference"],
          rows: [
            ["Apr 20, 2024", "Direct deposit - payroll", "-$58,400.00", "-$58,400.00", "$0.00"],
            ["Apr 22, 2024", "Customer wire transfer", "$25,000.00", "$25,000.00", "$0.00"],
            ["Apr 24, 2024", "Card processing fee", "-$45.00", "$0.00", "-$45.00"],
            ["Apr 25, 2024", "Bank transfer charge", "-$25.00", "$0.00", "-$25.00"],
          ],
        },
      ]}
    />
  );
}

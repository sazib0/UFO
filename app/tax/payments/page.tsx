import { ModulePage } from "@/components/shared/module-page";
import { CreditCard, CheckCircle2, Clock, DollarSign } from "lucide-react";

export default function TaxPaymentsPage() {
  return (
    <ModulePage
      breadcrumbs={[{ label: "Tax", href: "/tax" }, { label: "Tax Payments" }]}
      title="Tax Payments"
      description="Record and schedule tax payments to the authorities."
      stats={[
        { icon: DollarSign, label: "Paid (YTD)", value: "$41,400" },
        { icon: Clock, label: "Scheduled", value: "$22,900" },
        { icon: CreditCard, label: "Payment Methods", value: "3" },
        { icon: CheckCircle2, label: "Confirmations", value: "12 / 12" },
      ]}
      tabs={[
        {
          name: "Payments",
          columns: ["Payment", "Obligation", "Period", "Amount", "Paid On", "Method", "Status"],
          rows: [
            ["PAY-TAX-018", "Income Tax Q1", "Q1 2024", "$12,400", "Apr 12, 2024", "EFT", "Confirmed"],
            ["PAY-TAX-017", "Sales Tax Mar", "Mar 2024", "$8,900", "Apr 18, 2024", "EFT", "Confirmed"],
            ["PAY-TAX-016", "Payroll Tax Q1", "Q1 2024", "$15,200", "Apr 14, 2024", "EFT", "Confirmed"],
            ["PAY-TAX-019", "VAT Apr", "Apr 2024", "$9,600", "-", "EFT", "Scheduled"],
            ["PAY-TAX-020", "Income Tax Q2", "Q2 2024", "$13,800", "-", "EFT", "Scheduled"],
          ],
        },
      ]}
    />
  );
}

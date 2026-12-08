import { ModulePage } from "@/components/shared/module-page";
import { BookOpen, CreditCard, CheckCircle2, Clock } from "lucide-react";

export default function ChequeRegisterPage() {
  return (
    <ModulePage
      breadcrumbs={[{ label: "Cheques", href: "/cheques" }, { label: "Cheque Register" }]}
      title="Cheque Register"
      description="Every cheque in the system, from issuance through clearing."
      stats={[
        { icon: BookOpen, label: "Total Cheques", value: "412" },
        { icon: CreditCard, label: "Issued (Month)", value: "18" },
        { icon: CheckCircle2, label: "Cleared (Month)", value: "14" },
        { icon: Clock, label: "Still Outstanding", value: "12" },
      ]}
      tabs={[
        {
          name: "All Cheques",
          columns: ["Cheque No.", "Payee", "Account", "Issue Date", "Amount", "Status"],
          rows: [
            ["CHQ-1047", "Staff Payroll", "Operating ****4821", "Apr 28, 2024", "$58,400", "Issued"],
            ["CHQ-1046", "Landlord Properties", "Operating ****4821", "Apr 5, 2024", "$9,000", "Cleared"],
            ["CHQ-1045", "Utilities Corp", "Operating ****4821", "Apr 4, 2024", "$2,500", "Issued"],
            ["CHQ-1044", "Marketing Agency", "Operating ****4821", "Apr 3, 2024", "$7,500", "Outstanding"],
            ["CHQ-1043", "IT Services Ltd.", "Operating ****4821", "Apr 2, 2024", "$12,500", "Cleared"],
            ["CHQ-1042", "Office Supplies Co.", "Operating ****4821", "Apr 1, 2024", "$5,000", "Cleared"],
          ],
        },
        {
          name: "By Account",
          columns: ["Account", "Issued (Month)", "Cleared (Month)", "Outstanding Value", "Last Used"],
          rows: [
            ["Operating ****4821", "14", "11", "$18,200", "Apr 28, 2024"],
            ["Payroll ****7702", "3", "2", "$0", "Apr 15, 2024"],
            ["Savings ****1194", "1", "1", "$0", "Mar 12, 2024"],
          ],
        },
      ]}
    />
  );
}

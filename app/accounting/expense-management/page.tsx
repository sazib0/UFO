import { ModulePage } from "@/components/shared/module-page";
import { Wallet, FileText, Clock, CheckCircle2 } from "lucide-react";

export default function ExpenseManagementPage() {
  return (
    <ModulePage
      breadcrumbs={[{ label: "Accounting", href: "/accounting" }, { label: "Expense Management" }]}
      title="Expense Management"
      description="Track, approve and reimburse employee and business expenses."
      stats={[
        { icon: Wallet, label: "This Month", value: "$38,420" },
        { icon: Clock, label: "Pending Approval", value: "9" },
        { icon: CheckCircle2, label: "Approved", value: "31" },
        { icon: FileText, label: "Reimbursed", value: "$12,300" },
      ]}
      tabs={[
        {
          name: "Claims",
          columns: ["Employee", "Date", "Category", "Description", "Amount", "Status"],
          rows: [
            ["Sarah Johnson", "Apr 22, 2024", "Travel", "Client visit airfare", "$850.00", "Pending"],
            ["Michael Chen", "Apr 21, 2024", "Software", "Annual license renewal", "$1,200.00", "Approved"],
            ["Emily Davis", "Apr 20, 2024", "Meals", "Team offsite lunch", "$184.00", "Reimbursed"],
            ["Robert Miller", "Apr 18, 2024", "Office", "Printer toner", "$92.00", "Reimbursed"],
            ["Lisa Anderson", "Apr 15, 2024", "Training", "Conference ticket", "$650.00", "Pending"],
          ],
        },
        {
          name: "By Category",
          columns: ["Category", "This Month", "Last Month", "Budget", "Utilization"],
          rows: [
            ["Travel", "$12,400", "$10,900", "$15,000", "83%"],
            ["Software", "$9,800", "$9,200", "$10,000", "98%"],
            ["Meals & Entertainment", "$4,120", "$5,010", "$6,000", "69%"],
            ["Office Supplies", "$2,300", "$2,850", "$3,000", "77%"],
            ["Training", "$9,800", "$3,000", "$12,000", "82%"],
          ],
        },
      ]}
    />
  );
}

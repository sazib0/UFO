import { ModulePage } from "@/components/shared/module-page";
import { PlayCircle, Clock, CheckCircle2, AlertTriangle } from "lucide-react";

export default function PayrollProcessingPage() {
  return (
    <ModulePage
      breadcrumbs={[{ label: "Payroll", href: "/payroll" }, { label: "Payroll Processing" }]}
      title="Payroll Processing"
      description="Run the payroll cycle: preview, approve and submit payments."
      stats={[
        { icon: PlayCircle, label: "Current Cycle", value: "Apr 16 - 30" },
        { icon: Clock, label: "Preview Ready In", value: "2 days" },
        { icon: CheckCircle2, label: "Approvals", value: "2 / 3" },
        { icon: AlertTriangle, label: "Exceptions", value: "1" },
      ]}
      alert={{
        title: "1 exception needs attention",
        description: "David Kim is on unpaid leave for 3 days of this cycle. Confirm proration before approving.",
      }}
      tabs={[
        {
          name: "Cycle Preview",
          columns: ["Employee", "Base Pay", "Overtime", "Bonus", "Deductions", "Net Pay"],
          rows: [
            ["Sarah Johnson", "$4,100", "$0", "$500", "$920", "$3,680"],
            ["Michael Chen", "$4,750", "$310", "$0", "$1,012", "$4,048"],
            ["Emily Davis", "$3,400", "$0", "$250", "$730", "$2,920"],
            ["Robert Miller", "$3,600", "$180", "$0", "$756", "$3,024"],
            ["Lisa Anderson", "$3,200", "$0", "$0", "$672", "$2,528"],
          ],
        },
        {
          name: "Checklist",
          columns: ["Step", "Owner", "Due", "Status"],
          rows: [
            ["Collect time entries", "Managers", "Apr 27", "Complete"],
            ["Calculate payroll", "Payroll", "Apr 28", "Complete"],
            ["Review exceptions", "Payroll", "Apr 29", "In Progress"],
            ["Final approval", "Controller", "Apr 29", "Pending"],
            ["Submit payments", "Payroll", "Apr 30", "Pending"],
          ],
        },
      ]}
    />
  );
}

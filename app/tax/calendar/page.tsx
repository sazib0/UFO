import { ModulePage } from "@/components/shared/module-page";
import { CalendarClock, Bell, CheckCircle2, AlertTriangle } from "lucide-react";

export default function TaxCalendarPage() {
  return (
    <ModulePage
      breadcrumbs={[{ label: "Tax", href: "/tax" }, { label: "Tax Calendar" }]}
      title="Tax Calendar"
      description="All tax deadlines in one calendar view."
      stats={[
        { icon: CalendarClock, label: "Deadlines (90 days)", value: "7" },
        { icon: Bell, label: "Reminders Set", value: "7" },
        { icon: AlertTriangle, label: "Within 30 Days", value: "2" },
        { icon: CheckCircle2, label: "Completed (YTD)", value: "12" },
      ]}
      tabs={[
        {
          name: "May 2024",
          columns: ["Date", "Obligation", "Amount", "Owner", "Status"],
          rows: [
            ["May 15, 2024", "Payroll Tax Remittance (Apr)", "$62,100", "Payroll", "Ready to file"],
            ["May 20, 2024", "VAT Return (Apr)", "$9,600", "S. Johnson", "In progress"],
            ["May 20, 2024", "Sales Tax Return (Apr)", "$8,300", "S. Johnson", "In progress"],
          ],
        },
        {
          name: "June - July 2024",
          columns: ["Date", "Obligation", "Amount", "Owner", "Status"],
          rows: [
            ["Jun 17, 2024", "Payroll Tax Remittance (May)", "$61,000", "Payroll", "Not started"],
            ["Jun 20, 2024", "VAT Return (May)", "$10,100", "S. Johnson", "Not started"],
            ["Jul 15, 2024", "Income Tax Return (Q2)", "$13,800", "Unassigned", "Not started"],
          ],
        },
      ]}
    />
  );
}

import { ReportPage } from "@/components/shared/report-page";
import { CalendarClock, CheckCircle2, Mail, PauseCircle } from "lucide-react";

export default function ScheduledReportsPage() {
  return (
    <ReportPage
      breadcrumbs={[{ label: "Reports", href: "/reports" }, { label: "Scheduled Reports" }]}
      title="Scheduled Reports"
      description="Reports that run automatically and are emailed to recipients on a schedule."
      stats={[
        { icon: CalendarClock, label: "Active Schedules", value: "4" },
        { icon: PauseCircle, label: "Paused", value: "1" },
        { icon: CheckCircle2, label: "Successful Runs", value: "98%" },
        { icon: Mail, label: "Recipients", value: "11" },
      ]}
      table={{
        columns: ["Report", "Frequency", "Next Run", "Recipients", "Format", "Status"],
        rows: [
          ["Monthly Payroll Summary", "Monthly", "May 1, 2024", "3", "PDF", "Active"],
          ["Accounts Aging", "Weekly (Mon)", "Apr 29, 2024", "2", "Excel", "Active"],
          ["Cheque Clearance Report", "Daily", "Apr 27, 2024", "4", "PDF", "Active"],
          ["Tax Compliance Dashboard", "Quarterly", "Jul 1, 2024", "2", "PDF", "Active"],
          ["Budget Variance Report", "Monthly", "May 3, 2024", "3", "Excel", "Paused"],
        ],
      }}
    />
  );
}

import { ModulePage } from "@/components/shared/module-page";
import { CalendarCheck, Clock, Plane, AlertTriangle } from "lucide-react";

export default function LeaveAttendancePage() {
  return (
    <ModulePage
      breadcrumbs={[{ label: "Payroll", href: "/payroll" }, { label: "Leave and Attendance" }]}
      title="Leave and Attendance"
      description="Attendance records, time-off requests and leave balances."
      stats={[
        { icon: CalendarCheck, label: "Attendance Rate", value: "97.8%" },
        { icon: Clock, label: "Overtime Hours (Month)", value: "184" },
        { icon: Plane, label: "On Leave Today", value: "4" },
        { icon: AlertTriangle, label: "Late Arrivals (Month)", value: "12" },
      ]}
      tabs={[
        {
          name: "Pending Requests",
          columns: ["Employee", "Type", "From", "To", "Days", "Status"],
          rows: [
            ["Michael Chen", "Vacation", "May 6, 2024", "May 10, 2024", "5", "Pending"],
            ["Emily Davis", "Sick Leave", "Apr 29, 2024", "Apr 30, 2024", "2", "Pending"],
            ["Robert Miller", "Unpaid Leave", "May 13, 2024", "May 15, 2024", "3", "Pending"],
            ["Lisa Anderson", "Parental", "Jun 3, 2024", "Aug 30, 2024", "60", "Review"],
          ],
        },
        {
          name: "Leave Balances",
          columns: ["Employee", "Vacation", "Sick", "Personal", "Carryover Risk"],
          rows: [
            ["Sarah Johnson", "14 days", "8 days", "3 days", "None"],
            ["Michael Chen", "5 days", "6 days", "2 days", "5 days expire Jun 30"],
            ["Emily Davis", "18 days", "10 days", "5 days", "None"],
            ["Robert Miller", "2 days", "4 days", "0 days", "2 days expire Jun 30"],
          ],
        },
      ]}
    />
  );
}

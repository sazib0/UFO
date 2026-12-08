import { FormPage } from "@/components/shared/form-page";

export default function LeaveRequestPage() {
  return (
    <FormPage
      breadcrumbs={[
        { label: "Payroll", href: "/payroll" },
        { label: "Forms", href: "/payroll/forms/new-employee" },
        { label: "Leave Request" },
      ]}
      title="Leave Request"
      description="Request time off and see how it affects payroll."
      submitLabel="Submit Request"
      sections={[
        {
          title: "Leave Details",
          fields: [
            { name: "employee", label: "Employee", type: "select", options: ["Sarah Johnson", "Michael Chen", "Emily Davis", "Robert Miller", "Lisa Anderson"] },
            { name: "leaveType", label: "Leave Type", type: "select", options: ["Vacation", "Sick Leave", "Personal Day", "Parental Leave", "Unpaid Leave", "Jury Duty"] },
            { name: "startDate", label: "First Day", type: "date" },
            { name: "endDate", label: "Last Day", type: "date" },
            { name: "totalDays", label: "Total Working Days", type: "number", placeholder: "e.g. 5" },
            { name: "paidStatus", label: "Paid or Unpaid", type: "select", options: ["Paid (from balance)", "Unpaid"] },
            { name: "coverage", label: "Coverage Plan", type: "textarea", placeholder: "Who covers responsibilities while away" },
          ],
        },
      ]}
      guidelines={[
        "Vacation over 10 consecutive days needs extra notice.",
        "Unpaid leave of 5+ days affects benefits eligibility.",
        "Requests are confirmed only after manager and HR approval.",
      ]}
      relatedLinks={[
        { label: "Leave and Attendance", description: "See balances and requests.", href: "/payroll/attendance" },
        { label: "Payroll Calculation", description: "How leave affects the run.", href: "/payroll/forms/calculation" },
        { label: "Benefits Management", description: "Eligibility rules.", href: "/payroll/benefits" },
      ]}
    />
  );
}

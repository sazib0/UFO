import { ReportPage } from "@/components/shared/report-page";
import { Receipt, FileCheck, CalendarClock, ShieldCheck } from "lucide-react";

export default function TaxReportsPage() {
  return (
    <ReportPage
      breadcrumbs={[{ label: "Reports", href: "/reports" }, { label: "Tax Reports" }]}
      title="Tax Reports"
      description="Tax liability, filing status and compliance reporting."
      stats={[
        { icon: Receipt, label: "Tax Liability (YTD)", value: "$45,678" },
        { icon: FileCheck, label: "Filings Submitted", value: "12 / 14" },
        { icon: CalendarClock, label: "Next Deadline", value: "Jan 31" },
        { icon: ShieldCheck, label: "Compliance Score", value: "98%" },
      ]}
      chart={{
        label: "Tax Paid by Quarter",
        data: [
          { label: "Q1", value: 9800 },
          { label: "Q2", value: 11200 },
          { label: "Q3", value: 10400 },
          { label: "Q4", value: 14278 },
        ],
      }}
      table={{
        summary: [
          { label: "Withholding (Payroll)", value: "$121,400" },
          { label: "Sales Tax Collected", value: "$32,890" },
          { label: "Refunds Due", value: "$4,120" },
          { label: "Open Audits", value: "1" },
        ],
        columns: ["Tax Type", "Period", "Liability", "Paid", "Status", "Due Date"],
        rows: [
          ["Income Tax", "Q1 2024", "$12,400", "$12,400", "Filed", "Apr 15, 2024"],
          ["Sales Tax", "Mar 2024", "$8,900", "$8,900", "Filed", "Apr 20, 2024"],
          ["Payroll Tax", "Mar 2024", "$15,200", "$15,200", "Filed", "Apr 15, 2024"],
          ["Income Tax", "Q2 2024", "$13,800", "$0", "Open", "Jul 15, 2024"],
          ["VAT Return", "Apr 2024", "$9,600", "$0", "Open", "May 20, 2024"],
        ],
      }}
    />
  );
}

import { ReportPage } from "@/components/shared/report-page";
import { TrendingUp, TrendingDown, DollarSign, PiggyBank } from "lucide-react";

export default function FinancialReportsPage() {
  return (
    <ReportPage
      breadcrumbs={[{ label: "Accounting", href: "/accounting" }, { label: "Financial Reports" }]}
      title="Financial Reports"
      description="Income statement, balance sheet and cash flow reporting."
      stats={[
        { icon: DollarSign, label: "Revenue (YTD)", value: "$1,234,567" },
        { icon: TrendingDown, label: "Expenses (YTD)", value: "$567,890" },
        { icon: TrendingUp, label: "Net Profit", value: "$666,677" },
        { icon: PiggyBank, label: "Cash on Hand", value: "$234,567" },
      ]}
      chart={{
        label: "Revenue vs Expenses (Monthly, $K)",
        data: [
          { label: "Jan", value: 182 },
          { label: "Feb", value: 194 },
          { label: "Mar", value: 210 },
          { label: "Apr", value: 205 },
          { label: "May", value: 221 },
          { label: "Jun", value: 232 },
        ],
      }}
      table={{
        columns: ["Line Item", "This Period", "Last Period", "Change", "Comment"],
        rows: [
          ["Product Revenue", "$412,000", "$389,000", "+5.9%", "New enterprise deals"],
          ["Service Revenue", "$118,500", "$122,300", "-3.1%", "One-off project ended"],
          ["Salaries & Wages", "$584,200", "$560,100", "+4.3%", "Two new hires"],
          ["Marketing", "$45,300", "$52,800", "-14.2%", "Campaign optimization"],
          ["Rent & Utilities", "$24,000", "$24,000", "0.0%", "Fixed lease"],
          ["Software & Tools", "$18,750", "$16,400", "+14.3%", "Added seats"],
        ],
      }}
    />
  );
}

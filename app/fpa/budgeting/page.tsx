import { ModulePage } from "@/components/shared/module-page";
import { Calculator, CheckCircle2, Clock, DollarSign } from "lucide-react";

export default function BudgetingPage() {
  return (
    <ModulePage
      breadcrumbs={[{ label: "FP&A", href: "/fpa" }, { label: "Budgeting" }]}
      title="Budgeting"
      description="Department budgets, revisions and approvals for the fiscal year."
      stats={[
        { icon: Calculator, label: "FY 2024 Budget", value: "$1,560,000" },
        { icon: CheckCircle2, label: "Approved", value: "4 / 5" },
        { icon: Clock, label: "Pending Revisions", value: "2" },
        { icon: DollarSign, label: "Remaining (YTD)", value: "$212,400" },
      ]}
      tabs={[
        {
          name: "FY 2024 Budgets",
          columns: ["Department", "Annual Budget", "Spent (YTD)", "Remaining", "Status"],
          rows: [
            ["Finance", "$275,000", "$181,600", "$93,400", "Approved"],
            ["Engineering", "$640,000", "$429,200", "$210,800", "Approved"],
            ["Marketing", "$300,000", "$194,800", "$105,200", "Approved"],
            ["Operations", "$380,000", "$253,800", "$126,200", "Revision pending"],
            ["HR", "$240,000", "$194,400", "$45,600", "Approved"],
          ],
        },
        {
          name: "Revisions",
          columns: ["Department", "Change", "Requested By", "Reason", "Status"],
          rows: [
            ["Operations", "+$12,000 (annual)", "Ops Lead", "Fleet maintenance overage", "Pending"],
            ["Marketing", "-$8,000 (annual)", "Marketing Manager", "Campaign consolidation", "Pending"],
            ["Engineering", "+$25,000 (Q3)", "CTO", "Two contractor conversions", "Approved"],
          ],
        },
      ]}
    />
  );
}

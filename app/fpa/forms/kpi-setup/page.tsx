import { FormPage } from "@/components/shared/form-page";

export default function KpiSetupPage() {
  return (
    <FormPage
      breadcrumbs={[
        { label: "FP&A", href: "/fpa" },
        { label: "Forms", href: "/fpa/forms/new-budget" },
        { label: "Custom KPI Setup" },
      ]}
      title="Custom KPI Setup"
      description="Define a new KPI, its target and how it is measured."
      submitLabel="Create KPI"
      sections={[
        {
          title: "KPI",
          fields: [
            { name: "kpiName", label: "KPI Name", placeholder: "e.g. Net Revenue Retention" },
            { name: "category", label: "Category", type: "select", options: ["Financial", "Sales", "Operations", "Customer", "People"] },
            { name: "department", label: "Owning Department", type: "select", options: ["Finance", "Engineering", "Marketing", "Operations", "HR"] },
            { name: "unit", label: "Unit", type: "select", options: ["Currency", "Percent", "Days", "Count", "Ratio"] },
            { name: "target", label: "Target", type: "number", placeholder: "Target value" },
            { name: "tolerance", label: "Tolerance %", type: "number", placeholder: "e.g. 5" },
          ],
        },
        {
          title: "Measurement",
          fields: [
            { name: "dataSource", label: "Data Source", type: "select", options: ["General Ledger", "Payroll", "CRM export", "Manual entry"] },
            { name: "frequency", label: "Measurement Frequency", type: "select", options: ["Weekly", "Monthly", "Quarterly"] },
            { name: "direction", label: "Better Means", type: "select", options: ["Higher", "Lower"] },
            { name: "definition", label: "Definition / Formula", type: "textarea", placeholder: "Exactly how this KPI is calculated" },
          ],
        },
      ]}
      guidelines={[
        "Every KPI needs a written formula to avoid disputes later.",
        "Targets are set annually and can be adjusted mid-year.",
        "KPIs appear on the dashboard the period after creation.",
      ]}
      relatedLinks={[
        { label: "KPIs", description: "See all tracked KPIs.", href: "/fpa/kpis" },
        { label: "Financial Modeling", description: "Link KPIs to drivers.", href: "/fpa/financial-modeling" },
        { label: "Reports & Insights", description: "Publish KPI commentary.", href: "/fpa/reports" },
      ]}
    />
  );
}

import { FormPage } from "@/components/shared/form-page";

export default function ComplianceIssuePage() {
  return (
    <FormPage
      breadcrumbs={[
        { label: "Tax", href: "/tax" },
        { label: "Forms", href: "/tax/forms/new-filing" },
        { label: "Compliance Issue Reporting" },
      ]}
      title="Compliance Issue Reporting"
      description="Report a compliance gap or risk so it can be tracked and resolved."
      submitLabel="Report Issue"
      sections={[
        {
          title: "Issue",
          fields: [
            { name: "area", label: "Compliance Area", type: "select", options: ["Filing deadline", "Payment", "Record keeping", "Registration", "Reporting accuracy"] },
            { name: "severity", label: "Severity", type: "select", options: ["Low", "Medium", "High", "Critical"] },
            { name: "obligation", label: "Affected Obligation", placeholder: "e.g. VAT Return Apr 2024" },
            { name: "discoveredOn", label: "Discovered On", type: "date" },
            { name: "description", label: "Description", type: "textarea", placeholder: "What is wrong, how it was found, and the potential exposure" },
          ],
        },
        {
          title: "Remediation",
          fields: [
            { name: "owner", label: "Owner", type: "select", options: ["Sarah Johnson", "Michael Chen", "Lisa Anderson", "External advisor"] },
            { name: "targetDate", label: "Target Resolution Date", type: "date" },
            { name: "interimAction", label: "Interim Action", type: "textarea", placeholder: "What is being done meanwhile" },
          ],
        },
      ]}
      guidelines={[
        "Critical issues are escalated to the controller the same day.",
        "Voluntary disclosure usually reduces penalties - act early.",
        "Resolved issues stay visible for two audit cycles.",
      ]}
      relatedLinks={[
        { label: "Compliance Tracker", description: "See obligation status.", href: "/tax/compliance" },
        { label: "Audit Management", description: "If an audit is involved.", href: "/tax/audit" },
        { label: "Tax Documents", description: "Attach evidence.", href: "/tax/documents" },
      ]}
    />
  );
}

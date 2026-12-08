import { FormPage } from "@/components/shared/form-page";

export default function AuditResponsePage() {
  return (
    <FormPage
      breadcrumbs={[
        { label: "Tax", href: "/tax" },
        { label: "Forms", href: "/tax/forms/new-filing" },
        { label: "Audit Response Submission" },
      ]}
      title="Audit Response Submission"
      description="Submit a formal response to an authority audit notice."
      submitLabel="Submit Response"
      sections={[
        {
          title: "Notice",
          fields: [
            { name: "audit", label: "Audit", type: "select", options: ["Payroll Tax Variance Review (Q1 2024)", "Other audit"] },
            { name: "noticeDate", label: "Notice Date", type: "date" },
            { name: "responseDue", label: "Response Due", type: "date" },
            { name: "noticeType", label: "Notice Type", type: "select", options: ["Information request", "Proposed assessment", "Final notice"] },
          ],
        },
        {
          title: "Response",
          fields: [
            { name: "position", label: "Position", type: "select", options: ["Agree with findings", "Partially agree", "Disagree with findings", "Request extension"] },
            { name: "responseLetter", label: "Response Letter Reference", placeholder: "Document reference in Tax Documents" },
            { name: "evidence", label: "Evidence Attached", placeholder: "List of attached documents" },
            { name: "reviewedBy", label: "Reviewed By", type: "select", options: ["Sarah Johnson (Controller)", "External advisor"] },
            { name: "explanation", label: "Explanation of Position", type: "textarea", placeholder: "Why the authority should accept this response" },
          ],
        },
      ]}
      guidelines={[
        "Never miss the response deadline - extensions are easier to get in advance.",
        "Attach evidence referenced in the letter, and nothing else.",
        "Controller sign-off is required before submission.",
      ]}
      relatedLinks={[
        { label: "Audit Management", description: "Track all audits and requests.", href: "/tax/audit" },
        { label: "Tax Documents", description: "Store the response letter.", href: "/tax/documents" },
        { label: "Audit Trail", description: "Evidence of who did what.", href: "/accounting/audit-trail" },
      ]}
    />
  );
}

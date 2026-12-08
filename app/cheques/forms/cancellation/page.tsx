import { FormPage } from "@/components/shared/form-page";

export default function ChequeCancellationPage() {
  return (
    <FormPage
      breadcrumbs={[
        { label: "Cheques", href: "/cheques" },
        { label: "Forms", href: "/cheques/forms/new-issuance" },
        { label: "Cheque Cancellation" },
      ]}
      title="Cheque Cancellation"
      description="Cancel a cheque that will not be presented to the bank."
      submitLabel="Cancel Cheque"
      sections={[
        {
          title: "Cheque",
          fields: [
            { name: "chequeNumber", label: "Cheque Number", type: "select", options: ["CHQ-1044 (Marketing Agency)", "CHQ-1045 (Utilities Corp)", "CHQ-1047 (Staff Payroll)"] },
            { name: "cancellationDate", label: "Cancellation Date", type: "date" },
            { name: "reason", label: "Reason", type: "select", options: ["Duplicate issue", "Wrong amount", "Wrong payee", "Payment stopped", "Vendor refund"] },
            { name: "replacement", label: "Replacement Needed?", type: "select", options: ["Yes - new cheque will follow", "No"] },
            { name: "approverNote", label: "Approver Note", type: "textarea", placeholder: "Cancellation approval context" },
          ],
        },
      ]}
      guidelines={[
        "Only outstanding cheques can be cancelled - cleared ones cannot.",
        "Cancellation reverses the original ledger posting.",
        "A cancelled cheque number is never reused.",
      ]}
      relatedLinks={[
        { label: "Outstanding Cheques", description: "Find the cheque first.", href: "/cheques/outstanding" },
        { label: "New Cheque Issuance", description: "Issue the replacement.", href: "/cheques/forms/new-issuance" },
        { label: "Cheque Register", description: "See full history.", href: "/cheques/register" },
      ]}
    />
  );
}

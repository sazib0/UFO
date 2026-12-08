import { FormPage } from "@/components/shared/form-page";

export default function ChequeReturnEntryPage() {
  return (
    <FormPage
      breadcrumbs={[
        { label: "Cheques", href: "/cheques" },
        { label: "Forms", href: "/cheques/forms/new-issuance" },
        { label: "Cheque Return Entry" },
      ]}
      title="Cheque Return Entry"
      description="Record a cheque that the bank returned unpaid."
      submitLabel="Record Return"
      sections={[
        {
          title: "Returned Cheque",
          fields: [
            { name: "chequeNumber", label: "Cheque Number", type: "select", options: ["CHQ-1044 (Marketing Agency)", "CHQ-1045 (Utilities Corp)", "CHQ-1047 (Staff Payroll)"] },
            { name: "returnDate", label: "Return Date", type: "date" },
            { name: "returnReason", label: "Return Reason", type: "select", options: ["Insufficient funds", "Stale cheque", "Payment stopped", "Account closed", "Signature mismatch"] },
            { name: "bankCharge", label: "Return Charge", type: "number", placeholder: "0.00" },
          ],
        },
        {
          title: "Follow-up",
          fields: [
            { name: "action", label: "Next Action", type: "select", options: ["Reissue cheque", "Request re-deposit", "Collect other payment", "Write off"] },
            { name: "notifyPayee", label: "Notify Payee", type: "select", options: ["Yes", "No"] },
            { name: "notes", label: "Notes", type: "textarea", placeholder: "Context for the return and follow-up plan" },
          ],
        },
      ]}
      guidelines={[
        "Returned cheques reopen the payable they settled.",
        "Bank charges are booked to the bank fee account.",
        "Track follow-up in Cheque Return Management.",
      ]}
      relatedLinks={[
        { label: "Cheque Return Management", description: "Track returns and recovery.", href: "/cheques/returns" },
        { label: "Cheque Register", description: "Full cheque history.", href: "/cheques/register" },
        { label: "Returned Cheques Report", description: "Reporting on returns.", href: "/reports/cheque" },
      ]}
    />
  );
}

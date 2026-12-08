import { FormPage } from "@/components/shared/form-page";

export default function ChequeClearanceFormPage() {
  return (
    <FormPage
      breadcrumbs={[
        { label: "Cheques", href: "/cheques" },
        { label: "Forms", href: "/cheques/forms/new-issuance" },
        { label: "Cheque Clearance" },
      ]}
      title="Cheque Clearance"
      description="Mark an outstanding cheque as cleared by the bank."
      submitLabel="Record Clearance"
      sections={[
        {
          title: "Cheque",
          fields: [
            { name: "chequeNumber", label: "Cheque Number", type: "select", options: ["CHQ-1044 (Marketing Agency)", "CHQ-1045 (Utilities Corp)", "CHQ-1047 (Staff Payroll)"] },
            { name: "clearanceDate", label: "Clearance Date", type: "date" },
            { name: "clearedAmount", label: "Cleared Amount", type: "number", placeholder: "0.00" },
            { name: "bankFee", label: "Bank Fee", type: "number", placeholder: "0.00" },
          ],
        },
        {
          title: "Matching",
          fields: [
            { name: "statementLine", label: "Statement Line", type: "select", options: ["Apr 26 - Debit $7,500", "Apr 26 - Debit $2,500", "No match (manual)"] },
            { name: "partialClearance", label: "Partial Clearance", type: "select", options: ["No", "Yes (record remaining)"] },
            { name: "notes", label: "Notes", type: "textarea", placeholder: "Any difference between issued and cleared amounts" },
          ],
        },
      ]}
      guidelines={[
        "Clearance posts the actual bank date, not the issue date.",
        "If the cleared amount differs, record the difference reason.",
        "Cleared cheques cannot be cancelled.",
      ]}
      relatedLinks={[
        { label: "Cheque Clearing", description: "Bulk clearing overview.", href: "/cheques/clearing" },
        { label: "Bank Reconciliation", description: "Match against statements.", href: "/accounting/bank-reconciliation" },
        { label: "Outstanding Cheques", description: "What is still open.", href: "/cheques/outstanding" },
      ]}
    />
  );
}

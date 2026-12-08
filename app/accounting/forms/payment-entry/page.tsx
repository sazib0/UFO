import { FormPage } from "@/components/shared/form-page";

export default function PaymentEntryPage() {
  return (
    <FormPage
      breadcrumbs={[
        { label: "Accounting", href: "/accounting" },
        { label: "Forms", href: "/accounting/forms/new-transaction" },
        { label: "Payment Entry" },
      ]}
      title="Payment Entry"
      description="Record an outgoing payment against a vendor, bill or expense."
      submitLabel="Record Payment"
      sections={[
        {
          title: "Payment Details",
          fields: [
            { name: "paymentNumber", label: "Payment Number", placeholder: "PAY-2024-001", defaultValue: "PAY-2024-018" },
            { name: "paymentDate", label: "Payment Date", type: "date" },
            { name: "paymentMethod", label: "Payment Method", type: "select", options: ["Bank Transfer", "Check", "Credit Card", "Cash", "Wire"] },
            { name: "amount", label: "Amount", type: "number", placeholder: "0.00" },
            { name: "currency", label: "Currency", type: "select", options: ["USD", "EUR", "GBP"] },
            { name: "reference", label: "Reference / Check No.", placeholder: "TRX-2081" },
          ],
        },
        {
          title: "Payee & Allocation",
          fields: [
            { name: "vendor", label: "Vendor / Payee", type: "select", options: ["Office Supplies Co.", "IT Services Ltd.", "Marketing Agency", "Utilities Corp"] },
            { name: "bill", label: "Apply to Bill", type: "select", options: ["BILL-0188", "BILL-0189", "None / Prepayment"] },
            { name: "account", label: "Payment Account", type: "select", options: ["Operating Account (****4821)", "Payroll Account (****7702)", "Savings (****1194)"] },
            { name: "category", label: "Expense Category", type: "select", options: ["Office Supplies", "IT Services", "Marketing", "Utilities"] },
            { name: "notes", label: "Notes / Memo", type: "textarea", placeholder: "Optional notes for this payment" },
          ],
        },
      ]}
      guidelines={[
        "Payments over $10,000 require a second approver.",
        "Attach supporting documents in the Documents module.",
        "Recorded payments post to the general ledger immediately.",
      ]}
      relatedLinks={[
        { label: "Bill Entry", description: "Record a new vendor bill to pay.", href: "/accounting/forms/bill-entry" },
        { label: "New Transaction", description: "Create a general journal transaction.", href: "/accounting/forms/new-transaction" },
        { label: "Accounts Payable", description: "Review open vendor invoices.", href: "/accounting/accounts-payable" },
      ]}
    />
  );
}

import { FormPage } from "@/components/shared/form-page";

export default function JournalEntryPage() {
  return (
    <FormPage
      breadcrumbs={[
        { label: "Accounting", href: "/accounting" },
        { label: "Forms", href: "/accounting/forms/new-transaction" },
        { label: "Journal Entry" },
      ]}
      title="Journal Entry"
      description="Record a double-entry adjustment directly in the general ledger."
      submitLabel="Post Entry"
      sections={[
        {
          title: "Entry Header",
          fields: [
            { name: "entryNumber", label: "Entry Number", defaultValue: "JE-1043" },
            { name: "entryDate", label: "Entry Date", type: "date" },
            { name: "memo", label: "Memo", placeholder: "Description of the adjustment" },
            { name: "period", label: "Accounting Period", type: "select", options: ["Apr 2024", "Mar 2024", "Feb 2024", "Jan 2024"] },
          ],
        },
        {
          title: "Line Items",
          description: "Total debits must equal total credits before the entry can be posted.",
          fields: [
            { name: "debitAccount1", label: "Debit Account 1", type: "select", options: ["1000 - Cash", "1200 - Accounts Receivable", "1500 - Equipment", "2000 - Accounts Payable", "4000 - Revenue"] },
            { name: "debitAmount1", label: "Debit Amount 1", type: "number", placeholder: "0.00" },
            { name: "debitAccount2", label: "Debit Account 2", type: "select", options: ["1000 - Cash", "1200 - Accounts Receivable", "1500 - Equipment", "2000 - Accounts Payable", "4000 - Revenue"] },
            { name: "debitAmount2", label: "Debit Amount 2", type: "number", placeholder: "0.00" },
            { name: "creditAccount1", label: "Credit Account 1", type: "select", options: ["1000 - Cash", "1200 - Accounts Receivable", "1500 - Equipment", "2000 - Accounts Payable", "4000 - Revenue"] },
            { name: "creditAmount1", label: "Credit Amount 1", type: "number", placeholder: "0.00" },
            { name: "creditAccount2", label: "Credit Account 2", type: "select", options: ["1000 - Cash", "1200 - Accounts Receivable", "1500 - Equipment", "2000 - Accounts Payable", "4000 - Revenue"] },
            { name: "creditAmount2", label: "Credit Amount 2", type: "number", placeholder: "0.00" },
            { name: "adjustmentReason", label: "Adjustment Reason", type: "textarea", placeholder: "Why this adjustment is required" },
          ],
        },
      ]}
      guidelines={[
        "Debits and credits must balance to zero.",
        "Post-closing entries require controller approval.",
        "Use recurring transaction setup for repeated adjustments.",
      ]}
      relatedLinks={[
        { label: "General Ledger", description: "View posted entries and balances.", href: "/accounting/general-ledger" },
        { label: "New Transaction", description: "Standard transaction entry.", href: "/accounting/forms/new-transaction" },
        { label: "Recurring Setup", description: "Schedule repeated transactions.", href: "/accounting/forms/recurring-transaction" },
      ]}
    />
  );
}

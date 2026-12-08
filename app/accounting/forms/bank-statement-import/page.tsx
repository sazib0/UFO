import { FormPage } from "@/components/shared/form-page";

export default function BankStatementImportPage() {
  return (
    <FormPage
      breadcrumbs={[
        { label: "Accounting", href: "/accounting" },
        { label: "Forms", href: "/accounting/forms/new-transaction" },
        { label: "Bank Statement Import" },
      ]}
      title="Bank Statement Import"
      description="Import a bank statement file and match its lines to your book records."
      submitLabel="Import & Match"
      sections={[
        {
          title: "Source",
          fields: [
            { name: "bankAccount", label: "Bank Account", type: "select", options: ["Operating Account (****4821)", "Payroll Account (****7702)", "Savings (****1194)"] },
            { name: "statementPeriod", label: "Statement Period", type: "select", options: ["April 2024", "March 2024", "February 2024", "January 2024"] },
            { name: "fileFormat", label: "File Format", type: "select", options: ["CSV", "OFX", "QBO", "MT940"] },
            { name: "openingBalance", label: "Opening Balance", type: "number", placeholder: "0.00" },
            { name: "closingBalance", label: "Closing Balance", type: "number", placeholder: "0.00" },
            { name: "duplicateHandling", label: "Duplicates", type: "select", options: ["Skip duplicates", "Create anyway", "Review each"] },
          ],
        },
        {
          title: "File",
          description: "Attach the statement export downloaded from your bank.",
          fields: [
            { name: "statementFile", label: "Statement File", placeholder: "statement-apr-2024.ofx" },
            { name: "notes", label: "Notes", type: "textarea", placeholder: "Anything unusual in this statement?" },
          ],
        },
      ]}
      guidelines={[
        "Confirm the closing balance matches the file before posting.",
        "Auto-matching only links items with an exact amount and date.",
        "Unmatched lines appear in Bank Reconciliation for review.",
      ]}
      relatedLinks={[
        { label: "Bank Reconciliation", description: "Match and resolve differences.", href: "/accounting/bank-reconciliation" },
        { label: "Transactions", description: "Review imported transactions.", href: "/accounting/transactions" },
        { label: "Audit Trail", description: "See who imported what.", href: "/accounting/audit-trail" },
      ]}
    />
  );
}

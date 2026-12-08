import { FormPage } from "@/components/shared/form-page";

export default function BankAccountDetailsPage() {
  return (
    <FormPage
      breadcrumbs={[
        { label: "Cheques", href: "/cheques" },
        { label: "Forms", href: "/cheques/forms/new-issuance" },
        { label: "Bank Account Details" },
      ]}
      title="Bank Account Details"
      description="Manage a bank account used for cheques and reconciliation."
      submitLabel="Save Account"
      sections={[
        {
          title: "Account",
          fields: [
            { name: "bankName", label: "Bank Name", defaultValue: "First National" },
            { name: "accountType", label: "Account Type", type: "select", options: ["Operating", "Payroll", "Savings"] },
            { name: "accountNumber", label: "Account Number", defaultValue: "****4821" },
            { name: "routingNumber", label: "Routing Number", defaultValue: "****2190" },
            { name: "currency", label: "Currency", type: "select", options: ["USD", "EUR", "GBP"] },
            { name: "glAccount", label: "Linked GL Account", type: "select", options: ["1010 - Operating Bank", "1020 - Payroll Bank", "1030 - Savings"] },
          ],
        },
        {
          title: "Cheque Settings",
          fields: [
            { name: "nextChequeNumber", label: "Next Cheque Number", defaultValue: "1048" },
            { name: "chequeRangeStart", label: "Book Range Start", type: "number", placeholder: "e.g. 1001" },
            { name: "chequeRangeEnd", label: "Book Range End", type: "number", placeholder: "e.g. 1100" },
            { name: "autoSync", label: "Bank Feed", type: "select", options: ["Enabled (daily)", "Disabled"] },
            { name: "reconciliationOwner", label: "Reconciliation Owner", type: "select", options: ["Sarah Johnson", "Michael Chen", "Lisa Anderson"] },
            { name: "notes", label: "Notes", type: "textarea", placeholder: "Signatories, branches, special handling" },
          ],
        },
      ]}
      guidelines={[
        "Bank feeds import automatically each morning when enabled.",
        "Cheque books are tracked in 100-cheque ranges.",
        "Closing an account stops issuance but keeps history.",
      ]}
      relatedLinks={[
        { label: "Bank Account Integration", description: "Connection and sync status.", href: "/cheques/bank-integration" },
        { label: "Bank Reconciliation", description: "Match this account's statement.", href: "/accounting/bank-reconciliation" },
        { label: "Cheque Register", description: "All cheques for this account.", href: "/cheques/register" },
      ]}
    />
  );
}

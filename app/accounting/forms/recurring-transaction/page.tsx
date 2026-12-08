import { FormPage } from "@/components/shared/form-page";

export default function RecurringTransactionPage() {
  return (
    <FormPage
      breadcrumbs={[
        { label: "Accounting", href: "/accounting" },
        { label: "Forms", href: "/accounting/forms/new-transaction" },
        { label: "Recurring Transaction Setup" },
      ]}
      title="Recurring Transaction Setup"
      description="Automate a transaction that repeats on a fixed schedule."
      submitLabel="Create Schedule"
      sections={[
        {
          title: "Template",
          fields: [
            { name: "templateName", label: "Template Name", placeholder: "e.g. Monthly rent" },
            { name: "transactionType", label: "Transaction Type", type: "select", options: ["Journal Entry", "Bill", "Invoice", "Payment"] },
            { name: "amount", label: "Amount", type: "number", placeholder: "0.00" },
            { name: "account", label: "Account", type: "select", options: ["6200 - Rent Expense", "6100 - Marketing", "6400 - Office Supplies", "2000 - Accounts Payable"] },
            { name: "counterparty", label: "Vendor / Customer", placeholder: "e.g. Landlord Properties" },
            { name: "memo", label: "Default Memo", placeholder: "Appears on every generated transaction" },
          ],
        },
        {
          title: "Schedule",
          fields: [
            { name: "frequency", label: "Frequency", type: "select", options: ["Daily", "Weekly", "Monthly", "Quarterly", "Annually"] },
            { name: "startDate", label: "Start Date", type: "date" },
            { name: "endDate", label: "End Date", type: "date" },
            { name: "dayOfMonth", label: "Day of Month", type: "number", placeholder: "e.g. 1" },
            { name: "autoPost", label: "Posting Mode", type: "select", options: ["Auto-post", "Draft for review"] },
            { name: "notifyEmail", label: "Notify Email", placeholder: "you@company.com" },
          ],
        },
      ]}
      guidelines={[
        "Review auto-posted templates monthly for drift.",
        "Templates pause automatically if the account is closed.",
        "Scheduled entries appear in the Audit Trail as system-generated.",
      ]}
      relatedLinks={[
        { label: "Transactions", description: "See generated transactions.", href: "/accounting/transactions" },
        { label: "Scheduled Reports", description: "Automate the reporting side too.", href: "/reports/scheduled" },
        { label: "Journal Entry", description: "One-off manual entries.", href: "/accounting/forms/journal-entry" },
      ]}
    />
  );
}

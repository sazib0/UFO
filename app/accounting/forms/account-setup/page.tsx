import { FormPage } from "@/components/shared/form-page";

export default function AccountSetupPage() {
  return (
    <FormPage
      breadcrumbs={[
        { label: "Accounting", href: "/accounting" },
        { label: "Forms", href: "/accounting/forms/new-transaction" },
        { label: "Account Setup" },
      ]}
      title="Account Setup"
      description="Add a new account to the chart of accounts."
      submitLabel="Create Account"
      sections={[
        {
          title: "Account Identity",
          fields: [
            { name: "accountNumber", label: "Account Number", placeholder: "e.g. 1050" },
            { name: "accountName", label: "Account Name", placeholder: "e.g. Petty Cash" },
            { name: "accountType", label: "Account Type", type: "select", options: ["Asset", "Liability", "Equity", "Revenue", "Expense"] },
            { name: "subcategory", label: "Subcategory", type: "select", options: ["Current Asset", "Fixed Asset", "Current Liability", "Operating Revenue", "Operating Expense", "Other"] },
          ],
        },
        {
          title: "Behavior & Balance",
          fields: [
            { name: "openingBalance", label: "Opening Balance", type: "number", placeholder: "0.00" },
            { name: "asOfDate", label: "Balance As Of", type: "date" },
            { name: "normalBalance", label: "Normal Balance", type: "select", options: ["Debit", "Credit"] },
            { name: "parentAccount", label: "Parent Account", type: "select", options: ["1000 - Cash", "2000 - Accounts Payable", "4000 - Revenue", "None (top level)"] },
            { name: "description", label: "Description", type: "textarea", placeholder: "What is this account used for?" },
          ],
        },
      ]}
      guidelines={[
        "Account numbers follow the range of their type (1000s assets, 2000s liabilities).",
        "Accounts with posted transactions cannot be renumbered.",
        "Sub-accounts roll up into the financial statements of their parent.",
      ]}
      relatedLinks={[
        { label: "Chart of Accounts", description: "See the full account list.", href: "/accounting/chart-of-accounts" },
        { label: "General Ledger", description: "View balances and postings.", href: "/accounting/general-ledger" },
        { label: "Budget Allocation", description: "Assign a budget to this account.", href: "/accounting/forms/budget-allocation" },
      ]}
    />
  );
}

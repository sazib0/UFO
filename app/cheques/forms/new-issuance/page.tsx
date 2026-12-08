import { FormPage } from "@/components/shared/form-page";

export default function NewIssuancePage() {
  return (
    <FormPage
      breadcrumbs={[
        { label: "Cheques", href: "/cheques" },
        { label: "Forms", href: "/cheques/forms/new-issuance" },
        { label: "New Cheque Issuance" },
      ]}
      title="New Cheque Issuance"
      description="Issue a new cheque to a payee from a bank account."
      submitLabel="Issue Cheque"
      sections={[
        {
          title: "Cheque Details",
          fields: [
            { name: "chequeNumber", label: "Cheque Number", defaultValue: "CHQ-1048" },
            { name: "bankAccount", label: "Bank Account", type: "select", options: ["Operating Account (****4821)", "Payroll Account (****7702)"] },
            { name: "payee", label: "Payee", type: "select", options: ["Office Supplies Co.", "IT Services Ltd.", "Marketing Agency", "Utilities Corp", "Landlord Properties"] },
            { name: "amount", label: "Amount", type: "number", placeholder: "0.00" },
            { name: "issueDate", label: "Issue Date", type: "date" },
            { name: "dueDate", label: "Due / Post Date", type: "date" },
            { name: "postDated", label: "Post-dated?", type: "select", options: ["No", "Yes"] },
            { name: "category", label: "Expense Category", type: "select", options: ["Office Supplies", "IT Services", "Marketing", "Utilities", "Rent", "Payroll"] },
            { name: "memo", label: "Memo", placeholder: "What is this cheque for?" },
          ],
        },
      ]}
      guidelines={[
        "Cheque numbers are assigned sequentially per account.",
        "Post-dated cheques stay in Outstanding until their due date.",
        "Issued cheques post to the general ledger immediately.",
      ]}
      relatedLinks={[
        { label: "Cheque Issuance", description: "See all issued cheques.", href: "/cheques/issuance" },
        { label: "Outstanding Cheques", description: "Cheques awaiting clearance.", href: "/cheques/outstanding" },
        { label: "Bank Account Details", description: "Manage account settings.", href: "/cheques/forms/bank-account" },
      ]}
    />
  );
}

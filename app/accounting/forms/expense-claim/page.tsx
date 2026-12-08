import { FormPage } from "@/components/shared/form-page";

export default function ExpenseClaimPage() {
  return (
    <FormPage
      breadcrumbs={[
        { label: "Accounting", href: "/accounting" },
        { label: "Forms", href: "/accounting/forms/new-transaction" },
        { label: "Expense Claim" },
      ]}
      title="Expense Claim"
      description="Submit a reimbursement request for a business expense you paid personally."
      submitLabel="Submit Claim"
      sections={[
        {
          title: "Claimant",
          fields: [
            { name: "employee", label: "Employee", type: "select", options: ["Sarah Johnson", "Michael Chen", "Emily Davis", "Robert Miller", "Lisa Anderson"] },
            { name: "department", label: "Department", type: "select", options: ["Finance", "Engineering", "Marketing", "Operations", "HR"] },
            { name: "claimDate", label: "Claim Date", type: "date" },
          ],
        },
        {
          title: "Expense Details",
          fields: [
            { name: "expenseDate", label: "Expense Date", type: "date" },
            { name: "category", label: "Category", type: "select", options: ["Travel", "Meals & Entertainment", "Software", "Office Supplies", "Training", "Other"] },
            { name: "amount", label: "Amount", type: "number", placeholder: "0.00" },
            { name: "paymentMethod", label: "Paid With", type: "select", options: ["Personal Card", "Company Card", "Cash"] },
            { name: "merchant", label: "Merchant", placeholder: "e.g. Delta Airlines" },
            { name: "description", label: "Business Justification", type: "textarea", placeholder: "Explain the business purpose of this expense" },
          ],
        },
      ]}
      guidelines={[
        "Claims must be submitted within 30 days of the expense.",
        "Receipts are required for claims over $25.",
        "Meal claims include attendees and business topic.",
      ]}
      relatedLinks={[
        { label: "Expense Management", description: "Track and approve claims.", href: "/accounting/expense-management" },
        { label: "Payment Entry", description: "Record the reimbursement payment.", href: "/accounting/forms/payment-entry" },
        { label: "Documents", description: "Attach receipts and receipts scans.", href: "/documents" },
      ]}
    />
  );
}

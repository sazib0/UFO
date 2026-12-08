import { FormPage } from "@/components/shared/form-page";

export default function TaxPaymentFormPage() {
  return (
    <FormPage
      breadcrumbs={[
        { label: "Tax", href: "/tax" },
        { label: "Forms", href: "/tax/forms/new-filing" },
        { label: "Tax Payment" },
      ]}
      title="Tax Payment"
      description="Record or schedule a payment against a tax obligation."
      submitLabel="Submit Payment"
      sections={[
        {
          title: "Payment",
          fields: [
            { name: "obligation", label: "Obligation", type: "select", options: ["Income Tax Q2 2024", "VAT Apr 2024", "Payroll Tax Apr 2024", "Sales Tax Apr 2024"] },
            { name: "amount", label: "Amount", type: "number", placeholder: "0.00" },
            { name: "paymentDate", label: "Payment Date", type: "date" },
            { name: "method", label: "Method", type: "select", options: ["EFT", "Check", "Online portal"] },
            { name: "bankAccount", label: "Pay From", type: "select", options: ["Operating Account (****4821)", "Savings (****1194)"] },
            { name: "confirmation", label: "Confirmation No.", placeholder: "From the payment portal" },
            { name: "notes", label: "Notes", type: "textarea", placeholder: "Optional context" },
          ],
        },
      ]}
      guidelines={[
        "Payments must match the amount on the filed return.",
        "Save the confirmation number with the payment record.",
        "Scheduled payments can be cancelled until the day before.",
      ]}
      relatedLinks={[
        { label: "Tax Payments", description: "All payment records.", href: "/tax/payments" },
        { label: "Tax Filings", description: "Check what was filed.", href: "/tax/filings" },
        { label: "Tax Calendar", description: "Payment deadlines.", href: "/tax/calendar" },
      ]}
    />
  );
}

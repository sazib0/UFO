import { FormPage } from "@/components/shared/form-page";

export default function NewEmployeePayrollPage() {
  return (
    <FormPage
      breadcrumbs={[
        { label: "Payroll", href: "/payroll" },
        { label: "Forms", href: "/payroll/forms/new-employee" },
        { label: "New Employee Payroll" },
      ]}
      title="New Employee Payroll"
      description="Set up compensation, deductions and pay method for a new employee."
      submitLabel="Create Employee"
      sections={[
        {
          title: "Employee",
          fields: [
            { name: "fullName", label: "Full Name", placeholder: "e.g. Jane Cooper" },
            { name: "employeeId", label: "Employee ID", placeholder: "EMP-0142" },
            { name: "startDate", label: "Start Date", type: "date" },
            { name: "department", label: "Department", type: "select", options: ["Finance", "Engineering", "Marketing", "Operations", "HR"] },
            { name: "position", label: "Position", placeholder: "e.g. Accountant" },
            { name: "employmentType", label: "Employment Type", type: "select", options: ["Full Time", "Part Time", "Contract", "Intern"] },
          ],
        },
        {
          title: "Compensation",
          fields: [
            { name: "payFrequency", label: "Pay Frequency", type: "select", options: ["Bi-weekly", "Semi-monthly", "Monthly"] },
            { name: "baseSalary", label: "Base Salary (monthly)", type: "number", placeholder: "0.00" },
            { name: "otEligible", label: "Overtime Eligible", type: "select", options: ["Yes", "No"] },
            { name: "filingStatus", label: "Tax Filing Status", type: "select", options: ["Single", "Married", "Head of Household"] },
            { name: "allowances", label: "Allowances", type: "number", placeholder: "e.g. 1" },
            { name: "payMethod", label: "Pay Method", type: "select", options: ["Direct Deposit", "Check"] },
          ],
        },
        {
          title: "Bank Details",
          description: "Required for direct deposit.",
          fields: [
            { name: "bankName", label: "Bank Name", placeholder: "e.g. First National" },
            { name: "accountNumber", label: "Account Number", placeholder: "****" },
            { name: "routingNumber", label: "Routing Number", placeholder: "9 digits" },
          ],
        },
      ]}
      guidelines={[
        "Direct deposit takes one pay cycle to activate.",
        "Tax withholding defaults to filing status and allowances.",
        "Records are locked after the first pay run; use a change form afterwards.",
      ]}
      relatedLinks={[
        { label: "Employee Payroll", description: "See all employee records.", href: "/payroll/employee" },
        { label: "Benefits Enrollment", description: "Enroll this employee in plans.", href: "/payroll/forms/benefits" },
        { label: "Tax Deduction Entry", description: "Adjust withholding.", href: "/payroll/forms/tax-deduction" },
      ]}
    />
  );
}

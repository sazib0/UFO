import { ModulePage } from "@/components/shared/module-page";
import { Heart, Users, DollarSign, TrendingUp } from "lucide-react";

export default function BenefitsManagementPage() {
  return (
    <ModulePage
      breadcrumbs={[{ label: "Payroll", href: "/payroll" }, { label: "Benefits Management" }]}
      title="Benefits Management"
      description="Benefit plans, enrollment and monthly employer costs."
      stats={[
        { icon: Users, label: "Enrolled Employees", value: "78" },
        { icon: Heart, label: "Active Plans", value: "6" },
        { icon: DollarSign, label: "Monthly Cost", value: "$41,200" },
        { icon: TrendingUp, label: "Enrollment Rate", value: "91%" },
      ]}
      tabs={[
        {
          name: "Plans",
          columns: ["Plan", "Type", "Enrolled", "Employee Cost", "Employer Cost"],
          rows: [
            ["PPO Health (Gold)", "Medical", "82", "$180/mo", "$420/mo"],
            ["Delta Dental", "Dental", "74", "$22/mo", "$48/mo"],
            ["Vision Care", "Vision", "68", "$8/mo", "$16/mo"],
            ["401(k) Match 4%", "Retirement", "71", "Employee choice", "Up to 4% match"],
            ["Group Life $100K", "Life", "86", "$0", "$28/mo"],
            ["Commuter Pass", "Transit", "31", "$60/mo", "$0"],
          ],
        },
        {
          name: "Pending Enrollment",
          columns: ["Employee", "Plan", "Requested", "Effective", "Status"],
          rows: [
            ["Lisa Anderson", "PPO Health (Gold)", "Apr 20, 2024", "May 1, 2024", "Pending"],
            ["David Kim", "Delta Dental", "Apr 18, 2024", "May 1, 2024", "Pending"],
            ["Emma Wilson", "401(k) Match 4%", "Apr 15, 2024", "May 1, 2024", "Approved"],
          ],
        },
      ]}
    />
  );
}

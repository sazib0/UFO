import { ModulePage } from "@/components/shared/module-page";
import { Link2, Building2, RefreshCcw, CheckCircle2 } from "lucide-react";

const accounts = [
  { bank: "First National", type: "Operating", last4: "4821", connected: true, lastSync: "Apr 26, 2024 06:00" },
  { bank: "First National", type: "Payroll", last4: "7702", connected: true, lastSync: "Apr 26, 2024 06:00" },
  { bank: "Union Trust", type: "Savings", last4: "1194", connected: false, lastSync: "Never" },
];

export default function BankIntegrationPage() {
  return (
    <ModulePage
      breadcrumbs={[{ label: "Cheques", href: "/cheques" }, { label: "Bank Account Integration" }]}
      title="Bank Account Integration"
      description="Connect bank accounts so clearing data and statements flow in automatically."
      stats={[
        { icon: Link2, label: "Connected Accounts", value: "2" },
        { icon: Building2, label: "Banks", value: "2" },
        { icon: RefreshCcw, label: "Last Sync", value: "Today 06:00" },
        { icon: CheckCircle2, label: "Sync Health", value: "OK" },
      ]}
      tabs={[
        {
          name: "Accounts",
          columns: ["Bank", "Account Type", "Last 4", "Status", "Last Sync"],
          rows: accounts.map((a) => [
            a.bank,
            a.type,
            `****${a.last4}`,
            a.connected ? "Connected" : "Not connected",
            a.lastSync,
          ]),
        },
        {
          name: "Sync Activity",
          columns: ["Time", "Account", "Action", "Result"],
          rows: [
            ["Apr 26, 2024 06:00", "Operating ****4821", "Statement download", "12 new lines imported"],
            ["Apr 26, 2024 06:00", "Payroll ****7702", "Clearing feed", "3 cheques marked cleared"],
            ["Apr 25, 2024 06:00", "Operating ****4821", "Statement download", "No changes"],
          ],
        },
      ]}
    />
  );
}

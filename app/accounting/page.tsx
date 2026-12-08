import { Card } from "@/components/ui/card";
import { 
  BookOpen, 
  FileText, 
  ArrowRightLeft,
  DollarSign,
  CircleDollarSign,
  RefreshCcw,
  Wallet,
  FileBarChart,
  History,
  FormInput
} from "lucide-react";
import Link from "next/link";

const modules = [
  { icon: BookOpen, label: "Chart of Accounts", href: "/accounting/chart-of-accounts" },
  { icon: FileText, label: "General Ledger", href: "/accounting/general-ledger" },
  { icon: ArrowRightLeft, label: "Transactions", href: "/accounting/transactions" },
  { icon: DollarSign, label: "Accounts Payable", href: "/accounting/accounts-payable" },
  { icon: CircleDollarSign, label: "Accounts Receivable", href: "/accounting/accounts-receivable" },
  { icon: RefreshCcw, label: "Bank Reconciliation", href: "/accounting/bank-reconciliation" },
  { icon: Wallet, label: "Expense Management", href: "/accounting/expense-management" },
  { icon: FileBarChart, label: "Financial Reports", href: "/accounting/financial-reports" },
  { icon: History, label: "Audit Trail", href: "/accounting/audit-trail" },
  { icon: FormInput, label: "Forms", href: "/accounting/forms" },
];

export default function AccountingDashboard() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Accounting & Bookkeeping</h1>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {modules.map((module) => {
          const Icon = module.icon;
          return (
            <Link key={module.href} href={module.href}>
              <Card className="p-6 hover:bg-accent transition-colors">
                <div className="flex items-center gap-4">
                  <div className="rounded-full p-3 bg-primary/10">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{module.label}</h3>
                  </div>
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
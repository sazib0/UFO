"use client";

import { AccountingCard } from "@/components/dashboard/module-cards/accounting-card";
import { FPACard } from "@/components/dashboard/module-cards/fpa-card";
import { PayrollCard } from "@/components/dashboard/module-cards/payroll-card";
import { TaxCard } from "@/components/dashboard/module-cards/tax-card";
import { MetricCard } from "@/components/dashboard/financial-metrics/metric-card";
import { HighlightCard } from "@/components/dashboard/module-highlights/highlight-card";
import {
  DollarSign,
  TrendingUp,
  ArrowUpDown,
  Clock,
  PieChart,
  FileText,
  BarChart2,
  AlertTriangle,
  Users,
  CheckCircle2,
} from "lucide-react";

export default function Home() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Dashboard Overview</h1>
      </div>
      
      {/* Module Quick Access */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <AccountingCard />
        <FPACard />
        <PayrollCard />
        <TaxCard />
      </div>

      {/* Financial Overview */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <MetricCard
          icon={DollarSign}
          label="Total Revenue"
          value="$1,234,567"
          trend={{ value: "+12.5%", isPositive: true }}
          subValue="vs. Last Period"
        />
        <MetricCard
          icon={TrendingUp}
          label="Net Profit"
          value="$345,678"
          trend={{ value: "+8.3%", isPositive: true }}
        />
        <MetricCard
          icon={ArrowUpDown}
          label="Cash Flow"
          value="$123,456"
          subValue="Net 30 Days"
        />
        <MetricCard
          icon={Clock}
          label="Outstanding Receivables"
          value="$89,012"
          subValue="45% within 30 days"
        />
        <MetricCard
          icon={PieChart}
          label="Total Expenses"
          value="$567,890"
          trend={{ value: "-3.2%", isPositive: true }}
        />
        <MetricCard
          icon={DollarSign}
          label="Working Capital"
          value="$234,567"
          trend={{ value: "+5.7%", isPositive: true }}
        />
      </div>

      {/* Module Highlights */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <HighlightCard icon={FileText} title="Accounting & Bookkeeping">
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span>Pending Approvals</span>
              <span className="font-medium">12</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Unreconciled Transactions</span>
              <span className="font-medium">8</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Recent Journal Entries</span>
              <span className="font-medium">24</span>
            </div>
          </div>
        </HighlightCard>

        <HighlightCard icon={BarChart2} title="FP&A">
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span>Budget Variance</span>
              <span className="text-green-600 font-medium">+2.4%</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Forecast Accuracy</span>
              <span className="font-medium">94%</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Active Scenarios</span>
              <span className="font-medium">3</span>
            </div>
          </div>
        </HighlightCard>

        <HighlightCard icon={AlertTriangle} title="Tax Management">
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span>Upcoming Deadlines</span>
              <span className="text-amber-600 font-medium">2</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Total Tax Liability</span>
              <span className="font-medium">$45,678</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Compliance Score</span>
              <span className="text-green-600 font-medium">98%</span>
            </div>
          </div>
        </HighlightCard>

        <HighlightCard icon={Users} title="Payroll">
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span>Next Payroll Date</span>
              <span className="font-medium">Apr 30, 2024</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Monthly Payroll Cost</span>
              <span className="font-medium">$234,567</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Pending Changes</span>
              <span className="text-amber-600 font-medium">5</span>
            </div>
          </div>
        </HighlightCard>

        <HighlightCard icon={CheckCircle2} title="Cheque Management">
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span>Pending Approvals</span>
              <span className="text-amber-600 font-medium">7</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Post-dated Cheques</span>
              <span className="font-medium">12</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Recent Issues</span>
              <span className="font-medium">15</span>
            </div>
          </div>
        </HighlightCard>
      </div>
    </div>
  );
}
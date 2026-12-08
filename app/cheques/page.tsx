"use client";

import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import {
  CreditCard,
  ArrowUpRight,
  ArrowDownLeft,
  AlertTriangle,
  Clock,
  Plus,
  FileDown,
  FileUp,
  Settings2,
  Search,
  Filter,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { format } from "date-fns";
import Link from "next/link";
import { useState } from "react";

type ChequeStatus = "issued" | "cleared" | "pending" | "returned" | "cancelled";

type Cheque = {
  id: string;
  number: string;
  date: Date;
  amount: number;
  payee: string;
  status: ChequeStatus;
  bank: string;
};

const mockCheques: Cheque[] = [
  {
    id: "1",
    number: "100001",
    date: new Date(2024, 3, 1),
    amount: 5000,
    payee: "John Smith",
    status: "cleared",
    bank: "Bank of America",
  },
  {
    id: "2",
    number: "100002",
    date: new Date(2024, 3, 2),
    amount: 7500,
    payee: "Alice Johnson",
    status: "pending",
    bank: "Chase Bank",
  },
  {
    id: "3",
    number: "100003",
    date: new Date(2024, 3, 3),
    amount: 3000,
    payee: "Bob Wilson",
    status: "issued",
    bank: "Wells Fargo",
  },
  {
    id: "4",
    number: "100004",
    date: new Date(2024, 3, 4),
    amount: 2500,
    payee: "Carol Brown",
    status: "returned",
    bank: "Citibank",
  },
];

const metrics = [
  {
    icon: CreditCard,
    label: "Total Cheques Issued",
    value: "45",
    trend: "+12% vs. last month",
    trendUp: true,
  },
  {
    icon: ArrowUpRight,
    label: "Cleared Cheques",
    value: "$125,000",
    trend: "32 cheques",
    trendUp: true,
  },
  {
    icon: Clock,
    label: "Pending Clearance",
    value: "$45,800",
    trend: "15 cheques",
    trendUp: false,
  },
  {
    icon: AlertTriangle,
    label: "Returned Cheques",
    value: "$12,500",
    trend: "3 cheques",
    trendUp: false,
  },
];

export default function ChequeDashboard() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("");
  const [selectedBank, setSelectedBank] = useState<string>("");

  const getStatusColor = (status: ChequeStatus) => {
    switch (status) {
      case "cleared":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "pending":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      case "returned":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      case "cancelled":
        return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200";
      default:
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  const filteredCheques = mockCheques.filter((cheque) => {
    const matchesSearch =
      cheque.number.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cheque.payee.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = !selectedStatus === "all" || cheque.status === selectedStatus;
    const matchesBank = !selectedBank === "all" || cheque.bank === selectedBank;
    return matchesSearch && matchesStatus && matchesBank;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Cheque Management</h1>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <FileDown className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button variant="outline" size="sm">
            <FileUp className="mr-2 h-4 w-4" />
            Import
          </Button>
          <Button variant="outline" size="sm">
            <Settings2 className="mr-2 h-4 w-4" />
            Settings
          </Button>
          <Button size="sm">
            <Plus className="mr-2 h-4 w-4" />
            Issue Cheque
          </Button>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <Card key={index} className="p-6">
              <div className="flex items-center gap-4">
                <div className="rounded-full p-3 bg-primary/10">
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    {metric.label}
                  </p>
                  <p className="text-2xl font-bold">{metric.value}</p>
                  <div className={`flex items-center gap-1 text-sm ${
                    metric.trendUp ? "text-green-600" : "text-red-600"
                  }`}>
                    {metric.trend}
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Link href="/cheques/issuance">
          <Card className="p-6 hover:bg-accent transition-colors">
            <div className="flex items-center gap-4">
              <div className="rounded-full p-3 bg-blue-100 dark:bg-blue-900">
                <ArrowUpRight className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h3 className="font-semibold">Issue Cheque</h3>
                <p className="text-sm text-muted-foreground">Create new cheque</p>
              </div>
            </div>
          </Card>
        </Link>

        <Link href="/cheques/clearing">
          <Card className="p-6 hover:bg-accent transition-colors">
            <div className="flex items-center gap-4">
              <div className="rounded-full p-3 bg-green-100 dark:bg-green-900">
                <CreditCard className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <h3 className="font-semibold">Clear Cheque</h3>
                <p className="text-sm text-muted-foreground">Process clearance</p>
              </div>
            </div>
          </Card>
        </Link>

        <Link href="/cheques/returns">
          <Card className="p-6 hover:bg-accent transition-colors">
            <div className="flex items-center gap-4">
              <div className="rounded-full p-3 bg-red-100 dark:bg-red-900">
                <ArrowDownLeft className="h-6 w-6 text-red-600 dark:text-red-400" />
              </div>
              <div>
                <h3 className="font-semibold">Return Management</h3>
                <p className="text-sm text-muted-foreground">Handle returns</p>
              </div>
            </div>
          </Card>
        </Link>

        <Link href="/cheques/reports">
          <Card className="p-6 hover:bg-accent transition-colors">
            <div className="flex items-center gap-4">
              <div className="rounded-full p-3 bg-purple-100 dark:bg-purple-900">
                <FileDown className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <h3 className="font-semibold">Reports</h3>
                <p className="text-sm text-muted-foreground">View reports</p>
              </div>
            </div>
          </Card>
        </Link>
      </div>

      {/* Recent Cheques */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold">Recent Cheques</h2>
        
        {/* Filters */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search cheques..."
              className="pl-8"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger className="w-[180px]">
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="issued">Issued</SelectItem>
                <SelectItem value="cleared">Cleared</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="returned">Returned</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
            <Select value={selectedBank} onValueChange={setSelectedBank}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select Bank" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Banks</SelectItem>
                <SelectItem value="Bank of America">Bank of America</SelectItem>
                <SelectItem value="Chase Bank">Chase Bank</SelectItem>
                <SelectItem value="Wells Fargo">Wells Fargo</SelectItem>
                <SelectItem value="Citibank">Citibank</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Cheque Number</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Payee</TableHead>
                <TableHead>Bank</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCheques.map((cheque) => (
                <TableRow key={cheque.id}>
                  <TableCell className="font-medium">{cheque.number}</TableCell>
                  <TableCell>{format(cheque.date, "MMM d, yyyy")}</TableCell>
                  <TableCell>{cheque.payee}</TableCell>
                  <TableCell>{cheque.bank}</TableCell>
                  <TableCell className="text-right">
                    {formatCurrency(cheque.amount)}
                  </TableCell>
                  <TableCell>
                    <div className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusColor(cheque.status)}`}>
                      {cheque.status.charAt(0).toUpperCase() + cheque.status.slice(1)}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
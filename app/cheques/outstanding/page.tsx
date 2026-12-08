"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
import { Input } from "@/components/ui/input";
import {
  ChevronRight,
  Home,
  Search,
  Filter,
  FileDown,
  Clock,
  AlertTriangle,
  DollarSign,
  CalendarRange,
  Building2,
  ArrowUpDown,
} from "lucide-react";
import Link from "next/link";
import { format, differenceInDays } from "date-fns";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

type OutstandingCheque = {
  id: string;
  number: string;
  issueDate: Date;
  dueDate: Date;
  amount: number;
  payee: string;
  bank: string;
  accountNumber: string;
  status: "pending" | "overdue" | "critical";
  type: "issued" | "received";
};

const mockCheques: OutstandingCheque[] = [
  {
    id: "1",
    number: "100001",
    issueDate: new Date(2024, 3, 1),
    dueDate: new Date(2024, 4, 1),
    amount: 5000,
    payee: "John Smith",
    bank: "Bank of America",
    accountNumber: "****1234",
    status: "pending",
    type: "issued",
  },
  {
    id: "2",
    number: "100002",
    issueDate: new Date(2024, 3, 2),
    dueDate: new Date(2024, 3, 15),
    amount: 7500,
    payee: "Alice Johnson",
    bank: "Chase Bank",
    accountNumber: "****5678",
    status: "overdue",
    type: "received",
  },
  {
    id: "3",
    number: "100003",
    issueDate: new Date(2024, 3, 3),
    dueDate: new Date(2024, 3, 10),
    amount: 3000,
    payee: "Bob Wilson",
    bank: "Wells Fargo",
    accountNumber: "****9012",
    status: "critical",
    type: "issued",
  },
  {
    id: "4",
    number: "100004",
    issueDate: new Date(2024, 3, 4),
    dueDate: new Date(2024, 4, 5),
    amount: 2500,
    payee: "Carol Brown",
    bank: "Citibank",
    accountNumber: "****3456",
    status: "pending",
    type: "received",
  },
];

const metrics = [
  {
    icon: Clock,
    label: "Total Outstanding",
    value: "$18,000",
    subValue: "32 cheques",
  },
  {
    icon: AlertTriangle,
    label: "Overdue",
    value: "$7,500",
    subValue: "5 cheques",
    trend: { value: "+2", isPositive: false },
  },
  {
    icon: DollarSign,
    label: "Due This Week",
    value: "$12,500",
    subValue: "8 cheques",
  },
  {
    icon: CalendarRange,
    label: "Average Days Outstanding",
    value: "15 days",
    subValue: "↑ from 12 days",
  },
];

export default function OutstandingChequesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("");
  const [selectedType, setSelectedType] = useState<string>("");
  const [selectedBank, setSelectedBank] = useState<string>("");
  const [sortConfig, setSortConfig] = useState<{
    key: keyof OutstandingCheque;
    direction: "asc" | "desc";
  }>({ key: "dueDate", direction: "asc" });

  const getStatusColor = (status: OutstandingCheque["status"]) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      case "overdue":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      case "critical":
        return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200";
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  const handleSort = (key: keyof OutstandingCheque) => {
    setSortConfig({
      key,
      direction:
        sortConfig.key === key && sortConfig.direction === "asc"
          ? "desc"
          : "asc",
    });
  };

  const filteredCheques = mockCheques
    .filter((cheque) => {
      const matchesSearch =
        cheque.number.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cheque.payee.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = !selectedStatus || cheque.status === selectedStatus;
      const matchesType = !selectedType || cheque.type === selectedType;
      const matchesBank = !selectedBank || cheque.bank === selectedBank;
      return matchesSearch && matchesStatus && matchesType && matchesBank;
    })
    .sort((a, b) => {
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];
      
      if (aValue instanceof Date && bValue instanceof Date) {
        return sortConfig.direction === "asc"
          ? aValue.getTime() - bValue.getTime()
          : bValue.getTime() - aValue.getTime();
      }
      
      if (typeof aValue === "number" && typeof bValue === "number") {
        return sortConfig.direction === "asc"
          ? aValue - bValue
          : bValue - aValue;
      }
      
      if (typeof aValue === "string" && typeof bValue === "string") {
        return sortConfig.direction === "asc"
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }
      
      return 0;
    });

  const getDaysRemaining = (dueDate: Date) => {
    const days = differenceInDays(dueDate, new Date());
    if (days < 0) {
      return `${Math.abs(days)} days overdue`;
    }
    return `${days} days remaining`;
  };

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1 text-sm text-muted-foreground">
        <Link href="/" className="flex items-center gap-1 hover:text-foreground">
          <Home className="h-4 w-4" />
          Home
        </Link>
        <ChevronRight className="h-4 w-4" />
        <Link href="/cheques" className="hover:text-foreground">
          Cheques
        </Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-foreground">Outstanding Cheques</span>
      </div>

      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Outstanding Cheques</h1>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <FileDown className="mr-2 h-4 w-4" />
            Export Report
          </Button>
        </div>
      </div>

      <Alert>
        <AlertTriangle className="h-4 w-4" />
        <AlertTitle>Attention Required</AlertTitle>
        <AlertDescription>
          There are 5 cheques that are overdue. Please review and take necessary action.
        </AlertDescription>
      </Alert>

      {/* Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {metric.label}
                </CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{metric.value}</div>
                <p className="text-xs text-muted-foreground">{metric.subValue}</p>
                {metric.trend && (
                  <p className={`text-xs ${
                    metric.trend.isPositive ? "text-green-600" : "text-red-600"
                  }`}>
                    {metric.trend.value} vs. last period
                  </p>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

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
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="overdue">Overdue</SelectItem>
              <SelectItem value="critical">Critical</SelectItem>
            </SelectContent>
          </Select>
          <Select value={selectedType} onValueChange={setSelectedType}>
            <SelectTrigger className="w-[180px]">
              <Building2 className="mr-2 h-4 w-4" />
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="issued">Issued</SelectItem>
              <SelectItem value="received">Received</SelectItem>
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

      {/* Cheques Table */}
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>
                <Button
                  variant="ghost"
                  onClick={() => handleSort("number")}
                  className="h-8 p-0 font-bold"
                >
                  Cheque Number
                  <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
              </TableHead>
              <TableHead>
                <Button
                  variant="ghost"
                  onClick={() => handleSort("issueDate")}
                  className="h-8 p-0 font-bold"
                >
                  Issue Date
                  <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
              </TableHead>
              <TableHead>
                <Button
                  variant="ghost"
                  onClick={() => handleSort("dueDate")}
                  className="h-8 p-0 font-bold"
                >
                  Due Date
                  <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
              </TableHead>
              <TableHead>Payee</TableHead>
              <TableHead>Bank</TableHead>
              <TableHead>Account</TableHead>
              <TableHead>Type</TableHead>
              <TableHead className="text-right">
                <Button
                  variant="ghost"
                  onClick={() => handleSort("amount")}
                  className="h-8 p-0 font-bold"
                >
                  Amount
                  <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
              </TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Days Remaining</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredCheques.map((cheque) => (
              <TableRow key={cheque.id}>
                <TableCell className="font-medium">{cheque.number}</TableCell>
                <TableCell>{format(cheque.issueDate, "MMM d, yyyy")}</TableCell>
                <TableCell>{format(cheque.dueDate, "MMM d, yyyy")}</TableCell>
                <TableCell>{cheque.payee}</TableCell>
                <TableCell>{cheque.bank}</TableCell>
                <TableCell>{cheque.accountNumber}</TableCell>
                <TableCell>
                  <span className="capitalize">{cheque.type}</span>
                </TableCell>
                <TableCell className="text-right">
                  {formatCurrency(cheque.amount)}
                </TableCell>
                <TableCell>
                  <div className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusColor(cheque.status)}`}>
                    {cheque.status.charAt(0).toUpperCase() + cheque.status.slice(1)}
                  </div>
                </TableCell>
                <TableCell>
                  <span className={`text-sm ${
                    differenceInDays(cheque.dueDate, new Date()) < 0
                      ? "text-red-600"
                      : differenceInDays(cheque.dueDate, new Date()) <= 7
                      ? "text-yellow-600"
                      : "text-green-600"
                  }`}>
                    {getDaysRemaining(cheque.dueDate)}
                  </span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
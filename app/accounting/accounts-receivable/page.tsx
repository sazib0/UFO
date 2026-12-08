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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  ChevronRight,
  Home,
  Search,
  Filter,
  FileDown,
  Plus,
  MoreHorizontal,
  ArrowUpDown,
  FileUp,
  Settings2,
  DollarSign,
  Clock,
  AlertTriangle,
  Calendar,
  Users,
  PieChart,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";
import { format, addDays, isBefore } from "date-fns";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

type Invoice = {
  id: string;
  invoiceNumber: string;
  customer: string;
  issueDate: Date;
  dueDate: Date;
  amount: number;
  currency: string;
  status: "draft" | "sent" | "partial" | "paid" | "overdue";
  category: string;
  paymentTerms: string;
  salesRep: string;
};

const mockInvoices: Invoice[] = [
  {
    id: "1",
    invoiceNumber: "INV-2024-001",
    customer: "Acme Corporation",
    issueDate: new Date(2024, 3, 1),
    dueDate: new Date(2024, 4, 1),
    amount: 15000,
    currency: "USD",
    status: "sent",
    category: "Consulting Services",
    paymentTerms: "Net 30",
    salesRep: "John Smith",
  },
  {
    id: "2",
    invoiceNumber: "INV-2024-002",
    customer: "TechStart Inc.",
    issueDate: new Date(2024, 3, 2),
    dueDate: new Date(2024, 3, 15),
    amount: 8500,
    currency: "USD",
    status: "partial",
    category: "Software License",
    paymentTerms: "Net 15",
    salesRep: "Alice Johnson",
  },
  {
    id: "3",
    invoiceNumber: "INV-2024-003",
    customer: "Global Solutions Ltd.",
    issueDate: new Date(2024, 3, 3),
    dueDate: new Date(2024, 3, 10),
    amount: 22500,
    currency: "USD",
    status: "overdue",
    category: "Professional Services",
    paymentTerms: "Net 7",
    salesRep: "Mike Wilson",
  },
  {
    id: "4",
    invoiceNumber: "INV-2024-004",
    customer: "Innovate Corp",
    issueDate: new Date(2024, 3, 4),
    dueDate: new Date(2024, 4, 5),
    amount: 12500,
    currency: "USD",
    status: "paid",
    category: "Maintenance",
    paymentTerms: "Net 30",
    salesRep: "Sarah Davis",
  },
];

const metrics = [
  {
    icon: DollarSign,
    label: "Total Receivables",
    value: "$245,500",
    subValue: "52 open invoices",
    trend: { value: "+15%", isPositive: true },
  },
  {
    icon: Clock,
    label: "Overdue Receivables",
    value: "$35,800",
    subValue: "12 overdue invoices",
    trend: { value: "-8%", isPositive: true },
  },
  {
    icon: TrendingUp,
    label: "Collection Rate",
    value: "85%",
    subValue: "↑ from 78%",
    trend: { value: "+7%", isPositive: true },
  },
  {
    icon: Calendar,
    label: "Average Collection Period",
    value: "28 days",
    subValue: "↓ from 32 days",
    trend: { value: "-4", isPositive: true },
  },
];

const customers = [
  { id: "1", name: "Acme Corporation", revenue: 150000, invoices: 15, rating: "A+" },
  { id: "2", name: "TechStart Inc.", revenue: 85000, invoices: 8, rating: "A" },
  { id: "3", name: "Global Solutions Ltd.", revenue: 225000, invoices: 18, rating: "B+" },
  { id: "4", name: "Innovate Corp", revenue: 125000, invoices: 12, rating: "A" },
];

const agingBuckets = [
  { label: "Current", amount: 125000, percentage: 51 },
  { label: "1-30 Days", amount: 75000, percentage: 31 },
  { label: "31-60 Days", amount: 25000, percentage: 10 },
  { label: "61-90 Days", amount: 12500, percentage: 5 },
  { label: "90+ Days", amount: 8000, percentage: 3 },
];

export default function AccountsReceivablePage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("");
  const [selectedCustomer, setSelectedCustomer] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<string | null>(null);
  const [sortConfig, setSortConfig] = useState<{
    key: keyof Invoice;
    direction: "asc" | "desc";
  }>({ key: "dueDate", direction: "asc" });

  const handleSort = (key: keyof Invoice) => {
    setSortConfig({
      key,
      direction:
        sortConfig.key === key && sortConfig.direction === "asc"
          ? "desc"
          : "asc",
    });
  };

  const getStatusColor = (status: Invoice["status"]) => {
    switch (status) {
      case "paid":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "sent":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
      case "partial":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      case "overdue":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      case "draft":
        return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200";
    }
  };

  const formatCurrency = (amount: number, currency: string = "USD") => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currency,
    }).format(amount);
  };

  const getDueStatus = (dueDate: Date) => {
    const today = new Date();
    const warningDate = addDays(today, 7);

    if (isBefore(dueDate, today)) {
      return { text: "Overdue", color: "text-red-600" };
    } else if (isBefore(dueDate, warningDate)) {
      return { text: "Due Soon", color: "text-yellow-600" };
    } else {
      return { text: "Upcoming", color: "text-green-600" };
    }
  };

  const filteredInvoices = mockInvoices
    .filter((invoice) => {
      const matchesSearch =
        invoice.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        invoice.customer.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = !selectedStatus || invoice.status === selectedStatus;
      const matchesCustomer = !selectedCustomer || invoice.customer === selectedCustomer;
      const matchesCategory = !selectedCategory || invoice.category === selectedCategory;
      return matchesSearch && matchesStatus && matchesCustomer && matchesCategory;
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

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1 text-sm text-muted-foreground">
        <Link href="/" className="flex items-center gap-1 hover:text-foreground">
          <Home className="h-4 w-4" />
          Home
        </Link>
        <ChevronRight className="h-4 w-4" />
        <Link href="/accounting" className="hover:text-foreground">
          Accounting
        </Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-foreground">Accounts Receivable</span>
      </div>

      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Accounts Receivable</h1>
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
            New Invoice
          </Button>
        </div>
      </div>

      <Alert>
        <AlertTriangle className="h-4 w-4" />
        <AlertTitle>Collection Required</AlertTitle>
        <AlertDescription>
          You have 12 overdue invoices totaling $35,800. Immediate collection action is recommended.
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

      {/* Aging Summary */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Aging Summary</h2>
        <div className="grid gap-4 md:grid-cols-5">
          {agingBuckets.map((bucket, index) => (
            <Card key={index}>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">
                  {bucket.label}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {formatCurrency(bucket.amount)}
                </div>
                <div className="mt-2 h-2 w-full rounded-full bg-secondary">
                  <div
                    className="h-2 rounded-full bg-primary"
                    style={{ width: `${bucket.percentage}%` }}
                  />
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  {bucket.percentage}% of total
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Top Customers */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Top Customers</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {customers.map((customer) => (
            <Card key={customer.id}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {customer.name}
                </CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {formatCurrency(customer.revenue)}
                </div>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{customer.invoices} invoices YTD</span>
                  <span className="font-medium">Rating: {customer.rating}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search invoices..."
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
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="sent">Sent</SelectItem>
              <SelectItem value="partial">Partial Payment</SelectItem>
              <SelectItem value="paid">Paid</SelectItem>
              <SelectItem value="overdue">Overdue</SelectItem>
            </SelectContent>
          </Select>
          <Select value={selectedCustomer} onValueChange={setSelectedCustomer}>
            <SelectTrigger className="w-[180px]">
              <Users className="mr-2 h-4 w-4" />
              <SelectValue placeholder="Customer" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Customers</SelectItem>
              {customers.map((customer) => (
                <SelectItem key={customer.id} value={customer.name}>
                  {customer.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="Consulting Services">Consulting Services</SelectItem>
              <SelectItem value="Software License">Software License</SelectItem>
              <SelectItem value="Professional Services">Professional Services</SelectItem>
              <SelectItem value="Maintenance">Maintenance</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Invoices Table */}
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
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
              <TableHead>Invoice Number</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Category</TableHead>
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
              <TableHead>Payment Terms</TableHead>
              <TableHead>Sales Rep</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredInvoices.map((invoice) => {
              const dueStatus = getDueStatus(invoice.dueDate);
              return (
                <TableRow key={invoice.id}>
                  <TableCell>{format(invoice.issueDate, "MMM d, yyyy")}</TableCell>
                  <TableCell className="font-medium">{invoice.invoiceNumber}</TableCell>
                  <TableCell>{invoice.customer}</TableCell>
                  <TableCell>{invoice.category}</TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <span>{format(invoice.dueDate, "MMM d, yyyy")}</span>
                      <span className={`block text-xs ${dueStatus.color}`}>
                        {dueStatus.text}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    {formatCurrency(invoice.amount, invoice.currency)}
                  </TableCell>
                  <TableCell>
                    <div className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusColor(invoice.status)}`}>
                      {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                    </div>
                  </TableCell>
                  <TableCell>{invoice.paymentTerms}</TableCell>
                  <TableCell>{invoice.salesRep}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>View Details</DropdownMenuItem>
                        <DropdownMenuItem>Edit Invoice</DropdownMenuItem>
                        <DropdownMenuItem>Record Payment</DropdownMenuItem>
                        <DropdownMenuItem>Send Reminder</DropdownMenuItem>
                        <DropdownMenuItem>Print</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          className="text-destructive"
                          onClick={() => {
                            setSelectedInvoice(invoice.id);
                            setDeleteDialogOpen(true);
                          }}
                        >
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Invoice</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this invoice? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteDialogOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                // Handle delete logic here
                setDeleteDialogOpen(false);
                setSelectedInvoice(null);
              }}
            >
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
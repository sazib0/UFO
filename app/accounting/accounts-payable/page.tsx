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
  Building2,
} from "lucide-react";
import Link from "next/link";
import { format, addDays, isBefore } from "date-fns";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

type Invoice = {
  id: string;
  invoiceNumber: string;
  vendor: string;
  issueDate: Date;
  dueDate: Date;
  amount: number;
  currency: string;
  status: "pending" | "approved" | "paid" | "overdue" | "disputed";
  category: string;
  paymentTerms: string;
  poNumber?: string;
};

const mockInvoices: Invoice[] = [
  {
    id: "1",
    invoiceNumber: "INV-2024-001",
    vendor: "Office Supplies Co.",
    issueDate: new Date(2024, 3, 1),
    dueDate: new Date(2024, 4, 1),
    amount: 5000,
    currency: "USD",
    status: "pending",
    category: "Office Supplies",
    paymentTerms: "Net 30",
    poNumber: "PO-2024-001",
  },
  {
    id: "2",
    invoiceNumber: "INV-2024-002",
    vendor: "IT Services Ltd.",
    issueDate: new Date(2024, 3, 2),
    dueDate: new Date(2024, 3, 15),
    amount: 12500,
    currency: "USD",
    status: "approved",
    category: "IT Services",
    paymentTerms: "Net 15",
  },
  {
    id: "3",
    invoiceNumber: "INV-2024-003",
    vendor: "Marketing Agency",
    issueDate: new Date(2024, 3, 3),
    dueDate: new Date(2024, 3, 10),
    amount: 7500,
    currency: "USD",
    status: "overdue",
    category: "Marketing",
    paymentTerms: "Net 7",
    poNumber: "PO-2024-002",
  },
  {
    id: "4",
    invoiceNumber: "INV-2024-004",
    vendor: "Utilities Corp",
    issueDate: new Date(2024, 3, 4),
    dueDate: new Date(2024, 4, 5),
    amount: 2500,
    currency: "USD",
    status: "paid",
    category: "Utilities",
    paymentTerms: "Net 30",
  },
];

const metrics = [
  {
    icon: DollarSign,
    label: "Total Payables",
    value: "$157,500",
    subValue: "45 open invoices",
    trend: { value: "+12%", isPositive: false },
  },
  {
    icon: Clock,
    label: "Overdue Payables",
    value: "$24,500",
    subValue: "8 overdue invoices",
    trend: { value: "+3", isPositive: false },
  },
  {
    icon: AlertTriangle,
    label: "Due This Week",
    value: "$45,800",
    subValue: "12 invoices due",
  },
  {
    icon: Calendar,
    label: "Average Days to Pay",
    value: "15 days",
    subValue: "↓ from 18 days",
    trend: { value: "-3", isPositive: true },
  },
];

const vendors = [
  { id: "1", name: "Office Supplies Co.", spend: 45000, invoices: 12 },
  { id: "2", name: "IT Services Ltd.", spend: 75000, invoices: 8 },
  { id: "3", name: "Marketing Agency", spend: 35000, invoices: 6 },
  { id: "4", name: "Utilities Corp", spend: 25000, invoices: 4 },
];

export default function AccountsPayablePage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("");
  const [selectedVendor, setSelectedVendor] = useState<string>("");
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
      case "pending":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      case "approved":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
      case "overdue":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      case "disputed":
        return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200";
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
        invoice.vendor.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = !selectedStatus || invoice.status === selectedStatus;
      const matchesVendor = !selectedVendor || invoice.vendor === selectedVendor;
      const matchesCategory = !selectedCategory || invoice.category === selectedCategory;
      return matchesSearch && matchesStatus && matchesVendor && matchesCategory;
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
        <span className="text-foreground">Accounts Payable</span>
      </div>

      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Accounts Payable</h1>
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
        <AlertTitle>Payment Due Soon</AlertTitle>
        <AlertDescription>
          You have 8 invoices due within the next 7 days, totaling $45,800.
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

      {/* Top Vendors */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Top Vendors</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {vendors.map((vendor) => (
            <Card key={vendor.id}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {vendor.name}
                </CardTitle>
                <Building2 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {formatCurrency(vendor.spend)}
                </div>
                <p className="text-xs text-muted-foreground">
                  {vendor.invoices} invoices YTD
                </p>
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
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="approved">Approved</SelectItem>
              <SelectItem value="paid">Paid</SelectItem>
              <SelectItem value="overdue">Overdue</SelectItem>
              <SelectItem value="disputed">Disputed</SelectItem>
            </SelectContent>
          </Select>
          <Select value={selectedVendor} onValueChange={setSelectedVendor}>
            <SelectTrigger className="w-[180px]">
              <Building2 className="mr-2 h-4 w-4" />
              <SelectValue placeholder="Vendor" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Vendors</SelectItem>
              {vendors.map((vendor) => (
                <SelectItem key={vendor.id} value={vendor.name}>
                  {vendor.name}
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
              <SelectItem value="Office Supplies">Office Supplies</SelectItem>
              <SelectItem value="IT Services">IT Services</SelectItem>
              <SelectItem value="Marketing">Marketing</SelectItem>
              <SelectItem value="Utilities">Utilities</SelectItem>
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
              <TableHead>Vendor</TableHead>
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
              <TableHead>PO Number</TableHead>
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
                  <TableCell>{invoice.vendor}</TableCell>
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
                  <TableCell>{invoice.poNumber || "-"}</TableCell>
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
                        <DropdownMenuItem>Process Payment</DropdownMenuItem>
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
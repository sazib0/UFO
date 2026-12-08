"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import {
  ChevronRight,
  Home,
  Plus,
  Search,
  Filter,
  ChevronDown,
  FileDown,
  FileUp,
  Settings2,
} from "lucide-react";
import Link from "next/link";

type Account = {
  id: string;
  code: string;
  name: string;
  type: string;
  category: string;
  subCategory: string;
  balance: number;
  status: "active" | "inactive";
  level: number;
  parentId?: string;
};

const formSchema = z.object({
  code: z.string().min(2, "Account code must be at least 2 characters"),
  name: z.string().min(2, "Account name must be at least 2 characters"),
  type: z.string().min(1, "Please select an account type"),
  category: z.string().min(1, "Please select a category"),
  subCategory: z.string().optional(),
  parentAccount: z.string().optional(),
  description: z.string().optional(),
  status: z.enum(["active", "inactive"]),
});

const mockAccounts: Account[] = [
  // Assets
  { id: "1000", code: "1000", name: "Assets", type: "Asset", category: "Current Assets", subCategory: "", balance: 0, status: "active", level: 0 },
  { id: "1100", code: "1100", name: "Cash and Cash Equivalents", type: "Asset", category: "Current Assets", subCategory: "Cash", balance: 150000, status: "active", level: 1, parentId: "1000" },
  { id: "1110", code: "1110", name: "Bank Account - Operating", type: "Asset", category: "Current Assets", subCategory: "Cash", balance: 125000, status: "active", level: 2, parentId: "1100" },
  { id: "1120", code: "1120", name: "Bank Account - Savings", type: "Asset", category: "Current Assets", subCategory: "Cash", balance: 25000, status: "active", level: 2, parentId: "1100" },
  { id: "1200", code: "1200", name: "Accounts Receivable", type: "Asset", category: "Current Assets", subCategory: "Receivables", balance: 75000, status: "active", level: 1, parentId: "1000" },
  
  // Liabilities
  { id: "2000", code: "2000", name: "Liabilities", type: "Liability", category: "Current Liabilities", subCategory: "", balance: 0, status: "active", level: 0 },
  { id: "2100", code: "2100", name: "Accounts Payable", type: "Liability", category: "Current Liabilities", subCategory: "Payables", balance: 45000, status: "active", level: 1, parentId: "2000" },
  { id: "2200", code: "2200", name: "Accrued Expenses", type: "Liability", category: "Current Liabilities", subCategory: "Accruals", balance: 15000, status: "active", level: 1, parentId: "2000" },
  
  // Equity
  { id: "3000", code: "3000", name: "Equity", type: "Equity", category: "Owner's Equity", subCategory: "", balance: 0, status: "active", level: 0 },
  { id: "3100", code: "3100", name: "Common Stock", type: "Equity", category: "Owner's Equity", subCategory: "Capital Stock", balance: 100000, status: "active", level: 1, parentId: "3000" },
  
  // Revenue
  { id: "4000", code: "4000", name: "Revenue", type: "Revenue", category: "Operating Revenue", subCategory: "", balance: 0, status: "active", level: 0 },
  { id: "4100", code: "4100", name: "Sales Revenue", type: "Revenue", category: "Operating Revenue", subCategory: "Sales", balance: 250000, status: "active", level: 1, parentId: "4000" },
  
  // Expenses
  { id: "5000", code: "5000", name: "Expenses", type: "Expense", category: "Operating Expenses", subCategory: "", balance: 0, status: "active", level: 0 },
  { id: "5100", code: "5100", name: "Salaries and Wages", type: "Expense", category: "Operating Expenses", subCategory: "Personnel", balance: 120000, status: "active", level: 1, parentId: "5000" },
  { id: "5200", code: "5200", name: "Rent Expense", type: "Expense", category: "Operating Expenses", subCategory: "Facilities", balance: 36000, status: "active", level: 1, parentId: "5000" },
];

export default function ChartOfAccountsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState<string>("");
  const [selectedStatus, setSelectedStatus] = useState<string>("");
  const [expandedAccounts, setExpandedAccounts] = useState<Set<string>>(new Set(["1000", "2000", "3000", "4000", "5000"]));
  const [newAccountModalOpen, setNewAccountModalOpen] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      status: "active",
    },
  });

  const toggleExpand = (accountId: string) => {
    const newExpanded = new Set(expandedAccounts);
    if (newExpanded.has(accountId)) {
      newExpanded.delete(accountId);
    } else {
      newExpanded.add(accountId);
    }
    setExpandedAccounts(newExpanded);
  };

  const filteredAccounts = mockAccounts.filter(account => {
    const matchesSearch = 
      account.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      account.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = !selectedType || account.type === selectedType;
    const matchesStatus = !selectedStatus || account.status === selectedStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const formatBalance = (balance: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(balance);
  };

  const isVisible = (account: Account) => {
    if (account.level === 0) return true;
    if (!account.parentId) return true;
    return expandedAccounts.has(account.parentId);
  };

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    console.log(values);
    setNewAccountModalOpen(false);
    form.reset();
  };

  const getParentAccounts = () => {
    return mockAccounts.filter(account => account.level < 2);
  };

  const getCategories = (type: string) => {
    switch (type) {
      case "Asset":
        return ["Current Assets", "Fixed Assets", "Other Assets"];
      case "Liability":
        return ["Current Liabilities", "Long-term Liabilities"];
      case "Equity":
        return ["Owner's Equity", "Retained Earnings"];
      case "Revenue":
        return ["Operating Revenue", "Other Revenue"];
      case "Expense":
        return ["Operating Expenses", "Other Expenses"];
      default:
        return [];
    }
  };

  const getSubCategories = (category: string) => {
    switch (category) {
      case "Current Assets":
        return ["Cash", "Receivables", "Inventory", "Prepaid Expenses"];
      case "Fixed Assets":
        return ["Buildings", "Equipment", "Vehicles"];
      case "Current Liabilities":
        return ["Payables", "Accruals", "Short-term Loans"];
      case "Operating Expenses":
        return ["Personnel", "Facilities", "Marketing", "Administrative"];
      default:
        return [];
    }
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
        <Link href="/accounting" className="hover:text-foreground">
          Accounting
        </Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-foreground">Chart of Accounts</span>
      </div>

      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Chart of Accounts</h1>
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
          <Button size="sm" onClick={() => setNewAccountModalOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            New Account
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search accounts..."
            className="pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <Select value={selectedType} onValueChange={setSelectedType}>
            <SelectTrigger className="w-[180px]">
              <Filter className="mr-2 h-4 w-4" />
              <SelectValue placeholder="Account Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="Asset">Asset</SelectItem>
              <SelectItem value="Liability">Liability</SelectItem>
              <SelectItem value="Equity">Equity</SelectItem>
              <SelectItem value="Revenue">Revenue</SelectItem>
              <SelectItem value="Expense">Expense</SelectItem>
            </SelectContent>
          </Select>
          <Select value={selectedStatus} onValueChange={setSelectedStatus}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="inactive">Inactive</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Accounts Table */}
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px]">Code</TableHead>
              <TableHead>Account Name</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Category</TableHead>
              <TableHead className="text-right">Balance</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredAccounts.map((account) => (
              isVisible(account) && (
                <TableRow key={account.id}>
                  <TableCell className="font-medium">
                    <div className="flex items-center">
                      {account.level > 0 && (
                        <div style={{ marginLeft: `${account.level * 20}px` }} />
                      )}
                      {account.level === 0 && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 w-6 p-0"
                          onClick={() => toggleExpand(account.id)}
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform ${
                              expandedAccounts.has(account.id) ? "" : "-rotate-90"
                            }`}
                          />
                        </Button>
                      )}
                      {account.code}
                    </div>
                  </TableCell>
                  <TableCell>{account.name}</TableCell>
                  <TableCell>{account.type}</TableCell>
                  <TableCell>{account.category}</TableCell>
                  <TableCell className="text-right">{formatBalance(account.balance)}</TableCell>
                  <TableCell>
                    <div className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      account.status === "active"
                        ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                        : "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200"
                    }`}>
                      {account.status.charAt(0).toUpperCase() + account.status.slice(1)}
                    </div>
                  </TableCell>
                </TableRow>
              )
            ))}
          </TableBody>
        </Table>
      </div>

      {/* New Account Modal */}
      <Dialog open={newAccountModalOpen} onOpenChange={setNewAccountModalOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Create New Account</DialogTitle>
            <DialogDescription>
              Add a new account to your chart of accounts. Fill in the details below.
            </DialogDescription>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="code"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Account Code</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter account code" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Account Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter account name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="type"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Account Type</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Asset">Asset</SelectItem>
                          <SelectItem value="Liability">Liability</SelectItem>
                          <SelectItem value="Equity">Equity</SelectItem>
                          <SelectItem value="Revenue">Revenue</SelectItem>
                          <SelectItem value="Expense">Expense</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="category"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Category</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {getCategories(form.watch("type")).map((category) => (
                            <SelectItem key={category} value={category}>
                              {category}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="subCategory"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Sub-category</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select sub-category" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {getSubCategories(form.watch("category")).map((subCategory) => (
                            <SelectItem key={subCategory} value={subCategory}>
                              {subCategory}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="parentAccount"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Parent Account</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select parent account" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {getParentAccounts().map((account) => (
                            <SelectItem key={account.id} value={account.id}>
                              {account.code} - {account.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter account description" {...field} />
                    </FormControl>
                    <FormDescription>
                      Provide a brief description of the account's purpose
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="status"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Status</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="inactive">Inactive</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setNewAccountModalOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit">Create Account</Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
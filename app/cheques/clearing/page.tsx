"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { 
  CalendarIcon, 
  ChevronRight, 
  Home, 
  Search,
  Filter,
  CheckCircle2,
  AlertTriangle,
  FileDown,
  FileUp,
} from "lucide-react";
import Link from "next/link";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

type Cheque = {
  id: string;
  number: string;
  date: Date;
  amount: number;
  payee: string;
  bank: string;
  status: "pending" | "cleared" | "bounced" | "processing";
  clearingDate?: Date;
};

const formSchema = z.object({
  chequeNumber: z.string().min(1, "Cheque number is required"),
  clearingDate: z.date(),
  clearingBank: z.string().min(1, "Clearing bank is required"),
  clearingBranch: z.string().min(1, "Clearing branch is required"),
  clearingReference: z.string().min(1, "Clearing reference is required"),
  remarks: z.string().optional(),
  attachments: z.string().optional(),
});

const mockCheques: Cheque[] = [
  {
    id: "1",
    number: "100001",
    date: new Date(2024, 3, 1),
    amount: 5000,
    payee: "John Smith",
    bank: "Bank of America",
    status: "pending",
  },
  {
    id: "2",
    number: "100002",
    date: new Date(2024, 3, 2),
    amount: 7500,
    payee: "Alice Johnson",
    bank: "Chase Bank",
    status: "processing",
    clearingDate: new Date(2024, 3, 5),
  },
  {
    id: "3",
    number: "100003",
    date: new Date(2024, 3, 3),
    amount: 3000,
    payee: "Bob Wilson",
    bank: "Wells Fargo",
    status: "cleared",
    clearingDate: new Date(2024, 3, 4),
  },
  {
    id: "4",
    number: "100004",
    date: new Date(2024, 3, 4),
    amount: 2500,
    payee: "Carol Brown",
    bank: "Citibank",
    status: "bounced",
    clearingDate: new Date(2024, 3, 6),
  },
];

export default function ChequeClearingPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("");
  const [selectedBank, setSelectedBank] = useState<string>("");
  const [clearingModalOpen, setClearingModalOpen] = useState(false);
  const [selectedCheque, setSelectedCheque] = useState<Cheque | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });

  const getStatusColor = (status: Cheque["status"]) => {
    switch (status) {
      case "cleared":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "pending":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      case "bounced":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      case "processing":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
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

  const filteredCheques = mockCheques.filter((cheque) => {
    const matchesSearch =
      cheque.number.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cheque.payee.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = !selectedStatus || cheque.status === selectedStatus;
    const matchesBank = !selectedBank || cheque.bank === selectedBank;
    return matchesSearch && matchesStatus && matchesBank;
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    setClearingModalOpen(false);
    form.reset();
  }

  const openClearingModal = (cheque: Cheque) => {
    setSelectedCheque(cheque);
    setClearingModalOpen(true);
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
        <span className="text-foreground">Cheque Clearing</span>
      </div>

      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Cheque Clearing</h1>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <FileDown className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button variant="outline" size="sm">
            <FileUp className="mr-2 h-4 w-4" />
            Import
          </Button>
        </div>
      </div>

      <Alert>
        <AlertTriangle className="h-4 w-4" />
        <AlertTitle>Important</AlertTitle>
        <AlertDescription>
          Ensure all cheque details are verified before processing. Cleared cheques cannot be reversed without additional authorization.
        </AlertDescription>
      </Alert>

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
              <SelectItem value="processing">Processing</SelectItem>
              <SelectItem value="cleared">Cleared</SelectItem>
              <SelectItem value="bounced">Bounced</SelectItem>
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
              <TableHead>Cheque Number</TableHead>
              <TableHead>Issue Date</TableHead>
              <TableHead>Payee</TableHead>
              <TableHead>Bank</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Clearing Date</TableHead>
              <TableHead className="text-right">Actions</TableHead>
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
                <TableCell>
                  {cheque.clearingDate
                    ? format(cheque.clearingDate, "MMM d, yyyy")
                    : "-"}
                </TableCell>
                <TableCell className="text-right">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => openClearingModal(cheque)}
                    disabled={cheque.status === "cleared" || cheque.status === "bounced"}
                  >
                    <CheckCircle2 className="mr-2 h-4 w-4" />
                    Clear
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Clearing Modal */}
      <Dialog open={clearingModalOpen} onOpenChange={setClearingModalOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Process Cheque Clearing</DialogTitle>
            <DialogDescription>
              Enter clearing details for cheque #{selectedCheque?.number}
            </DialogDescription>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                {/* Cheque Number */}
                <FormField
                  control={form.control}
                  name="chequeNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Cheque Number</FormLabel>
                      <FormControl>
                        <Input {...field} value={selectedCheque?.number} readOnly />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Clearing Date */}
                <FormField
                  control={form.control}
                  name="clearingDate"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel>Clearing Date</FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant={"outline"}
                              className={cn(
                                "w-full pl-3 text-left font-normal",
                                !field.value && "text-muted-foreground"
                              )}
                            >
                              {field.value ? (
                                format(field.value, "PPP")
                              ) : (
                                <span>Pick a date</span>
                              )}
                              <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={field.onChange}
                            disabled={(date) =>
                              date > new Date() || date < selectedCheque?.date!
                            }
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Clearing Bank */}
                <FormField
                  control={form.control}
                  name="clearingBank"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Clearing Bank</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select bank" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="bank-of-america">Bank of America</SelectItem>
                          <SelectItem value="chase">Chase Bank</SelectItem>
                          <SelectItem value="wells-fargo">Wells Fargo</SelectItem>
                          <SelectItem value="citibank">Citibank</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Clearing Branch */}
                <FormField
                  control={form.control}
                  name="clearingBranch"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Clearing Branch</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Clearing Reference */}
                <FormField
                  control={form.control}
                  name="clearingReference"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Clearing Reference</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Remarks */}
              <FormField
                control={form.control}
                name="remarks"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Remarks</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Enter any additional remarks..."
                        className="resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Attachments */}
              <FormField
                control={form.control}
                name="attachments"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Supporting Documents</FormLabel>
                    <FormControl>
                      <Input type="file" multiple />
                    </FormControl>
                    <FormDescription>
                      Upload any relevant clearing documents
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <DialogFooter>
                <Button variant="outline" onClick={() => setClearingModalOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit">Process Clearing</Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
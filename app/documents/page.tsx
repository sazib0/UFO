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
import { ChevronRight, Home, Search, Filter, FileDown, FileUp, Plus, FileIcon, FileText, FileSpreadsheet, File as FilePdf, MoreHorizontal, Folder } from "lucide-react";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { format } from "date-fns";

type Document = {
  id: string;
  name: string;
  type: "pdf" | "spreadsheet" | "document" | "other";
  category: string;
  size: string;
  lastModified: Date;
  owner: string;
  status: "active" | "archived" | "draft";
};

const mockDocuments: Document[] = [
  {
    id: "1",
    name: "Q1 Financial Report 2024",
    type: "spreadsheet",
    category: "Financial",
    size: "2.5 MB",
    lastModified: new Date(2024, 2, 15),
    owner: "John Doe",
    status: "active",
  },
  {
    id: "2",
    name: "Tax Filing Documentation",
    type: "pdf",
    category: "Tax",
    size: "5.1 MB",
    lastModified: new Date(2024, 2, 10),
    owner: "Jane Smith",
    status: "active",
  },
  {
    id: "3",
    name: "Employee Handbook 2024",
    type: "document",
    category: "HR",
    size: "1.8 MB",
    lastModified: new Date(2024, 1, 28),
    owner: "HR Department",
    status: "active",
  },
  {
    id: "4",
    name: "Vendor Contracts",
    type: "pdf",
    category: "Legal",
    size: "3.2 MB",
    lastModified: new Date(2024, 2, 5),
    owner: "Legal Team",
    status: "active",
  },
];

const categories = [
  { label: "Financial", icon: Folder },
  { label: "Tax", icon: Folder },
  { label: "HR", icon: Folder },
  { label: "Legal", icon: Folder },
  { label: "Marketing", icon: Folder },
  { label: "Operations", icon: Folder },
];

export default function DocumentsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [selectedType, setSelectedType] = useState<string>("all");

  const getTypeIcon = (type: Document["type"]) => {
    switch (type) {
      case "pdf":
        return <FilePdf className="h-4 w-4 text-red-500" />;
      case "spreadsheet":
        return <FileSpreadsheet className="h-4 w-4 text-green-500" />;
      case "document":
        return <FileText className="h-4 w-4 text-blue-500" />;
      default:
        return <FileIcon className="h-4 w-4" />;
    }
  };

  const filteredDocuments = mockDocuments.filter((doc) => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || doc.category === selectedCategory;
    const matchesType = selectedType === "all" || doc.type === selectedType;
    return matchesSearch && matchesCategory && matchesType;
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
        <span className="text-foreground">Documents</span>
      </div>

      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Document Management</h1>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <FileDown className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button variant="outline" size="sm">
            <FileUp className="mr-2 h-4 w-4" />
            Import
          </Button>
          <Button size="sm">
            <Plus className="mr-2 h-4 w-4" />
            Upload Document
          </Button>
        </div>
      </div>

      {/* Categories */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {categories.map((category) => (
          <Button
            key={category.label}
            variant={selectedCategory === category.label ? "default" : "outline"}
            className="h-auto py-4 flex flex-col gap-2"
            onClick={() => setSelectedCategory(
              selectedCategory === category.label ? "" : category.label
            )}
          >
            <category.icon className="h-6 w-6" />
            <span>{category.label}</span>
          </Button>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search documents..."
            className="pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <Select defaultValue="all" onValueChange={setSelectedType}>
            <SelectTrigger className="w-[180px]">
              <Filter className="mr-2 h-4 w-4" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="pdf">PDF</SelectItem>
              <SelectItem value="spreadsheet">Spreadsheet</SelectItem>
              <SelectItem value="document">Document</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Documents Table */}
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Size</TableHead>
              <TableHead>Last Modified</TableHead>
              <TableHead>Owner</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredDocuments.map((doc) => (
              <TableRow key={doc.id}>
                <TableCell>
                  <div className="flex items-center gap-2">
                    {getTypeIcon(doc.type)}
                    <span className="font-medium">{doc.name}</span>
                  </div>
                </TableCell>
                <TableCell>{doc.category}</TableCell>
                <TableCell>{doc.size}</TableCell>
                <TableCell>{format(doc.lastModified, "MMM d, yyyy")}</TableCell>
                <TableCell>{doc.owner}</TableCell>
                <TableCell>
                  <div className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium
                    ${doc.status === "active" ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200" :
                    doc.status === "archived" ? "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200" :
                    "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"}`}>
                    {doc.status.charAt(0).toUpperCase() + doc.status.slice(1)}
                  </div>
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>View</DropdownMenuItem>
                      <DropdownMenuItem>Download</DropdownMenuItem>
                      <DropdownMenuItem>Share</DropdownMenuItem>
                      <DropdownMenuItem>Archive</DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
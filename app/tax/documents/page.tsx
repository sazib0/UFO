import { ModulePage } from "@/components/shared/module-page";
import { FileText, FolderOpen, Download, CalendarClock } from "lucide-react";

export default function TaxDocumentsPage() {
  return (
    <ModulePage
      breadcrumbs={[{ label: "Tax", href: "/tax" }, { label: "Tax Documents" }]}
      title="Tax Documents"
      description="Returns, certificates, correspondence and supporting documents."
      stats={[
        { icon: FileText, label: "Documents", value: "54" },
        { icon: FolderOpen, label: "Categories", value: "5" },
        { icon: Download, label: "Downloads (Month)", value: "18" },
        { icon: CalendarClock, label: "Newest", value: "Apr 24, 2024" },
      ]}
      tabs={[
        {
          name: "All Documents",
          columns: ["Document", "Category", "Period", "Uploaded", "Size"],
          rows: [
            ["Q1 2024 Income Tax Return.pdf", "Returns", "Q1 2024", "Apr 12, 2024", "1.8 MB"],
            ["Sales Tax Certificate Mar.pdf", "Certificates", "Mar 2024", "Apr 20, 2024", "420 KB"],
            ["Payroll Tax Filing Q1.pdf", "Returns", "Q1 2024", "Apr 14, 2024", "2.3 MB"],
            ["Revenue Authority Letter.pdf", "Correspondence", "-", "Apr 8, 2024", "180 KB"],
            ["Depreciation Schedule 2024.xlsx", "Supporting", "FY 2024", "Mar 30, 2024", "640 KB"],
          ],
        },
        {
          name: "Correspondence",
          columns: ["From / To", "Subject", "Date", "Response Due", "Status"],
          rows: [
            ["Tax Authority", "Notice: payroll tax variance", "Apr 8, 2024", "May 8, 2024", "Response in progress"],
            ["Tax Authority", "Confirmation of Q1 acceptance", "Apr 15, 2024", "-", "No action needed"],
          ],
        },
      ]}
    />
  );
}

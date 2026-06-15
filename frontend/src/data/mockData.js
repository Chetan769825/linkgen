import {
  UploadCloud,
  Link2,
  QrCode,
  Share2,
  FileText,
  Download,
} from "lucide-react";

export const features = [
  {
    icon: UploadCloud,
    title: "Easy File Upload",
    desc: "Drag and drop your documents and upload them securely in seconds.",
  },
  {
    icon: Link2,
    title: "Instant Shareable Links",
    desc: "Generate private, clean and secure links for every uploaded file.",
  },
  {
    icon: QrCode,
    title: "QR Code Generation",
    desc: "Create QR codes so users can access your shared files instantly.",
  },
  {
    icon: Share2,
    title: "Share Anywhere",
    desc: "Share on WhatsApp, email, LinkedIn, Twitter and other platforms.",
  },
];

export const files = [
  {
    name: "Project_Report.pdf",
    type: "PDF",
    size: "2.45 MB",
    date: "12 May 2024",
    downloads: 45,
    color: "bg-red-500",
  },
  {
    name: "Resume.docx",
    type: "DOCX",
    size: "1.12 MB",
    date: "11 May 2024",
    downloads: 32,
    color: "bg-blue-500",
  },
  {
    name: "Financial_Data.xlsx",
    type: "XLSX",
    size: "3.08 MB",
    date: "10 May 2024",
    downloads: 28,
    color: "bg-green-500",
  },
  {
    name: "Presentation.pptx",
    type: "PPTX",
    size: "5.67 MB",
    date: "09 May 2024",
    downloads: 18,
    color: "bg-orange-500",
  },
];

export const stats = [
  {
    label: "Total Files",
    value: "128",
    icon: FileText,
  },
  {
    label: "Shared Links",
    value: "96",
    icon: Link2,
  },
  {
    label: "QR Codes",
    value: "4",
    icon: QrCode,
  },
  {
    label: "Downloads",
    value: "1.2K",
    icon: Download,
  },
];
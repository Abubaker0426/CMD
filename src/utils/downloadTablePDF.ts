import jsPDF from "jspdf"
import autoTable from "jspdf-autotable"
import { toast } from "sonner"
import { Column, DownloadPDFProps } from "../types/downloadButtton"

export function downloadTablePDF<T>({ title, fileName, columns, data, }: DownloadPDFProps<T>) {
  const doc = new jsPDF()
  doc.setFontSize(18)
  doc.text(title, 14, 20)
  autoTable(doc, {
    startY: 30,
    theme: "grid",
    head: [columns.map((c) => c.header)],
    body: data.map((row: any) =>
      columns.map((c) => row[c.key] ?? "")
    ),
    headStyles: {
      fillColor: [59, 130, 246],
    },
  })
  doc.save(fileName)
  toast.success("PDF downloaded successfully!")
}
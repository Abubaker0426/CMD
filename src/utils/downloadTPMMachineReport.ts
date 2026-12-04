import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import { toast } from 'sonner'
import type { DownloadTPMReportProps } from '../types/downloadButtton'

export const downloadTPMMachineReport = ({
  machineId,
  machineName,
  location,
  batch,
  lastScanTime,
  status,
  remark,
  totalMaintenanceTime,
  estimatedDuration,
  trackLogs,
  performed_by,
}: DownloadTPMReportProps) => {
  const doc = new jsPDF()
  doc.setFontSize(18)
  doc.text('TPM Machine Report', 14, 15)
  autoTable(doc, {
    startY: 25,
    theme: 'grid',
    head: [['Field', 'Value']],
    body: [
      ['M/C ID', machineId],
      ['M/C Name', machineName],
      ['Location', location],
      ['Batch', batch ?? ''],
      ['Last Scan', lastScanTime],
      ['Performed ID', performed_by ?? ''],
      ['Status', status],
      ['Machine Remarks', remark],
      ['Total Maintenance Time', `${totalMaintenanceTime} Seconds`],
      ['Estimated Duration', `${estimatedDuration} Minutes`],
    ],
  })
  const finalY = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 10
  autoTable(doc, {
    startY: finalY,
    theme: 'grid',
    head: [['Tasks Completed', 'Date & Time', 'Duration', 'Efficiency', 'Status']],
    body: trackLogs.map((log) => [
      // log.taskName,
      log.tasks_completed || 'N/A',
      log.actualDateTime,
      `${log.actualTime}s`,
      log.efficiency,
      log.status,
    ]),
  })
  doc.save(`${machineId}-TPM-Report.pdf`)
  toast.success('TPM report downloaded successfully')
}

import { Printer, X } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '../../ui/button'
import type { TransferRow } from '../../../pages/cmd/types/dc-roport'

interface DCReportModelProps {
  open: boolean
  transfers: TransferRow[]
  onClose: () => void
}

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }
    return entities[character]
  })

const displayValue = (value: string) => value || '—'

export default function DCReportModel({ open, transfers, onClose }: DCReportModelProps) {
  if (!open || transfers.length === 0) return null

  const firstTransfer = transfers[0]

  const handlePrint = () => {
    const printWindow = window.open('', '_blank', 'width=1000,height=800')
    if (!printWindow) {
      toast.error('Pop-up blocked. Allow pop-ups to print the DC.')
      return
    }

    const itemRows = transfers
      .map(
        (transfer) => `
      <tr>
        <td>${escapeHtml(displayValue(transfer.itemCode))}</td>
        <td>${escapeHtml(displayValue(transfer.description))}</td>
        <td class="center">${escapeHtml(displayValue(transfer.quantityTransferred))}</td>
        <td class="center">No</td>
        <td class="center"></td>
      </tr>
    `
      )
      .join('')

    printWindow.document.write(`
      <!doctype html>
      <html>
        <head>
          <meta charset="UTF-8" />
          <title>Transfer Challan ${escapeHtml(firstTransfer.transferNo)}</title>
          <style>
            * { box-sizing: border-box; }
            body { margin: 0; padding: 6mm 8mm; color: #111; font-family: Arial, sans-serif; font-size: 11px; }
            h1, h2, p { margin: 0; }
            .company { text-align: center; font-size: 16px; font-weight: 700; }
            .address { margin-top: 2px; text-align: center; line-height: 1.25; }
            .tin { position: absolute; top: 8mm; left: 8mm; }
            .title { width: 250px; margin: 6px auto; padding: 3px; border: 1px solid #222; text-align: center; font-size: 15px; font-weight: 700; }
            .summary { display: flex; justify-content: space-between; gap: 12px; margin-top: 8px; }
            .transfer-to { max-width: 62%; line-height: 1.35; }
            .meta { border-collapse: collapse; min-width: 180px; }
            .meta th, .meta td { border: 1px solid #222; padding: 3px 6px; text-align: center; }
            .reference { display: grid; grid-template-columns: 1fr 1fr 1fr; margin-top: 10px; }
            .reference div { min-height: 28px; border: 1px solid #222; padding: 3px 5px; text-align: center; font-weight: 700; }
            .items { width: 100%; border-collapse: collapse; table-layout: fixed; }
            .items th, .items td { border: 1px solid #222; padding: 3px 4px; vertical-align: top; overflow-wrap: anywhere; }
            .items th { text-align: center; }
            .items .number { width: 12%; }
            .items .description { width: 52%; }
            .items .quantity { width: 13%; }
            .items .uom { width: 12%; }
            .items .received { width: 11%; }
            .center { text-align: center; }
            .notice { margin-top: 5px; font-weight: 700; }
            .signatures { display: flex; justify-content: space-between; margin-top: 20px; font-weight: 700; }
            @page { size: A4 portrait; margin: 6mm; }
            @media print { body { padding: 0; } }
          </style>
        </head>
        <body>
          <p class="tin">TIN NO: __________________</p>
          <h1 class="company">INDIAN DESIGNS EXPORT PVT. LTD. - I</h1>
          <p class="address">No. 10, 1st A Main Road,<br />Bangalore - 560045</p>
          <h2 class="title">Transfer Challan</h2>
          <div class="summary">
            <div class="transfer-to">
              <strong>Transfer To:</strong><br />
              ${escapeHtml(displayValue(firstTransfer.toLocation))}
            </div>
            <table class="meta">
              <tr><th>Date</th><th>Page</th></tr>
              <tr><td>${escapeHtml(displayValue(firstTransfer.transferDate))}</td><td>1</td></tr>
              <tr><th colspan="2">Transfer Number</th></tr>
              <tr><td colspan="2">${escapeHtml(displayValue(firstTransfer.transferNo))}</td></tr>
            </table>
          </div>
          <div class="reference">
            <div>Reference</div>
            <div>Description</div>
            <div>Required By<br />${escapeHtml(displayValue(firstTransfer.requiredBy))}</div>
          </div>
          <table class="items">
            <thead>
              <tr>
                <th class="number">Item Number</th>
                <th class="description">Description</th>
                <th class="quantity">Quantity<br />Transferred</th>
                <th class="uom">UOM</th>
                <th class="received">Quantity<br />Received</th>
              </tr>
            </thead>
            <tbody>${itemRows}</tbody>
          </table>
          <p class="notice">(Inter-unit transfer only - Not for Sales)</p>
          <div class="signatures">
            <span>Receiver's Signature</span>
            <span>Partner / Manager</span>
          </div>
          <script>
            window.onload = function () {
              window.focus();
              window.print();
              window.onafterprint = function () { window.close(); };
            };
          </script>
        </body>
      </html>
    `)
    printWindow.document.close()
  }

  return (
    <div
      className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/60 p-5"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      style={{ zIndex: '1000', padding: '10px' }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="dc-preview-title"
        className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-lg bg-white shadow-xl p-5"
      >
        <header className="flex items-center justify-between border-b px-5 py-3">
          <h2 id="dc-preview-title" className="text-lg font-semibold">
            DC Report Preview
          </h2>
          <button type="button" onClick={onClose} aria-label="Close preview">
            <X className="h-5 w-5" />
          </button>
        </header>

        <div className="overflow-auto p-5 text-sm">
          <div className="mb-5 text-center">
            <h3 className="text-lg font-bold">INDIAN DESIGNS EXPORT PVT. LTD. - I</h3>
            <p>No. 10, 1st A Main Road, Bangalore - 560045</p>
            <h4 className="mx-auto mt-3 w-fit border border-gray-700 px-12 py-1 text-base font-bold">
              Transfer Challan
            </h4>
          </div>
          <div className="mb-4 grid grid-cols-2 gap-3">
            <div>
              <p>
                <strong>Transfer To:</strong> {displayValue(firstTransfer.toLocation)}
              </p>
              <p>
                <strong>From:</strong> {displayValue(firstTransfer.fromLocation)}
              </p>
            </div>
            <div className="text-right">
              <p>
                <strong>Date:</strong> {displayValue(firstTransfer.transferDate)}
              </p>
              <p>
                <strong>Transfer Number:</strong> {displayValue(firstTransfer.transferNo)}
              </p>
              <p>
                <strong>Required By:</strong> {displayValue(firstTransfer.requiredBy)}
              </p>
            </div>
          </div>
          <div className="mb-2 grid grid-cols-3 border border-gray-700 text-center">
            <p className="border-r p-1">
              <strong>Reference</strong>
            </p>
            <p className="border-r p-1">
              <strong>Description</strong>
            </p>
            <p className="p-1">
              <strong>Required By</strong>
              <br />
              {displayValue(firstTransfer.requiredBy)}
            </p>
          </div>
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-700 p-2">Item Number</th>
                <th className="border border-gray-700 p-2">Description</th>
                <th className="border border-gray-700 p-2">Quantity Transferred</th>
                <th className="border border-gray-700 p-2">UOM</th>
                <th className="border border-gray-700 p-2">Quantity Received</th>
              </tr>
            </thead>
            <tbody>
              {transfers.map((transfer) => (
                <tr key={transfer.id}>
                  <td className="border border-gray-700 px-1 py-1">
                    {displayValue(transfer.itemCode)}
                  </td>
                  <td className="border border-gray-700 px-1 py-1">
                    {displayValue(transfer.description)}
                  </td>
                  <td className="border border-gray-700 px-1 py-1 text-center">
                    {displayValue(transfer.quantityTransferred)}
                  </td>
                  <td className="border border-gray-700 px-1 py-1 text-center">No</td>
                  <td className="border border-gray-700 px-1 py-1" />
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-2 font-semibold">(Inter-unit transfer only - Not for Sales)</p>
          <div className="mt-5 flex justify-between font-semibold">
            <span>Receiver&apos;s Signature</span>
            <span>Partner / Manager</span>
          </div>
        </div>

        <footer className="flex justify-end gap-3 border-t px-5 py-3">
          <Button type="button" variant="outline" onClick={onClose}>
            Close
          </Button>
          <Button
            type="button"
            onClick={handlePrint}
            className="bg-blue-600 text-white hover:bg-blue-700"
          >
            <Printer className="h-4 w-4" />
            Print DC
          </Button>
        </footer>
      </section>
    </div>
  )
}

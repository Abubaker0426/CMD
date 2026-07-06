import { useEffect, useState } from "react"
import * as Dialog from "@radix-ui/react-dialog"
import QRCode from "qrcode"
import { X, Printer } from "lucide-react"
import { MachineRow } from "../../types/machineData"
import { toast } from "sonner"

type Props = {
  open: boolean
  onClose: () => void
  selectedRows: string[]
  machineData: MachineRow[]
}

export default function PrintQRModal({
  open,
  onClose,
  selectedRows,
  machineData,
}: Props) {
  const [qrList, setQrList] = useState<
    { machine: MachineRow; qrCodeUrl: string }[]
  >([])

  useEffect(() => {
    const generateQR = async () => {
      if (selectedRows.length === 0) {
        toast.error("Please select at least one machine")
        onClose()
        return
      }

      const selectedMachines = machineData.filter((m) =>
        selectedRows.includes(m.id)
      )

      const list = await Promise.all(
        selectedMachines.map(async (machine) => {
          // ── FIX: fallback to mcId → slNo → machine id if barcode is empty ──
          const qrValue =
            machine.barcode?.trim()     ||
            machine.mcId?.trim()        ||
            machine.slNo?.trim()        ||
            machine.id

          let qrCodeUrl = ''
          try {
            qrCodeUrl = await QRCode.toDataURL(qrValue, { width: 120 })
          } catch (err) {
            console.error(`QR generation failed for machine ${machine.id}:`, err)
          }

          return { machine, qrCodeUrl }
        })
      )

      // Only keep entries where QR was generated successfully
      const valid = list.filter((item) => item.qrCodeUrl !== '')
      setQrList(valid)

      if (valid.length === 0) {
        toast.error("No valid QR codes could be generated")
      } else {
        toast.success(`${valid.length} QR label${valid.length !== 1 ? "s" : ""} ready`)
      }
    }

    if (open) generateQR()
  }, [open, selectedRows, machineData])

  // ── Print fix: open a new window with ONLY the labels ──
  const handlePrint = () => {
    if (!qrList.length) {
      toast.error("No labels to print yet")
      return
    }

    const cards = qrList
      .map(
        ({ machine, qrCodeUrl }) => `
        <div class="card">
          <div class="left">
            <img src="${qrCodeUrl}" width="90" height="90" />
            <div class="barcode">${machine.barcode || machine.mcId || machine.slNo}</div>
          </div>
          <div class="right">
            <div class="sino">SiNo : ${machine.slNo}</div>
            <div class="row"><span>Org :</span> ${machine.organization ?? "—"}</div>
            <div class="row"><span>M/C ID :</span> ${machine.mcId ?? "—"}</div>
            <div class="row"><span>Name :</span> ${machine.mcName ?? "—"}</div>
            <div class="row"><span>Spec :</span> ${machine.specialization ?? "—"}</div>
            <div class="row"><span>Model :</span> ${machine.model ?? "—"}</div>
            <div class="row"><span>Mfg :</span> ${machine.manufactured ?? "—"}</div>
          </div>
        </div>`
      )
      .join("")

    const win = window.open("", "_blank", "width=900,height=700")
    if (!win) { toast.error("Pop-up blocked — please allow pop-ups"); return }

    win.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8" />
          <title>Machine QR Labels</title>
          <style>
            * { box-sizing: border-box; margin: 0; padding: 0; }
            body { font-family: Arial, sans-serif; padding: 16px; background: #fff; }
            h2 { font-size: 15px; margin-bottom: 14px; border-bottom: 1px solid #ccc; padding-bottom: 6px; }
            .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
            .card {
              display: flex; align-items: flex-start; gap: 10px;
              border: 1px solid #ccc; border-radius: 7px;
              padding: 10px; background: #fff;
              break-inside: avoid; page-break-inside: avoid;
            }
            .left { display: flex; flex-direction: column; align-items: center; flex-shrink: 0; }
            .left img { display: block; }
            .barcode { font-size: 8px; color: #555; margin-top: 4px; word-break: break-all; text-align: center; max-width: 90px; }
            .right { display: flex; flex-direction: column; gap: 3px; font-size: 11px; color: #111; }
            .sino { font-size: 12px; font-weight: 700; margin-bottom: 4px; }
            .row span { font-weight: 600; }
            @media print {
              body { padding: 8px; }
              h2 { margin-bottom: 10px; }
            }
          </style>
        </head>
        <body>
          <h2>Machine QR Labels</h2>
          <div class="grid">${cards}</div>
          <script>
            window.onload = function () {
              window.print();
              window.onafterprint = function () { window.close(); };
            };
          </script>
        </body>
      </html>
    `)
    win.document.close()
    toast.success("Print dialog opened")
  }

  return (
    <Dialog.Root open={open} onOpenChange={onClose}>
      <Dialog.Portal>

        {/* Overlay */}
        <Dialog.Overlay className="fixed inset-0 bg-black/60 print:hidden" style={{ zIndex: 9998 }} />

        <Dialog.Content
          className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-xl shadow-xl flex flex-col p-4"
          style={{ width: "min(950px, 95vw)", height: "85vh", zIndex: 9999 }}
        >
          {/* Header */}
          <div className="flex justify-between items-center px-5 py-4 border-b flex-shrink-0">
            <Dialog.Title className="text-lg font-semibold">
              Machine QR Labels
            </Dialog.Title>
            <Dialog.Close asChild>
              <button className="hover:text-red-500">
                <X size={20} />
              </button>
            </Dialog.Close>
          </div>

          {/* Print button */}
          <div className="flex justify-end px-5 py-3 border-b flex-shrink-0">
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm"
            >
              <Printer size={16} />
              Print Labels
            </button>
          </div>

          {/* Scrollable label area */}
          <div className="flex-1 overflow-y-auto p-2">
            <div className="grid grid-cols-3 gap-2">
              {qrList.map(({ machine, qrCodeUrl }) => (
                <div
                  key={machine.id}
                  className="border rounded-lg py-3 bg-white shadow-sm flex gap-3 items-start"
                >
                  {/* QR left */}
                  <div className="flex-shrink-0 flex flex-col items-center">
                    <img src={qrCodeUrl} alt="QR" className="w-[90px] h-[90px]" />
                    <div className="text-[9px] text-gray-500 font-mono mt-1 text-center break-all max-w-[90px]">
                      {machine.barcode || machine.mcId || machine.slNo}
                    </div>
                  </div>

                  {/* Details right */}
                  <div className="text-xs space-y-1">
                    <div><span className="font-semibold">M/C ID:</span> {machine.mcId}</div>
                    <div><span className="font-semibold">M/C Desc:</span> {machine.mcName}</div>
                    <div><span className="font-semibold">M/C Model:</span> {machine.model}</div>
                    <div><span className="font-semibold">M/C SLNo:</span> {machine.slNo}</div>
                    <div><span className="font-semibold">M/C Spec:</span> {machine.specialization}</div>
                    <div><span className="font-semibold">M/C Mfg:</span> {machine.manufactured}</div>
                    <div><span className="font-semibold">Organization:</span> {machine.organization}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
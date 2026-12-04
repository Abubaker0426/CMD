import { useEffect, useState } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import QRCode from 'qrcode'
import { Printer, X } from 'lucide-react'
import { type MachineRow } from '../../pages/cmd/types/machineData'
import { CustomDropdown } from './CustomDropdown'
import { Button } from '../ui/button'
import { toast } from 'sonner'
import ZebraBrowserPrintWrapper from 'zebra-browser-print-wrapper'

interface ZebraPrinter {
  name: string
  deviceType: string
  connection: string
  uid: string
  provider: string
  manufacturer: string
  version: number
}

interface QRLabel {
  machine: MachineRow
  qrCodeUrl: string
  code: string
}

interface PrinterChoice {
  key: string
  device: ZebraPrinter
}

type Props = {
  open: boolean
  onClose: () => void
  selectedRows: string[]
  machineData: MachineRow[]
}

const isZebraPrinter = (value: unknown): value is ZebraPrinter =>
  typeof value === 'object' &&
  value !== null &&
  'name' in value &&
  typeof value.name === 'string' &&
  'deviceType' in value &&
  typeof value.deviceType === 'string' &&
  'connection' in value &&
  typeof value.connection === 'string' &&
  'uid' in value &&
  typeof value.uid === 'string' &&
  'provider' in value &&
  typeof value.provider === 'string' &&
  'manufacturer' in value &&
  typeof value.manufacturer === 'string' &&
  'version' in value &&
  typeof value.version === 'number'

const encodeZplField = (value: string) =>
  Array.from(
    new TextEncoder().encode(value),
    (byte) => `\\${byte.toString(16).padStart(2, '0').toUpperCase()}`
  ).join('')

const buildZplLabel = (code: string) => {
  const encodedCode = encodeZplField(code)

  const labelWidth = 320
  const qrTop = 12

  const qrModuleCount = QRCode.create(code, {
    errorCorrectionLevel: 'M',
  }).modules.size

  // Keep QR size controlled
  const targetQRWidth = 260

  const qrMagnification = Math.max(1, Math.floor(targetQRWidth / qrModuleCount))

  const qrWidth = qrModuleCount * qrMagnification

  // Center QR horizontally
  const qrX = Math.round((labelWidth - qrWidth) / 2)

  // Reduce gap between QR and text
  const codeY = qrTop + qrWidth + 3

  return [
    '^XA',
    '^CI28',
    `^PW${labelWidth}`,
    '^LL360',
    '^LH0,0',
    // Centered QR code
    `^FO${qrX},${qrTop}^BQN,2,${qrMagnification}^FH\\^FDLA,${encodedCode}^FS`,
    // Centered machine code
    `^FO0,${codeY}^A0N,30,28^FB${labelWidth},1,0,C^FH\\^FD${encodedCode}^FS`,
    '^PQ1,0,1,Y',
    '^XZ',
  ].join('')
}

export default function PrintQRModal({ open, onClose, selectedRows, machineData }: Props) {
  const [qrList, setQrList] = useState<QRLabel[]>([])
  const [printerChoices, setPrinterChoices] = useState<PrinterChoice[]>([])
  const [selectedPrinterKey, setSelectedPrinterKey] = useState('')
  const [printerLoading, setPrinterLoading] = useState(false)
  const [printing, setPrinting] = useState(false)
  const [browserPrint, setBrowserPrint] = useState<ZebraBrowserPrintWrapper | null>(null)

  useEffect(() => {
    let active = true

    const generateQR = async () => {
      if (selectedRows.length === 0) {
        setQrList([])
        return
      }

      const selectedMachines = machineData.filter((machine) => selectedRows.includes(machine.id))

      const results = await Promise.all(
        selectedMachines.map(async (machine) => {
          const code =
            machine.barcode?.trim() || machine.mcId?.trim() || machine.slNo?.trim() || machine.id
          const qrCodeUrl = await QRCode.toDataURL(code, {
            width: 200,
            margin: 1,
            errorCorrectionLevel: 'M',
          })
          return { machine, qrCodeUrl, code }
        })
      )

      if (!active) return
      setQrList(results)
    }

    if (open) {
      void generateQR().catch((error: unknown) => {
        console.error('QR generation failed:', error)
        toast.error('Failed to generate machine QR labels')
      })
    }

    return () => {
      active = false
    }
  }, [open, selectedRows, machineData])

  useEffect(() => {
    if (!open) return

    let active = true
    setPrinterLoading(true)
    setPrinterChoices([])
    setSelectedPrinterKey('')
    setBrowserPrint(null)

    const zebraBrowserPrint = new ZebraBrowserPrintWrapper()
    void zebraBrowserPrint
      .getAvailablePrinters()
      .then((available: unknown) => {
        if (available instanceof Error) {
          throw available
        }
        if (!Array.isArray(available)) {
          throw new Error('Zebra Browser Print returned an unexpected printer list')
        }
        const devices = available.filter(isZebraPrinter)
        if (!active) return
        const choices = devices.map((device, index) => ({
          key: device.uid || `${device.name}-${index}`,
          device,
        }))
        setPrinterChoices(choices)
        setBrowserPrint(zebraBrowserPrint)
        if (choices.length > 0) {
          setSelectedPrinterKey(choices[0].key)
        } else {
          toast.error(
            'Browser Print found no usable printers. Check the Zebra USB connection and printer setup.'
          )
        }
      })
      .catch((error: unknown) => {
        if (!active) return
        console.error('Zebra Browser Print initialization failed:', error)
        const message =
          error instanceof Error && error.message === 'No printers available'
            ? 'Browser Print found no printers. Check the Zebra USB connection and printer setup.'
            : 'Could not connect to Zebra Browser Print. Make sure its service is running.'
        toast.error(message)
      })
      .finally(() => {
        if (active) setPrinterLoading(false)
      })

    return () => {
      active = false
    }
  }, [open])

  const handlePrint = async () => {
    if (qrList.length === 0) {
      toast.error('No labels are ready to print')
      return
    }

    const printer = printerChoices.find((choice) => choice.key === selectedPrinterKey)?.device
    if (!printer || !browserPrint) {
      toast.error('Select an available Zebra printer')
      return
    }

    setPrinting(true)
    try {
      browserPrint.setPrinter(printer)
      const status = await browserPrint.checkPrinterStatus()
      if (!status.isReadyToPrint) {
        toast.error(status.errors || 'The selected printer is not ready')
        return
      }

      const zpl = qrList.map(({ code }) => buildZplLabel(code)).join('')
      await browserPrint.print(zpl)
      toast.success(
        `${qrList.length} 40 × 45 mm label${qrList.length === 1 ? '' : 's'} sent to ${printer.name}`
      )
    } catch (error) {
      console.error('ZPL print failed:', error)
      toast.error(
        'Could not send labels to the printer. Check Browser Print and the USB connection.'
      )
    } finally {
      setPrinting(false)
    }
  }

  const printerOptions = printerChoices.map(({ key, device }) => ({
    label: device.name,
    value: key,
  }))

  return (
    <Dialog.Root open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/60" style={{ zIndex: 9998 }} />
        <Dialog.Content
          className="fixed left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col rounded-xl bg-white p-4 shadow-xl"
          style={{ width: 'min(950px, 95vw)', height: '85vh', zIndex: 9999 }}
        >
          <div className="flex flex-shrink-0 items-center justify-between border-b px-5 py-4">
            <Dialog.Title className="text-lg font-semibold">40 × 45 mm Machine Labels</Dialog.Title>
            <Dialog.Close asChild>
              <button type="button" className="hover:text-red-500" aria-label="Close">
                <X size={20} />
              </button>
            </Dialog.Close>
          </div>

          <div className="flex flex-shrink-0 flex-wrap items-center justify-end gap-3 border-b px-5 py-3">
            {printerChoices.length > 1 && (
              <div className="w-64">
                <CustomDropdown
                  value={selectedPrinterKey}
                  onValueChange={setSelectedPrinterKey}
                  dummyOptions={printerOptions}
                  useDummyData
                  placeholder="Select printer"
                  disabled={printing}
                />
              </div>
            )}
            <Button
              type="button"
              onClick={() => void handlePrint()}
              disabled={
                printerLoading || printing || qrList.length === 0 || printerChoices.length === 0
              }
              className="bg-purple-600 text-white hover:bg-purple-700"
            >
              <Printer size={16} />
              {printing ? 'Sending...' : 'Print Labels'}
            </Button>
          </div>

          <div className="flex-1 overflow-y-auto p-4">
            {printerChoices.length === 0 && !printerLoading && (
              <p className="mb-4 rounded bg-amber-50 p-3 text-sm text-amber-800">
                Direct USB printing needs the Zebra Browser Print service installed and running on
                this PC.
              </p>
            )}
            <div className="flex flex-wrap gap-3">
              {qrList.map(({ machine, qrCodeUrl, code }) => (
                <div
                  key={machine.id}
                  className="flex h-[45mm] w-[40mm] flex-col items-center justify-start border border-gray-300 bg-white"
                >
                  <img
                    src={qrCodeUrl}
                    alt={`QR code for ${code}`}
                    className="mt-[2mm] h-[36mm] w-[36mm]"
                  />
                  <div className="mt-[0.5mm] max-w-full overflow-hidden text-center font-mono text-[18px] font-bold leading-tight">
                    {code}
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

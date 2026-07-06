
import CustomTable, { ColumnDef } from '../../../custom/CustomTable'
import { getPendingColumns } from '../../../../constants/tableColumns/BreakdownColums'
import { TableStateWrapper } from '../../../custom/TableStateWrapper'
import { PendingTicket, PendingTicketsTableProps } from '../../../../types/pendingTicket'

export function PendingTicketsTable({ tickets, loading = false, onAssignClick, }: PendingTicketsTableProps) {
  const columns = getPendingColumns(onAssignClick)
  return (
    <>
      <TableStateWrapper
        loading={loading}
        isEmpty={tickets.length === 0}
        emptyMessage="No pending tickets"
        loadingMessage="Loading pending tickets..."
      >
        <CustomTable
          data={tickets.map((ticket, index) => ({
            ...ticket,
            sno: index + 1,
          }))}
          columns={columns}
        />
      </TableStateWrapper >
    </>

  )
}
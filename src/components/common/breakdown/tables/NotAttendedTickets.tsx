import CustomTable, { ColumnDef } from '../../../custom/CustomTable'
import { getNotAttendedColumns } from '../../../../constants/tableColumns/BreakdownColums'
import { TableStateWrapper } from '../../../custom/TableStateWrapper'
import { NotAttendedTicket, NotAttendedTicketsTableProps } from '../../../../types/notAttendedTicket'

export function NotAttendedTicketsTable({ tickets, loading = false, onAssignClick, }: NotAttendedTicketsTableProps) {
  const columns = getNotAttendedColumns(onAssignClick)
  return (
    <>
      <TableStateWrapper
        loading={loading}
        isEmpty={tickets.length === 0}
        emptyMessage="No not attended tickets"
        loadingMessage="Loading not attended tickets..."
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
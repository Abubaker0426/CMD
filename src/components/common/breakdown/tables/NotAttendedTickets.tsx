import CustomTable from '../../../custom/CustomTable'
import { getNotAttendedColumns } from './BreakdownColums'
import { TableStateWrapper } from '../../../custom/TableStateWrapper'
import { type NotAttendedTicketsTableProps } from '../../../../pages/breakdown/types/notAttendedTicket'

export function NotAttendedTicketsTable({
  tickets,
  loading = false,
  emptyMessage = 'No not attended tickets',
  onAssignClick,
}: NotAttendedTicketsTableProps) {
  const columns = getNotAttendedColumns(onAssignClick)
  return (
    <>
      <TableStateWrapper
        loading={loading}
        isEmpty={tickets.length === 0}
        emptyMessage={emptyMessage}
        loadingMessage="Loading not attended tickets..."
      >
        <CustomTable
          data={tickets.map((ticket, index) => ({
            ...ticket,
            sno: index + 1,
          }))}
          columns={columns}
        />
      </TableStateWrapper>
    </>
  )
}

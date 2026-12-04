import CustomTable from '../../../custom/CustomTable'
import { getPendingColumns } from './BreakdownColums'
import { TableStateWrapper } from '../../../custom/TableStateWrapper'
import { type PendingTicketsTableProps } from '../../../../pages/breakdown/types/pendingTicket'

export function PendingTicketsTable({
  tickets,
  loading = false,
  emptyMessage = 'No pending tickets',
  onAssignClick,
}: PendingTicketsTableProps) {
  const columns = getPendingColumns(onAssignClick)
  return (
    <>
      <TableStateWrapper
        loading={loading}
        isEmpty={tickets.length === 0}
        emptyMessage={emptyMessage}
        loadingMessage="Loading pending tickets..."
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

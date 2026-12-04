import Schedule from '../../components/common/tpm/Schedule'
import { useTPMMachines } from './hooks/useTPMMachines'

export default function WeeklySchedule() {
  const { machines, locations, batches, loading, error } = useTPMMachines('Weekly')
  return (
    <Schedule
      type="Weekly"
      machines={machines} //  API data
      loading={loading} //  API loading
      error={error}
      locations={locations} //  NEW
      batches={batches} //  NEW
    />
  )
}

import Schedule from '../../components/common/tpm/Schedule'
import { useTPMMachines } from './hooks/useTPMMachines'

export default function MonthlySchedule() {
  const { machines, locations, batches, loading } = useTPMMachines('Monthly')
  return (
    <Schedule
      type="Monthly"
      machines={machines}      //  API data
      loading={loading}        //  API loading
      locations={locations}    //  NEW
      batches={batches}        //  NEW
    />
  )
}
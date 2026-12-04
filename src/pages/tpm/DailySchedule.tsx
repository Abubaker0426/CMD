import Schedule from '../../components/common/tpm/Schedule'
import { useTPMMachines } from './hooks/useTPMMachines'

export default function DailySchedule() {
  // ✅ GET DATA FROM API HOOK
  const { machines, locations, batches, loading, error } = useTPMMachines('Daily')
  return (
    <Schedule
      type="Daily"
      machines={machines} //  API data
      loading={loading} //  API loading
      error={error}
      locations={locations} //  NEW
      batches={batches} //  NEW
      // tasks={dailyTasks}  //  befor its used to get the dummy data
      // trackLogs={actualTrackTimeLog}
    />
  )
}

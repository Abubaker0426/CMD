import { X, Clock } from 'lucide-react'
import { Button } from '../../ui/button'
import { type TPMMachineDetailsModelProps } from '../../../types/tpmMachineDetailsModel'
import { downloadTPMMachineReport } from '../../../utils/downloadTPMMachineReport'

export function TPMMachineDetailsModel({
  isOpen,
  onClose,
  machineId,
  machineName,
  location,
  lastScanTime,
  scheduleType,
  tasks,
  trackLogs,
  batch,
  status,
  remark,
  performed_by,
}: TPMMachineDetailsModelProps) {
  if (!isOpen) return null
  const totalEstimatedTime = tasks.reduce(
    (sum, task) => sum + (Number((task as { estimatedTime?: unknown }).estimatedTime) || 0),
    0
  )

  //  the download report
  const handleDownloadReport = () => {
    downloadTPMMachineReport({
      machineId,
      machineName,
      location,
      batch,
      lastScanTime,
      status,
      remark: remark ?? '',
      totalMaintenanceTime: totalEstimatedTime,
      estimatedDuration: Math.floor(totalEstimatedTime / 60),
      trackLogs,
      performed_by,
    })
  }
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      {/* Modal Content */}
      <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-8 py-5 flex items-center justify-between gap-4">
          <div>
            {/* <h2 className="text-gray-900 text-xl font-bold">{machineName}</h2> */}
            <div className="flex flex-wrap items-center gap-6 mt-2 text-sm text-gray-900">
              <p>
                <b>M/C ID:</b> {machineId}
              </p>
              <p>
                <b>Name:</b> {machineName || 'N/A'}
              </p>
              <p>
                <b>Location:</b> {location || 'N/A'}
              </p>
              <p>
                <b>Batch:</b> {batch || 'N/A'}
              </p>
              <p>
                <b>Last Scan:</b>{' '}
                {lastScanTime ? new Date(lastScanTime).toLocaleDateString() : 'N/A'}
              </p>
              <p>
                <b>Performed ID</b> {performed_by || 'N/A'}
              </p>
              <p>
                <b>Status:</b>{' '}
                <span
                  className={`px-2 py-1 rounded text-xs font-semibold ${
                    status === 'Completed'
                      ? 'bg-green-100 text-green-700'
                      : status === 'Pending'
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-red-100 text-red-700'
                  }`}
                >
                  {status || 'N/A'}
                </span>
              </p>
            </div>
          </div>
          <Button
            onClick={onClose}
            variant="ghost"
            size="icon"
            className="hover:bg-gray-100 text-gray-800 hover:text-gray-600 rounded-full transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Scrollable Body */}
        <div className="p-8 overflow-y-auto custom-scrollbar">
          {/* Schedule Type Badge */}
          <div className="mb-8">
            <span className="inline-flex items-center px-4 py-2 rounded-lg bg-blue-50 text-blue-700 border border-blue-100 font-medium text-sm">
              <Clock className="w-4 h-4  m-3 " /> {scheduleType} Maintenance Schedule
            </span>
          </div>
          {/* Scheduled Service Tasks */}
          <div className="mb-10">
            {/* the remark data part */}
            <h3 className="text-gray-900 text-xl font-bold">Machine Remarks</h3>
            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm p-4 my-4">
              <p className="text-gray-900 font-semibold text-lg">{remark} </p>
            </div>
            {/*  the download part   */}
            <div className="bg-gradient-to-br bg-blue-600 to-indigo-700 rounded-2xl p-6 text-white shadow-md  mb-5">
              <div className="  flex  md:flex-row items-center justify-between gap-6">
                <div>
                  <p className="text-blue-100 text-xs font-bold uppercase tracking-widest mb-2">
                    {' '}
                    Total Maintenance Time
                  </p>
                  <div className="flex items-baseline gap-2">
                    <p className="text-xl font-black">{totalEstimatedTime}</p>
                    <p className="text-xl font-medium opacity-70">Seconds</p>
                  </div>
                </div>
                <div className="h-10 w-px bg-white/20 hidden md:block" />
                <div className="text-center md:text-left">
                  <p className="text-blue-100 text-xs font-bold uppercase tracking-widest mb-2">
                    Estimated Duration
                  </p>
                  <div className="flex items-baseline gap-2">
                    <p className="text-xl font-black">{Math.floor(totalEstimatedTime / 60)}</p>
                    <p className="text-xl font-medium opacity-70">Minutes</p>
                  </div>
                </div>
                <Button
                  onClick={handleDownloadReport}
                  className="bg-white text-blue-600 hover:bg-blue-50 font-bold px-8 py-6 rounded-xl shadow-lg transition-all active:scale-95"
                >
                  Download Report
                </Button>
              </div>
            </div>
          </div>
          {/* the table  track efficiency and actule time per machine  */}
          {/* Actual Track-Time Log */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-gray-900 text-xl font-bold mx-2"> Actual Track-Time Log</h3>
            </div>
            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50/50 border-b border-gray-200">
                      <th className="px-6 py-4 text-left text-[10px] font-black text-gray-400 uppercase tracking-widest">
                        Tasks Completed
                      </th>
                      <th className="px-6 py-4 text-left text-[10px] font-black text-gray-400 uppercase tracking-widest">
                        Date & Time
                      </th>
                      <th className="px-6 py-4 text-left text-[10px] font-black text-gray-400 uppercase tracking-widest">
                        Duration
                      </th>
                      <th className="px-6 py-4 text-left text-[10px] font-black text-gray-400 uppercase tracking-widest">
                        Efficiency
                      </th>
                      <th className="px-6 py-4 text-left text-[10px] font-black text-gray-400 uppercase tracking-widest">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {trackLogs.map((log, logIndex) => {
                      const tlog = log as {
                        id?: unknown
                        tasks_completed?: unknown
                        actualDateTime?: unknown
                        actualTime?: unknown
                        efficiency?: unknown
                        status?: unknown
                      }
                      return (
                        <tr
                          key={tlog.id !== undefined ? String(tlog.id) : logIndex}
                          className="hover:bg-blue-50/30 transition-colors group"
                        >
                          <td className="px-6 py-4 text-gray-700 text-xs font-bold">
                            {String(tlog.tasks_completed ?? '')}{' '}
                          </td>
                          <td className="px-6 py-4 text-gray-500 text-xs font-medium">
                            {' '}
                            {tlog.actualDateTime
                              ? new Date(String(tlog.actualDateTime)).toLocaleString('en-GB', {
                                  timeZone: 'Asia/Kolkata',
                                })
                              : 'N/A'}
                          </td>
                          <td className="px-6 py-4 text-gray-700 text-xs font-bold">
                            {' '}
                            {String(tlog.actualTime ?? '')}
                          </td>
                          <td className="px-6 py-4 text-gray-700 text-xs font-bold">
                            {' '}
                            {String(tlog.efficiency ?? '')}
                          </td>
                          <td className="px-6 py-4">
                            <span
                              className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter border ${
                                tlog.status === 'On-Time'
                                  ? 'bg-green-50 text-green-700 border-green-100'
                                  : tlog.status === 'Delayed'
                                    ? 'bg-yellow-50 text-yellow-700 border-yellow-100'
                                    : 'bg-red-50 text-red-700 border-red-100'
                              }`}
                            >
                              {String(tlog.status ?? '')}
                            </span>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

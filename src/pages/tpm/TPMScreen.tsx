import { Tabs } from "../../components/layouts/Tab"
import DailySchedule from "./DailySchedule"
import MonthlySchedule from "./MonthlySchedule"
import WeeklySchedule from "./WeeklySchedule"

export default function TPMScreen() {
    const tabs = [
        { id: 'daily', label: 'Daily Schedule', content: <DailySchedule  /> },
        { id: 'weekly', label: 'Weekly Schedule ', content: <WeeklySchedule  /> },
        { id: 'monthly', label: 'Monthly Schedule ', content: <MonthlySchedule  /> },
    ]
    return (
        <div className="flex flex-col h-full p-8">
            <div className="mb-6">
                <h1 className="text-gray-800">Total Preventive Maintenance</h1>
            </div>
            <Tabs tabs={tabs} defaultTab="daily" />
        </div>
    )
}
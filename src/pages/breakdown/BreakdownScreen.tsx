import { Tabs } from "../../components/layouts/Tab"
import AssigningTicketsScreen from "./AssigningTicketsScreen"
import CompletedTicketsScreen from "./CompletedTicketsScreen"
import RaisedTicketsScreen from "./RaisedTicketsScreen"

export default function BreakdownScreen() {
    const tabs = [
        { id: 'raised', label: 'Raised Tickets', content: <RaisedTicketsScreen /> },
        { id: 'completed', label: 'Completed Tickets', content: <CompletedTicketsScreen /> },
        { id: 'assigning', label: 'Assigning Tickets', content: <AssigningTicketsScreen /> },
    ]

    return (
        <div className="flex flex-col h-full p-8">
            <div className="mb-6">
                <h1 className="text-gray-800">Breakdown Details</h1>
            </div>
            <Tabs tabs={tabs} defaultTab="raised" />
        </div>
    )
}
import { Tabs } from "../../components/layouts/Tab"
import MachineDataTab from "./MachineData"
import ViewTab from "./ViewData"
import MasterCreationTab from "./MasterCreation"
import WarehouseTab from "./Inventory"

export default function BreakdownScreen() {
    const tabs = [
        { id: 'machine-data', label: 'Machine Data', content: <MachineDataTab /> },
        { id: 'view', label: 'View', content: <ViewTab /> },
        { id: 'master-creation', label: 'Master Creation', content: <MasterCreationTab /> },
        { id: 'warehouse', label: 'Warehouse Data', content: <WarehouseTab /> },
    ]
    return (
        <div className="flex flex-col h-full p-8">
            <div className="mb-6"><h1 className="text-gray-800">Machine Details</h1></div>
            <Tabs tabs={tabs} defaultTab="machine-data" />
        </div>
    )
}
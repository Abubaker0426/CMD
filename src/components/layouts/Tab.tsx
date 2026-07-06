import { useState } from 'react'
import { TabsProps,Tab } from '../../types/layouts'

export function Tabs({ tabs, defaultTab }: TabsProps) {
  const [activeTab, setActiveTab] = useState(defaultTab ?? tabs[0]?.id)

  return (
    <div className="flex flex-col flex-1 min-h-0"> {/* flex-1 min-h-0 */}
      <div className="flex gap-0 border-b border-gray-300 mb-8">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-8 py-3 transition-all relative  ${
              activeTab === tab.id
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {tab.label}
            {activeTab === tab.id && (
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-blue-700" />
            )}
          </button>
        ))}
      </div>

      {/* ✅ Only render the active tab, not all of them */}
      <div className="flex-1 overflow-auto mt-8">
        {tabs.find((tab) => tab.id === activeTab)?.content}
      </div>
    </div>
  )
}
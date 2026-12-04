import { useState } from 'react'
import { type TabsProps } from '../../types/layouts'

export function Tabs({ tabs, defaultTab }: TabsProps) {
  const [activeTab, setActiveTab] = useState(defaultTab ?? tabs[0]?.id)

  return (
    <div className="flex flex-col flex-1 min-h-0">
      <div className="flex gap-0 overflow-x-auto border-b border-gray-300 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`relative shrink-0 whitespace-nowrap px-4 py-3 transition-all sm:px-6 lg:px-8 ${
              activeTab === tab.id
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {tab.label}
            {activeTab === tab.id && (
              <span className="absolute bottom-0 left-0 right-0 h-1 bg-blue-700" />
            )}
          </button>
        ))}
      </div>
      {/* ✅ Only render the active tab, not all of them */}
      <div className="min-w-0 flex-1 overflow-auto">
        {tabs.find((tab) => tab.id === activeTab)?.content}
      </div>
    </div>
  )
}

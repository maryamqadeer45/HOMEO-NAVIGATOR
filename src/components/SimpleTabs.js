import React, { useState } from 'react';

/**
 * Simple Tab Navigation Component
 * Perfect for your Sunday task!
 * 
 * Usage:
 * <SimpleTabs 
 *   tabs={[
 *     { id: 'tab1', label: 'Home', content: <HomeContent /> },
 *     { id: 'tab2', label: 'About', content: <AboutContent /> },
 *     { id: 'tab3', label: 'Contact', content: <ContactContent /> }
 *   ]}
 * />
 */
const SimpleTabs = ({ tabs, defaultTab = null }) => {
  const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]?.id);

  const activeTabContent = tabs.find(tab => tab.id === activeTab)?.content;

  return (
    <div className="w-full">
      {/* Tab Buttons */}
      <div className="flex border-b border-gray-200 bg-white">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`
              px-6 py-3 text-sm font-medium transition-colors duration-200
              ${
                activeTab === tab.id
                  ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }
            `}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="p-6 bg-white">
        {activeTabContent}
      </div>
    </div>
  );
};

export default SimpleTabs;


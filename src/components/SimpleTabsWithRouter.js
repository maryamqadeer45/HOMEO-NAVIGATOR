import React from 'react';
import { Link, useLocation } from 'react-router-dom';

/**
 * Tab Navigation with React Router
 * Each tab has its own URL/route
 * 
 * Usage in App.js:
 * <Route path="/tabs" element={<TabbedPage />} />
 * 
 * Then create routes for each tab:
 * <Route path="/tabs/home" element={<HomeTab />} />
 * <Route path="/tabs/about" element={<AboutTab />} />
 */
const SimpleTabsWithRouter = ({ tabs }) => {
  const location = useLocation();

  return (
    <div className="w-full">
      {/* Tab Navigation */}
      <div className="flex border-b border-gray-200 bg-white">
        {tabs.map((tab) => {
          const isActive = location.pathname === tab.path;
          return (
            <Link
              key={tab.id}
              to={tab.path}
              className={`
                px-6 py-3 text-sm font-medium transition-colors duration-200
                ${
                  isActive
                    ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }
              `}
            >
              {tab.label}
            </Link>
          );
        })}
      </div>

      {/* Content is rendered by Routes in App.js */}
    </div>
  );
};

export default SimpleTabsWithRouter;


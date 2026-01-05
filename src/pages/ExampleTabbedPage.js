import React from 'react';
import SimpleTabs from '../components/SimpleTabs';

/**
 * Example Page using Simple Tabs
 * This shows you how to use the SimpleTabs component
 */
const ExampleTabbedPage = () => {
  // Define your tabs
  const tabs = [
    {
      id: 'home',
      label: 'Home',
      content: (
        <div>
          <h2 className="text-2xl font-bold mb-4">Home Tab</h2>
          <p>This is the home tab content. You can put any React component here!</p>
        </div>
      ),
    },
    {
      id: 'about',
      label: 'About',
      content: (
        <div>
          <h2 className="text-2xl font-bold mb-4">About Tab</h2>
          <p>This is the about tab content.</p>
        </div>
      ),
    },
    {
      id: 'contact',
      label: 'Contact',
      content: (
        <div>
          <h2 className="text-2xl font-bold mb-4">Contact Tab</h2>
          <p>This is the contact tab content.</p>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-center">Simple Tab Navigation Example</h1>
        <SimpleTabs tabs={tabs} />
      </div>
    </div>
  );
};

export default ExampleTabbedPage;


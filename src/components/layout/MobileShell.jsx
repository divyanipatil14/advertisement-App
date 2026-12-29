import React from 'react';
import SidebarNav from './SidebarNav';

/**
 * Responsive App Shell:
 * - Mobile / small tablet (< lg): Centered Android-style mobile app viewport (max-w-md mx-auto min-h-screen shadow-xl)
 * - Desktop (lg+): Full-width fluid layout with persistent Left Sidebar Navigation
 */
export default function MobileShell({ children }) {
  return (
    <div className="min-h-screen w-full flex justify-center lg:justify-start lg:bg-surface">
      <div className="relative w-full max-w-md lg:max-w-none min-h-screen bg-surface shadow-xl lg:shadow-none flex flex-col lg:flex-row overflow-x-clip border-x border-slate-200/70 lg:border-none">
        <SidebarNav />
        <div className="flex-1 min-w-0 flex flex-col min-h-screen">{children}</div>
      </div>
    </div>
  );
}

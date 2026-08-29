import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import type { NavigationTab, UserRole } from '../../types';
import { Info } from 'lucide-react';

interface AppShellProps {
  activeTab: NavigationTab;
  onSelectTab: (tab: NavigationTab) => void;
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({
  activeTab,
  onSelectTab,
  children,
}) => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [currentRole, setCurrentRole] = useState<UserRole>('beekeeper');

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      {/* Sidebar */}
      <Sidebar
        activeTab={activeTab}
        onSelectTab={onSelectTab}
        isOpen={isMobileOpen}
        onCloseMobile={() => setIsMobileOpen(false)}
      />

      {/* Main Layout Container (Offset by Sidebar width on desktop) */}
      <div className="flex-1 flex flex-col lg:pl-72 transition-all">
        {/* Top Header */}
        <Header
          activeTab={activeTab}
          onToggleSidebar={() => setIsMobileOpen(!isMobileOpen)}
          currentRole={currentRole}
          onChangeRole={setCurrentRole}
        />

        {/* Global Architecture Notice Banner */}
        <div className="bg-amber-500/10 border-b border-amber-200/80 px-4 sm:px-6 py-2">
          <div className="flex items-center gap-2 text-xs text-amber-900 font-medium max-w-7xl mx-auto">
            <Info className="w-4 h-4 text-amber-700 shrink-0" />
            <div className="truncate">
              <span className="font-bold uppercase tracking-wider text-[11px] bg-amber-200/80 text-amber-900 px-1.5 py-0.5 rounded mr-1.5">
                Prototype Architecture
              </span>
              <span>
                Software-only build foundation. Telemetry layer operates with virtual sensors labeled{' '}
                <strong className="font-bold">SIMULATED IoT DATA</strong> while adhering to standard ingestion schemas for real hardware.
              </span>
            </div>
          </div>
        </div>

        {/* Main Dynamic Content Area */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>

        {/* Professional Footer */}
        <footer className="border-t border-slate-200 bg-white px-6 py-4 mt-auto">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-700">Honey Chain</span>
              <span>—</span>
              <span>Smart Beekeeping & Honey Traceability Platform</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1.5 text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                Telemetry API Contract Active
              </span>
              <span>Stage: Foundation Setup</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

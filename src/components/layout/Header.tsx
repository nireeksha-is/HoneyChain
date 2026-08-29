import React from 'react';
import { Menu, Shield, Bell, CheckCircle2 } from 'lucide-react';
import type { NavigationTab, UserRole } from '../../types';
import { SimulatedBadge } from './SimulatedBadge';

interface HeaderProps {
  activeTab: NavigationTab;
  onToggleSidebar: () => void;
  currentRole: UserRole;
  onChangeRole: (role: UserRole) => void;
}

const tabTitles: Record<NavigationTab, { title: string; category: string }> = {
  dashboard: { title: 'Beekeeper Operations & Harvest Dashboard', category: 'Beekeeping' },
  hives: { title: 'Hive & Apiary Registry', category: 'Beekeeping' },
  'virtual-iot': { title: 'Virtual IoT Telemetry Layer', category: 'Sensors' },
  batches: { title: 'Honey Batch Quality & Processing', category: 'Harvest' },
  ledger: { title: 'Blockchain Traceability Ledger', category: 'Verification' },
  qr: { title: 'Consumer QR Verification Engine', category: 'Transparency' },
  auth: { title: 'Role-Based Access Control', category: 'Security' },
};

const roles: { id: UserRole; label: string }[] = [
  { id: 'beekeeper', label: 'Beekeeper' },
  { id: 'inspector', label: 'Inspector' },
  { id: 'processor', label: 'Processor' },
  { id: 'consumer', label: 'Consumer' },
  { id: 'admin', label: 'Admin' },
];

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onToggleSidebar,
  currentRole,
  onChangeRole,
}) => {
  const current = tabTitles[activeTab] || { title: 'Honey Chain', category: 'Platform' };

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/90 px-4 sm:px-6 py-3.5 transition-all">
      <div className="flex items-center justify-between gap-4">
        {/* Left: Mobile Toggle & Page Title */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={onToggleSidebar}
            className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-900 lg:hidden transition-colors"
            aria-label="Toggle navigation menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full hidden sm:inline-block">
                {current.category}
              </span>
              <h1 className="text-lg sm:text-xl font-bold text-slate-900 truncate tracking-tight">
                {current.title}
              </h1>
            </div>
          </div>
        </div>

        {/* Right: Simulated Badge, Role Switcher, System Status */}
        <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
          {/* Unmistakable Simulated IoT Data Badge */}
          <SimulatedBadge size="sm" showDetails={false} />

          {/* Role Perspective Switcher Scaffolding */}
          <div className="hidden md:flex items-center gap-1.5 bg-slate-100/90 border border-slate-200 p-1 rounded-lg text-xs">
            <div className="flex items-center gap-1 px-2 text-slate-600 font-medium">
              <Shield className="w-3.5 h-3.5 text-slate-500" />
              <span>Role:</span>
            </div>
            <select
              value={currentRole}
              onChange={(e) => onChangeRole(e.target.value as UserRole)}
              className="bg-white border border-slate-200 text-slate-800 font-semibold rounded-md px-2 py-1 text-xs cursor-pointer focus:outline-none focus:ring-1 focus:ring-amber-500"
            >
              {roles.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.label}
                </option>
              ))}
            </select>
          </div>

          {/* Core System Status */}
          <div className="hidden xl:flex items-center gap-1.5 text-xs text-emerald-700 font-medium bg-emerald-50 border border-emerald-200/80 px-2.5 py-1 rounded-lg">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>Platform Shell Active</span>
          </div>

          <div className="p-2 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer" title="Alerts & System Messages">
            <Bell className="w-4 h-4" />
          </div>
        </div>
      </div>
    </header>
  );
};

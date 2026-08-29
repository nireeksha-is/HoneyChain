import React from 'react';
import {
  LayoutDashboard,
  Hexagon,
  Cpu,
  PackageCheck,
  Link2,
  QrCode,
  ShieldCheck,
  ChevronRight,
  Radio,
} from 'lucide-react';
import type { NavigationTab } from '../../types';

interface SidebarProps {
  activeTab: NavigationTab;
  onSelectTab: (tab: NavigationTab) => void;
  isOpen: boolean;
  onCloseMobile?: () => void;
}

interface NavItem {
  id: NavigationTab;
  label: string;
  sublabel: string;
  icon: React.ComponentType<{ className?: string }>;
  tag?: string;
}

const navItems: NavItem[] = [
  {
    id: 'dashboard',
    label: 'Overview & Architecture',
    sublabel: 'System foundation & status',
    icon: LayoutDashboard,
  },
  {
    id: 'hives',
    label: 'Hive Management',
    sublabel: 'Apiaries & colony health',
    icon: Hexagon,
  },
  {
    id: 'virtual-iot',
    label: 'Virtual IoT Layer',
    sublabel: 'Telemetry stream & engine',
    icon: Cpu,
    tag: 'Simulated',
  },
  {
    id: 'batches',
    label: 'Honey Batches',
    sublabel: 'Harvest, purity & lab specs',
    icon: PackageCheck,
  },
  {
    id: 'ledger',
    label: 'Traceability Ledger',
    sublabel: 'Immutable audit trail',
    icon: Link2,
  },
  {
    id: 'qr',
    label: 'QR Verification',
    sublabel: 'Consumer bottle scanning',
    icon: QrCode,
  },
  {
    id: 'auth',
    label: 'Roles & Access',
    sublabel: 'Role-based permissions',
    icon: ShieldCheck,
  },
];

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onSelectTab,
  isOpen,
  onCloseMobile,
}) => {
  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-xs lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-72 bg-slate-900 text-slate-100 flex flex-col border-r border-slate-800 transition-transform duration-200 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="px-6 py-5 border-b border-slate-800/80 flex items-center gap-3">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 shadow-md shadow-amber-500/20 text-slate-950">
            <Hexagon className="w-6 h-6 stroke-[2.2] fill-amber-300/40" />
            <span className="absolute text-xs font-black tracking-tight text-slate-950">HC</span>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-base tracking-tight text-white">Honey Chain</span>
              <span className="text-[10px] uppercase font-semibold px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                Core
              </span>
            </div>
            <p className="text-xs text-slate-400">Traceability & Smart Apiary</p>
          </div>
        </div>

        {/* Navigation items */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          <div className="px-3 pb-2 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
            Platform Modules
          </div>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => {
                  onSelectTab(item.id);
                  if (onCloseMobile) onCloseMobile();
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left text-sm transition-all duration-150 group ${
                  isActive
                    ? 'bg-amber-500 text-slate-950 font-semibold shadow-sm shadow-amber-500/20'
                    : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Icon
                    className={`w-4 h-4 shrink-0 transition-colors ${
                      isActive ? 'text-slate-950' : 'text-amber-400/80 group-hover:text-amber-400'
                    }`}
                  />
                  <div className="truncate">
                    <div className="truncate text-sm leading-tight">{item.label}</div>
                    <div
                      className={`text-[11px] truncate leading-tight mt-0.5 ${
                        isActive ? 'text-slate-800 font-normal' : 'text-slate-400'
                      }`}
                    >
                      {item.sublabel}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0 ml-2">
                  {item.tag && (
                    <span
                      className={`text-[9px] uppercase font-bold px-1.5 py-0.5 rounded ${
                        isActive
                          ? 'bg-slate-950/20 text-slate-950'
                          : 'bg-amber-500/20 text-amber-300'
                      }`}
                    >
                      {item.tag}
                    </span>
                  )}
                  <ChevronRight
                    className={`w-3.5 h-3.5 opacity-40 transition-transform group-hover:translate-x-0.5 ${
                      isActive ? 'text-slate-950 opacity-90' : 'text-slate-400'
                    }`}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Architecture & Telemetry Footer Status */}
        <div className="p-4 m-3 rounded-xl bg-slate-800/60 border border-slate-700/60 text-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-400 font-medium flex items-center gap-1.5">
              <Radio className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
              Telemetry Gateway
            </span>
            <span className="text-[10px] text-emerald-300 font-mono font-semibold bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-800">
              API READY
            </span>
          </div>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            Telemetry ingestion contract is primed for simulated and physical IoT streams.
          </p>
        </div>
      </aside>
    </>
  );
};

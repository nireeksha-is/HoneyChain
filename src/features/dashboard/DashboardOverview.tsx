import React from 'react';
import {
  Hexagon,
  Cpu,
  PackageCheck,
  Link2,
  QrCode,
  ShieldCheck,
  CheckCircle2,
  Layers,
  ArrowRight,
  Database,
  Radio,
} from 'lucide-react';
import type { NavigationTab } from '../../types';
import { Card } from '../../components/common/Card';
import { SimulatedBadge } from '../../components/layout/SimulatedBadge';

interface DashboardOverviewProps {
  onNavigate: (tab: NavigationTab) => void;
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({ onNavigate }) => {
  const architecturalModules = [
    {
      id: 'hives' as NavigationTab,
      title: 'Hive Registry & Management',
      description: 'Physical & virtual apiary locations, colony registration, queen lineage tracking, and inspection logs.',
      status: 'Ready for Implementation',
      icon: Hexagon,
      color: 'text-amber-600',
      badge: 'Beekeeping Core',
    },
    {
      id: 'virtual-iot' as NavigationTab,
      title: 'Virtual IoT Telemetry Layer',
      description: 'Software-driven simulated environmental streams (temp, humidity, hive weight, acoustic frequency).',
      status: 'Contract Defined',
      icon: Cpu,
      color: 'text-amber-600',
      badge: 'Simulated Layer',
      isSimulated: true,
    },
    {
      id: 'batches' as NavigationTab,
      title: 'Honey Batches & Lab Quality',
      description: 'Harvest aggregation, botanical source identification, moisture profiling, and lab quality grading.',
      status: 'Structure Prepared',
      icon: PackageCheck,
      color: 'text-emerald-600',
      badge: 'Traceability',
    },
    {
      id: 'ledger' as NavigationTab,
      title: 'Blockchain Traceability Ledger',
      description: 'Cryptographic block generation, immutable state hashing, tamper-evident audit history.',
      status: 'Schema Scaffolded',
      icon: Link2,
      color: 'text-blue-600',
      badge: 'Ledger Engine',
    },
    {
      id: 'qr' as NavigationTab,
      title: 'Consumer QR Verification',
      description: 'Customer-facing verification portal for bottle scans displaying farm-to-jar provenance journey.',
      status: 'Portal Prepared',
      icon: QrCode,
      color: 'text-purple-600',
      badge: 'Consumer Portal',
    },
    {
      id: 'auth' as NavigationTab,
      title: 'Role-Based Access Control',
      description: 'Distinct interfaces and permission gates for Beekeepers, Lab Inspectors, Processors, and Consumers.',
      status: 'Roles Model Defined',
      icon: ShieldCheck,
      color: 'text-slate-700',
      badge: 'Security',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Hero Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-amber-500 via-amber-600 to-emerald-800 text-white p-6 sm:p-8 lg:p-10 shadow-lg">
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/30 backdrop-blur-md text-amber-200 border border-amber-300/30 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-amber-400"></span>
            Software Prototype Foundation Initialized
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
            Honey Chain Platform Foundation
          </h2>

          <p className="text-sm sm:text-base text-amber-100 leading-relaxed max-w-2xl">
            A software-only web platform for farm-to-jar honey traceability and smart apiary management.
            Built with a clean architectural foundation ready for role-based operations, simulated IoT streams,
            batch tracking, and cryptographic provenance verification.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <SimulatedBadge size="md" className="bg-slate-900/40 text-amber-300 border-amber-400/40" />
            <span className="text-xs text-amber-200/90 font-medium flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-300" />
              Unified Hardware Telemetry Ingestion Contract Ready
            </span>
          </div>
        </div>

        {/* Decorative background honeycomb elements */}
        <div className="absolute -right-12 -bottom-16 opacity-10 pointer-events-none">
          <Hexagon className="w-80 h-80 stroke-[1.5]" />
        </div>
      </div>

      {/* Architectural Principles / System Guardrails */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <Card
          title="Virtual Sensor Layer"
          subtitle="Clear separation of simulated telemetry"
          icon={<Cpu className="w-5 h-5" />}
        >
          <p className="text-xs text-slate-600 leading-relaxed mb-3">
            Simulated sensor streams will clearly be labeled as <strong className="font-semibold text-slate-900">SIMULATED IoT DATA</strong>. No simulated data will pretend to be physical hardware.
          </p>
          <div className="flex items-center gap-1.5 text-xs text-emerald-700 font-medium bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
            <Radio className="w-3.5 h-3.5" />
            <span>Hardware Telemetry Contract Prepped</span>
          </div>
        </Card>

        <Card
          title="Cryptographic Integrity"
          subtitle="End-to-end data provenance"
          icon={<Database className="w-5 h-5" />}
        >
          <p className="text-xs text-slate-600 leading-relaxed mb-3">
            Every honey batch links back to registered apiaries, verified hive telemetry parameters, and inspection certifications via immutable block structures.
          </p>
          <div className="flex items-center gap-1.5 text-xs text-blue-700 font-medium bg-blue-50 px-2.5 py-1 rounded-md border border-blue-200">
            <Link2 className="w-3.5 h-3.5" />
            <span>Verifiable Block Data Models</span>
          </div>
        </Card>

        <Card
          title="Role-Based Ecosystem"
          subtitle="Access tailored to supply chain actors"
          icon={<ShieldCheck className="w-5 h-5" />}
        >
          <p className="text-xs text-slate-600 leading-relaxed mb-3">
            Structured access models for Beekeepers (hives/harvest), Lab Inspectors (purity/moisture), Processors (packaging), and Consumers (QR verification).
          </p>
          <div className="flex items-center gap-1.5 text-xs text-slate-700 font-medium bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200">
            <Layers className="w-3.5 h-3.5" />
            <span>5 Core Supply Roles Configured</span>
          </div>
        </Card>
      </div>

      {/* Platform Architecture & Scaffolding Directory */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Platform Modules & Scaffold Roadmap</h3>
            <p className="text-xs text-slate-500">Each module has been created with sensible structural placeholders ready for subsequent development phases.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {architecturalModules.map((module) => {
            const Icon = module.icon;
            return (
              <div
                key={module.id}
                onClick={() => onNavigate(module.id)}
                className="group bg-white rounded-xl border border-slate-200 p-5 hover:border-amber-400 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="p-2.5 rounded-lg bg-amber-50 group-hover:bg-amber-100 text-amber-700 border border-amber-200/60 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-full border border-slate-200">
                      {module.badge}
                    </span>
                  </div>

                  <h4 className="font-bold text-slate-900 text-sm group-hover:text-amber-700 transition-colors">
                    {module.title}
                  </h4>
                  <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                    {module.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] font-medium text-slate-500 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                    {module.status}
                  </span>
                  <span className="text-xs font-semibold text-amber-700 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Inspect <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

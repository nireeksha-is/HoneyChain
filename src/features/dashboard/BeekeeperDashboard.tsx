import React, { useState, useEffect } from 'react';
import {
  Hexagon,
  Plus,
  PackageCheck,
  Cpu,
  Search,
  QrCode,
  ArrowRight,
  MapPin,
  Activity,
  Droplets,
} from 'lucide-react';
import type { HoneyBatch, NavigationTab, SupplyChainStage } from '../../types';
import { batchStore } from '../../services/batchStore';
import { simulatedIotStore } from '../../services/simulatedIotStore';
import type { SimulationPreset } from '../../services/simulatedIotStore';
import { Card } from '../../components/common/Card';
import { SimulatedBadge } from '../../components/layout/SimulatedBadge';
import { BatchRegistrationModal } from '../batches/BatchRegistrationModal';
import { BatchDetailsModal } from '../batches/BatchDetailsModal';

interface BeekeeperDashboardProps {
  onNavigate?: (tab: NavigationTab) => void;
}

export const BeekeeperDashboard: React.FC<BeekeeperDashboardProps> = () => {
  const [batches, setBatches] = useState<HoneyBatch[]>(batchStore.getBatches());
  const [hives, setHives] = useState(simulatedIotStore.getHives());
  const [preset, setPreset] = useState<SimulationPreset>(simulatedIotStore.getCurrentPreset());

  // Modal & Search States
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [selectedBatch, setSelectedBatch] = useState<HoneyBatch | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [stageFilter, setStageFilter] = useState<string>('all');

  // Subscriptions to stores
  useEffect(() => {
    const unsubBatches = batchStore.subscribe(() => {
      setBatches(batchStore.getBatches());
    });
    const unsubIot = simulatedIotStore.subscribe(() => {
      setHives(simulatedIotStore.getHives());
      setPreset(simulatedIotStore.getCurrentPreset());
    });
    return () => {
      unsubBatches();
      unsubIot();
    };
  }, []);

  const totalHarvestKg = batches.reduce((acc, b) => acc + b.quantityKg, 0);
  const totalJars = batches.reduce((acc, b) => acc + b.estimatedJars, 0);
  const avgMoisture = batches.length
    ? (batches.reduce((acc, b) => acc + b.moisturePercentage, 0) / batches.length).toFixed(1)
    : '17.2';
  const avgPurity = batches.length
    ? Math.round(batches.reduce((acc, b) => acc + b.purityScore, 0) / batches.length)
    : 98;

  const handlePresetChange = (p: SimulationPreset) => {
    simulatedIotStore.setPreset(p);
  };

  const filteredBatches = batches.filter((b) => {
    const matchesSearch =
      b.batchId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.traceabilityId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.honeyType.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.apiaryName.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStage = stageFilter === 'all' || b.currentStage === stageFilter;
    return matchesSearch && matchesStage;
  });

  return (
    <div className="space-y-8">
      {/* Top Welcome & Quick Action Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-amber-500 via-amber-600 to-emerald-800 text-white p-6 sm:p-8 shadow-lg">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-slate-950/40 text-amber-200 text-xs font-semibold border border-amber-300/30">
                Beekeeper Operations Center
              </span>
              <SimulatedBadge size="sm" className="bg-slate-900/40 text-amber-300 border-amber-400/40" />
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Apiary Harvest & Smart Beekeeping Dashboard
            </h2>

            <p className="text-xs sm:text-sm text-amber-100 leading-relaxed">
              Register extracted honey harvests, attach real-time simulated IoT hive telemetry snapshots,
              and track each batch through its farm-to-jar supply chain journey.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <button
              onClick={() => setIsRegisterOpen(true)}
              className="px-5 py-3 rounded-xl bg-slate-950 hover:bg-slate-900 text-amber-400 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg border border-amber-500/40 group"
            >
              <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform" />
              <span>+ Register New Honey Batch</span>
            </button>
          </div>
        </div>

        {/* Decorative honeycomb icon */}
        <div className="absolute -right-8 -bottom-12 opacity-10 pointer-events-none">
          <Hexagon className="w-64 h-64" />
        </div>
      </div>

      {/* Operational KPI Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        <Card title="Total Harvest Logged" subtitle="Across all apiaries" icon={<PackageCheck className="w-4 h-4" />}>
          <div className="flex items-baseline justify-between mt-1">
            <div className="text-2xl font-black text-slate-900">{totalHarvestKg} <span className="text-sm font-semibold text-slate-500">kg</span></div>
            <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
              ~{totalJars} Jars
            </span>
          </div>
        </Card>

        <Card title="Registered Hives" subtitle="Active telemetry nodes" icon={<Hexagon className="w-4 h-4" />}>
          <div className="flex items-baseline justify-between mt-1">
            <div className="text-2xl font-black text-slate-900">{hives.length} <span className="text-sm font-semibold text-slate-500">Hives</span></div>
            <span className="text-xs font-semibold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
              4 Virtual Sensors
            </span>
          </div>
        </Card>

        <Card title="Average Moisture" subtitle="Quality threshold < 18.5%" icon={<Droplets className="w-4 h-4" />}>
          <div className="flex items-baseline justify-between mt-1">
            <div className="text-2xl font-black text-slate-900">{avgMoisture}%</div>
            <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
              Passed Standard
            </span>
          </div>
        </Card>

        <Card title="Purity Grade Index" subtitle="Average certified purity" icon={<Activity className="w-4 h-4" />}>
          <div className="flex items-baseline justify-between mt-1">
            <div className="text-2xl font-black text-slate-900">{avgPurity} <span className="text-sm font-semibold text-slate-500">/ 100</span></div>
            <span className="text-xs font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
              0% Invert Sugar
            </span>
          </div>
        </Card>
      </div>

      {/* Live Virtual IoT Telemetry Feed with Preset Toggles */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Cpu className="w-5 h-5 text-amber-600" />
                Virtual IoT Hive Telemetry Monitor
              </h3>
              <SimulatedBadge size="sm" />
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Live software-simulated sensor layer. Toggle simulation presets to test dynamic telemetry values.
            </p>
          </div>

          {/* Simulation Preset Buttons */}
          <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 p-1 rounded-xl">
            <button
              onClick={() => handlePresetChange('normal')}
              className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-all ${
                preset === 'normal'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              🌿 Normal
            </button>
            <button
              onClick={() => handlePresetChange('nectar_flow')}
              className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-all ${
                preset === 'nectar_flow'
                  ? 'bg-amber-500 text-slate-950 shadow-xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              🍯 Nectar Flow
            </button>
            <button
              onClick={() => handlePresetChange('heat_stress')}
              className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-all ${
                preset === 'heat_stress'
                  ? 'bg-rose-500 text-white shadow-xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              ⚠️ Heat Alert
            </button>
            <button
              onClick={() => handlePresetChange('brood_active')}
              className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-all ${
                preset === 'brood_active'
                  ? 'bg-emerald-600 text-white shadow-xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              🐝 Brood Active
            </button>
          </div>
        </div>

        {/* Live Hive Sensor Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {hives.map((hive) => {
            const tel = hive.currentTelemetry;
            const isAlert = tel.temperatureCelsius > 36.5;

            return (
              <div
                key={hive.id}
                className={`p-4 rounded-xl border transition-all ${
                  isAlert
                    ? 'bg-rose-50/60 border-rose-200'
                    : 'bg-slate-50/80 border-slate-200 hover:border-amber-300'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs font-bold text-slate-900 bg-white px-2 py-0.5 rounded border border-slate-200">
                    {hive.code}
                  </span>
                  <span
                    className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded ${
                      tel.foragingActivity === 'peak'
                        ? 'bg-amber-100 text-amber-800'
                        : tel.foragingActivity === 'high'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {tel.foragingActivity} activity
                  </span>
                </div>

                <div className="text-xs text-slate-500 truncate mb-3">{hive.apiaryName}</div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-white p-2 rounded-lg border border-slate-200/80">
                    <span className="text-[10px] text-slate-400 block">Internal Temp</span>
                    <span
                      className={`font-bold ${
                        isAlert ? 'text-rose-600 font-extrabold' : 'text-slate-800'
                      }`}
                    >
                      {tel.temperatureCelsius}°C
                    </span>
                  </div>

                  <div className="bg-white p-2 rounded-lg border border-slate-200/80">
                    <span className="text-[10px] text-slate-400 block">Humidity</span>
                    <span className="font-bold text-slate-800">{tel.humidityPercentage}%</span>
                  </div>

                  <div className="bg-white p-2 rounded-lg border border-slate-200/80">
                    <span className="text-[10px] text-slate-400 block">Hive Weight</span>
                    <span className="font-bold text-slate-800">{tel.weightKg} kg</span>
                  </div>

                  <div className="bg-white p-2 rounded-lg border border-slate-200/80">
                    <span className="text-[10px] text-slate-400 block">Acoustics</span>
                    <span className="font-bold text-slate-800">{tel.frequencyHz} Hz</span>
                  </div>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-200/60 flex items-center justify-between text-[10px] text-slate-400 font-mono">
                  <span>SIMULATED STREAM</span>
                  <span className="text-emerald-700 font-sans font-semibold">● ONLINE</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Honey Batches Management & Traceability Table */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <PackageCheck className="w-5 h-5 text-emerald-600" />
              Registered Honey Batches & Supply Chain History
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Click any batch to inspect its unique QR code, laboratory quality certificates, and supply chain timeline.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Search */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search batch or QR..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-amber-500 w-44"
              />
            </div>

            {/* Filter by stage */}
            <select
              value={stageFilter}
              onChange={(e) => setStageFilter(e.target.value)}
              className="px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-300 rounded-lg text-slate-700 font-medium focus:outline-none"
            >
              <option value="all">All Stages</option>
              <option value="beekeeper">Beekeeper Origin</option>
              <option value="processor">Processing / Lab</option>
              <option value="distributor">Distribution</option>
              <option value="consumer">Consumer Verified</option>
            </select>

            <button
              onClick={() => setIsRegisterOpen(true)}
              className="px-3.5 py-1.5 text-xs font-bold rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 transition-colors flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>New Batch</span>
            </button>
          </div>
        </div>

        {/* Batches Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 font-semibold uppercase tracking-wider text-[11px] bg-slate-50/50">
                <th className="py-3 px-3">Batch & Trace ID</th>
                <th className="py-3 px-3">Floral Type & Origin</th>
                <th className="py-3 px-3">Harvest Yield</th>
                <th className="py-3 px-3">Quality & Moisture</th>
                <th className="py-3 px-3">Supply Chain Stage</th>
                <th className="py-3 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredBatches.map((batch) => {
                const stageStyles: Record<SupplyChainStage, string> = {
                  beekeeper: 'bg-amber-50 text-amber-800 border-amber-200',
                  processor: 'bg-blue-50 text-blue-800 border-blue-200',
                  distributor: 'bg-purple-50 text-purple-800 border-purple-200',
                  consumer: 'bg-emerald-50 text-emerald-800 border-emerald-200',
                };

                return (
                  <tr
                    key={batch.id}
                    className="hover:bg-amber-50/40 transition-colors group cursor-pointer"
                    onClick={() => setSelectedBatch(batch)}
                  >
                    <td className="py-3.5 px-3">
                      <div className="font-bold text-slate-900 font-mono flex items-center gap-1.5">
                        <Hexagon className="w-3.5 h-3.5 text-amber-600" />
                        {batch.batchId}
                      </div>
                      <div className="text-[11px] font-mono text-amber-700 mt-0.5">
                        {batch.traceabilityId}
                      </div>
                    </td>

                    <td className="py-3.5 px-3">
                      <div className="font-semibold text-slate-800">{batch.honeyType}</div>
                      <div className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5 truncate max-w-xs">
                        <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                        {batch.apiaryName}
                      </div>
                    </td>

                    <td className="py-3.5 px-3">
                      <div className="font-bold text-slate-900">{batch.quantityKg} kg</div>
                      <div className="text-[11px] text-slate-500">~{batch.estimatedJars} jars</div>
                    </td>

                    <td className="py-3.5 px-3">
                      <div className="flex items-center gap-1.5">
                        <span className="font-semibold text-slate-800">{batch.moisturePercentage}% Moist.</span>
                        <span className="text-[10px] text-emerald-700 bg-emerald-50 px-1 py-0.5 rounded font-bold">
                          {batch.purityScore}/100
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">{batch.qualityGrade}</div>
                    </td>

                    <td className="py-3.5 px-3">
                      <span
                        className={`inline-flex items-center gap-1 font-semibold uppercase text-[10px] px-2 py-0.5 rounded-full border ${
                          stageStyles[batch.currentStage]
                        }`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                        {batch.currentStage}
                      </span>
                    </td>

                    <td className="py-3.5 px-3 text-right">
                      <div className="flex items-center justify-end gap-1.5" onClick={(e) => e.stopPropagation()}>
                        <button
                          onClick={() => setSelectedBatch(batch)}
                          className="p-1.5 text-slate-500 hover:text-amber-700 hover:bg-amber-100 rounded-lg transition-colors"
                          title="View QR Code & Certificate"
                        >
                          <QrCode className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setSelectedBatch(batch)}
                          className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors flex items-center gap-1"
                        >
                          <span>Journey</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Batch Registration Modal */}
      <BatchRegistrationModal
        isOpen={isRegisterOpen}
        onClose={() => setIsRegisterOpen(false)}
        onSuccess={(newBatch) => {
          setSelectedBatch(newBatch);
        }}
      />

      {/* Batch Details & Journey Modal */}
      <BatchDetailsModal
        batch={selectedBatch}
        onClose={() => setSelectedBatch(null)}
        onBatchUpdated={(upd) => setSelectedBatch(upd)}
      />
    </div>
  );
};

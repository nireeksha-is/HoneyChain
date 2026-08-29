import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ArrowRight,
  Hexagon,
  FlaskConical,
  Truck,
  ShoppingBag,
  ShieldCheck,
  MapPin,
} from 'lucide-react';
import type { HoneyBatch, SupplyChainStage } from '../../types';
import { batchStore } from '../../services/batchStore';
import { SimulatedBadge } from '../../components/layout/SimulatedBadge';

interface BatchTimelineViewProps {
  batch: HoneyBatch;
  onBatchUpdated?: (updatedBatch: HoneyBatch) => void;
}

export const BatchTimelineView: React.FC<BatchTimelineViewProps> = ({
  batch,
  onBatchUpdated,
}) => {
  const [advancing, setAdvancing] = useState(false);
  const [advanceNote, setAdvanceNote] = useState('');
  const [customActor, setCustomActor] = useState('');

  const stageIcons = {
    beekeeper: Hexagon,
    processor: FlaskConical,
    distributor: Truck,
    consumer: ShoppingBag,
  };

  const stages: SupplyChainStage[] = ['beekeeper', 'processor', 'distributor', 'consumer'];
  const currentIdx = stages.indexOf(batch.currentStage);
  const nextStage = currentIdx < stages.length - 1 ? stages[currentIdx + 1] : null;

  const handleAdvance = () => {
    if (!nextStage) return;

    const defaultActors: Record<SupplyChainStage, { actor: string; loc: string }> = {
      beekeeper: { actor: 'Certified Beekeeper', loc: batch.apiaryLocation },
      processor: { actor: 'Himalayan Pure Lab & Processing', loc: 'Solan Bio-Park Hub' },
      distributor: { actor: 'GreenRoute Agro-Logistics Express', loc: 'Regional Distribution Center' },
      consumer: { actor: 'Organic Retail Shelf & Consumer Portal', loc: 'Retail Point of Sale' },
    };

    const nextInfo = defaultActors[nextStage];
    const updated = batchStore.advanceStage(
      batch.id,
      nextStage,
      customActor.trim() || nextInfo.actor,
      nextInfo.loc,
      advanceNote.trim() || `Batch stage successfully updated to ${nextStage.toUpperCase()}`
    );

    if (updated && onBatchUpdated) {
      onBatchUpdated(updated);
    }
    setAdvancing(false);
    setAdvanceNote('');
    setCustomActor('');
  };

  return (
    <div className="space-y-6">
      {/* Top Header Card */}
      <div className="bg-slate-900 text-white rounded-xl p-5 border border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-amber-400 bg-amber-950 px-2 py-0.5 rounded border border-amber-800">
                {batch.batchId}
              </span>
              <span className="text-xs font-semibold text-slate-300">
                Lot #{batch.batchNumber}
              </span>
            </div>
            <h3 className="text-lg font-bold text-white mt-1">
              {batch.honeyType} — Supply Chain Journey
            </h3>
            <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              {batch.apiaryName} • {batch.quantityKg} kg harvest
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="text-right hidden sm:block">
              <span className="text-[11px] text-slate-400 block">Current Status</span>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
                Stage: {batch.currentStage.toUpperCase()}
              </span>
            </div>
            {nextStage && (
              <button
                onClick={() => setAdvancing(!advancing)}
                className="px-3.5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-all shadow-sm shadow-amber-500/20"
              >
                <span>Advance to {nextStage.charAt(0).toUpperCase() + nextStage.slice(1)}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Advance Stage Modal / Drawer inline */}
        {advancing && nextStage && (
          <div className="mt-4 pt-4 border-t border-slate-800 bg-slate-950/60 p-4 rounded-lg space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" />
                Hand-off Batch to Stage: {nextStage.toUpperCase()}
              </h4>
              <button
                onClick={() => setAdvancing(false)}
                className="text-xs text-slate-400 hover:text-white"
              >
                Cancel
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] text-slate-300 mb-1">Actor / Facility Name</label>
                <input
                  type="text"
                  placeholder="e.g. Apex Bio-Lab Facility"
                  value={customActor}
                  onChange={(e) => setCustomActor(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 text-white text-xs px-3 py-1.5 rounded focus:outline-none focus:border-amber-500"
                />
              </div>
              <div>
                <label className="block text-[11px] text-slate-300 mb-1">Audit Log Note</label>
                <input
                  type="text"
                  placeholder="e.g. Lab purity certification passed"
                  value={advanceNote}
                  onChange={(e) => setAdvanceNote(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 text-white text-xs px-3 py-1.5 rounded focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>
            <button
              onClick={handleAdvance}
              className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded transition-colors flex items-center justify-center gap-1.5"
            >
              <CheckCircle2 className="w-4 h-4" />
              Confirm Stage Handoff & Record Audit Timestamp
            </button>
          </div>
        )}
      </div>

      {/* 4-Step Visual Progress Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200">
        <div className="grid grid-cols-4 gap-2 text-center relative">
          {stages.map((stage, idx) => {
            const isCompleted = idx <= currentIdx;
            const isCurrent = idx === currentIdx;
            const Icon = stageIcons[stage];

            return (
              <div key={stage} className="flex flex-col items-center">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center border-2 transition-all ${
                    isCompleted
                      ? 'bg-amber-500 border-amber-500 text-slate-950 font-bold shadow-xs'
                      : 'bg-slate-100 border-slate-300 text-slate-400'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <span
                  className={`text-xs mt-1.5 font-semibold capitalize ${
                    isCurrent
                      ? 'text-amber-800 font-bold'
                      : isCompleted
                      ? 'text-slate-800'
                      : 'text-slate-400'
                  }`}
                >
                  {stage}
                </span>
                <span className="text-[10px] text-slate-400">
                  {isCompleted ? 'Verified' : 'Pending'}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Detailed Timeline Steps */}
      <div className="space-y-4">
        {batch.timeline.map((step, idx) => {
          const Icon = stageIcons[step.stage];

          return (
            <div
              key={step.stage}
              className={`rounded-xl border p-5 transition-all ${
                step.completed
                  ? 'bg-white border-slate-200 shadow-xs'
                  : 'bg-slate-50/70 border-dashed border-slate-300 opacity-60'
              }`}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`p-2.5 rounded-xl shrink-0 mt-0.5 ${
                    step.completed
                      ? 'bg-amber-50 text-amber-700 border border-amber-200'
                      : 'bg-slate-100 text-slate-400 border border-slate-200'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded">
                        Step {idx + 1}: {step.stage}
                      </span>
                      <h4 className="font-bold text-slate-900 text-sm">{step.title}</h4>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                      {step.completed ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span>
                            {step.timestamp
                              ? new Date(step.timestamp).toLocaleDateString(undefined, {
                                  month: 'short',
                                  day: 'numeric',
                                  year: 'numeric',
                                  hour: '2-digit',
                                  minute: '2-digit',
                                })
                              : 'Logged'}
                          </span>
                        </>
                      ) : (
                        <>
                          <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                          <span>Pending Handoff</span>
                        </>
                      )}
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    {step.description}
                  </p>

                  {/* Actor and Location meta */}
                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 mt-2.5 pt-2 border-t border-slate-100">
                    <span className="font-medium text-slate-700">
                      Actor: <span className="font-normal text-slate-600">{step.actorName}</span>
                    </span>
                    <span>•</span>
                    <span className="font-medium text-slate-700">
                      Location: <span className="font-normal text-slate-600">{step.location}</span>
                    </span>
                    {step.verificationHash && (
                      <>
                        <span>•</span>
                        <span className="font-mono text-[11px] text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded border border-blue-200">
                          {step.verificationHash}
                        </span>
                      </>
                    )}
                  </div>

                  {/* Custom Stage Details */}
                  {step.details && (
                    <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 bg-slate-50 p-2.5 rounded-lg border border-slate-200/80 text-xs">
                      {Object.entries(step.details).map(([key, val]) => (
                        <div key={key} className="flex items-center justify-between gap-2">
                          <span className="text-slate-500">{key}:</span>
                          <span className="font-semibold text-slate-800 truncate">{val}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Special Simulated IoT Snapshot for Beekeeper Step */}
                  {step.stage === 'beekeeper' && batch.simulatedTelemetrySnapshot && (
                    <div className="mt-3 bg-amber-50/70 border border-amber-200 rounded-lg p-3 space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <SimulatedBadge size="sm" />
                          <span className="text-xs font-semibold text-amber-950">
                            Harvest Telemetry Snapshot
                          </span>
                        </div>
                        <span className="text-[10px] font-mono text-amber-800 bg-amber-200/60 px-1.5 py-0.5 rounded">
                          {batch.simulatedTelemetrySnapshot.sensorNodeId}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                        <div className="bg-white p-2 rounded border border-amber-200/80 text-center">
                          <span className="text-[10px] text-slate-500 block">Avg Hive Temp</span>
                          <span className="font-bold text-slate-900">
                            {batch.simulatedTelemetrySnapshot.avgTempCelsius}°C
                          </span>
                        </div>
                        <div className="bg-white p-2 rounded border border-amber-200/80 text-center">
                          <span className="text-[10px] text-slate-500 block">Avg Hive Humidity</span>
                          <span className="font-bold text-slate-900">
                            {batch.simulatedTelemetrySnapshot.avgHumidity}%
                          </span>
                        </div>
                        <div className="bg-white p-2 rounded border border-amber-200/80 text-center">
                          <span className="text-[10px] text-slate-500 block">Colony Pre-Weight</span>
                          <span className="font-bold text-slate-900">
                            {batch.simulatedTelemetrySnapshot.preHarvestWeightKg} kg
                          </span>
                        </div>
                        <div className="bg-white p-2 rounded border border-amber-200/80 text-center">
                          <span className="text-[10px] text-slate-500 block">Acoustic Frequency</span>
                          <span className="font-bold text-slate-900">
                            {batch.simulatedTelemetrySnapshot.harvestAcousticFreqHz} Hz
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

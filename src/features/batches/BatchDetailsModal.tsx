import React, { useState } from 'react';
import { X, ShieldCheck, Award, Droplets, Hexagon, Layers, QrCode } from 'lucide-react';
import type { HoneyBatch } from '../../types';
import { QRCodeView } from '../../components/common/QRCodeView';
import { BatchTimelineView } from './BatchTimelineView';
import { SimulatedBadge } from '../../components/layout/SimulatedBadge';

interface BatchDetailsModalProps {
  batch: HoneyBatch | null;
  onClose: () => void;
  onBatchUpdated?: (updated: HoneyBatch) => void;
}

export const BatchDetailsModal: React.FC<BatchDetailsModalProps> = ({
  batch,
  onClose,
  onBatchUpdated,
}) => {
  const [activeTab, setActiveTab] = useState<'timeline' | 'certificate' | 'qr'>('timeline');

  if (!batch) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-bold">
              <Hexagon className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-900 text-base">{batch.batchId}</span>
                <span className="text-xs font-mono text-amber-800 bg-amber-100 px-2 py-0.5 rounded font-semibold">
                  {batch.traceabilityId}
                </span>
                <span className="text-[11px] font-semibold uppercase px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                  {batch.qualityGrade}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                {batch.honeyType} • Harvested {batch.harvestDate}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Tab Navigation */}
        <div className="px-6 border-b border-slate-200 flex gap-6 text-sm font-semibold bg-white">
          <button
            onClick={() => setActiveTab('timeline')}
            className={`py-3 border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'timeline'
                ? 'border-amber-500 text-amber-900'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Layers className="w-4 h-4" />
            Supply Chain Timeline
          </button>

          <button
            onClick={() => setActiveTab('certificate')}
            className={`py-3 border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'certificate'
                ? 'border-amber-500 text-amber-900'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Award className="w-4 h-4" />
            Lab Quality & Telemetry
          </button>

          <button
            onClick={() => setActiveTab('qr')}
            className={`py-3 border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'qr'
                ? 'border-amber-500 text-amber-900'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <QrCode className="w-4 h-4" />
            QR Traceability Label
          </button>
        </div>

        {/* Modal Body Content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {activeTab === 'timeline' && (
            <BatchTimelineView
              batch={batch}
              onBatchUpdated={(upd) => {
                if (onBatchUpdated) onBatchUpdated(upd);
              }}
            />
          )}

          {activeTab === 'certificate' && (
            <div className="space-y-6">
              {/* Quality Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                    <Droplets className="w-4 h-4 text-sky-600" />
                    <span>Moisture Content</span>
                  </div>
                  <div className="text-xl font-bold text-slate-900">{batch.moisturePercentage}%</div>
                  <span className="text-[10px] text-emerald-700 font-medium bg-emerald-50 px-1.5 py-0.5 rounded mt-1 inline-block">
                    Passed (&lt; 18.5% Standard)
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                    <Award className="w-4 h-4 text-amber-600" />
                    <span>Purity Score</span>
                  </div>
                  <div className="text-xl font-bold text-slate-900">{batch.purityScore} / 100</div>
                  <span className="text-[10px] text-amber-700 font-medium bg-amber-50 px-1.5 py-0.5 rounded mt-1 inline-block">
                    0% Added Sugars
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>Diastase Activity</span>
                  </div>
                  <div className="text-xl font-bold text-slate-900">{batch.diastaseActivity} DN</div>
                  <span className="text-[10px] text-emerald-700 font-medium bg-emerald-50 px-1.5 py-0.5 rounded mt-1 inline-block">
                    Raw Active Enzymes
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                    <Hexagon className="w-4 h-4 text-purple-600" />
                    <span>Color Pfund Scale</span>
                  </div>
                  <div className="text-xl font-bold text-slate-900">{batch.colorPfund} mm</div>
                  <span className="text-[10px] text-slate-600 truncate block mt-1">
                    {batch.colorDescription}
                  </span>
                </div>
              </div>

              {/* Apiary & Origin Specs */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
                <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Hexagon className="w-4 h-4 text-amber-600" />
                  Origin & Harvest Verification Details
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-slate-500 block">Apiary Source:</span>
                    <span className="font-semibold text-slate-800">{batch.apiaryName}</span>
                    <span className="text-slate-500 block text-[11px] mt-0.5">{batch.apiaryLocation}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Registered Hives:</span>
                    <span className="font-semibold text-slate-800">{batch.hiveIds.join(', ')}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Harvest Yield:</span>
                    <span className="font-semibold text-slate-800">
                      {batch.quantityKg} kg (~{batch.estimatedJars} jars @ 500g)
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Registration Timestamp:</span>
                    <span className="font-semibold text-slate-800 font-mono">
                      {new Date(batch.registeredAt).toLocaleString()}
                    </span>
                  </div>
                </div>

                {batch.notes && (
                  <div className="pt-3 border-t border-slate-100 text-xs">
                    <span className="text-slate-500 block font-medium">Beekeeper Harvest Notes:</span>
                    <p className="text-slate-700 mt-1 italic">{batch.notes}</p>
                  </div>
                )}
              </div>

              {/* Simulated Telemetry Snapshot */}
              {batch.simulatedTelemetrySnapshot && (
                <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <SimulatedBadge size="md" />
                      <span className="text-sm font-bold text-amber-950">
                        Harvest-Time Environmental Snapshot
                      </span>
                    </div>
                    <span className="text-xs font-mono text-amber-800 font-semibold bg-amber-100 px-2 py-0.5 rounded">
                      Node: {batch.simulatedTelemetrySnapshot.sensorNodeId}
                    </span>
                  </div>

                  <p className="text-xs text-amber-900/80 leading-relaxed">
                    Telemetry values recorded from the virtual IoT layer during colony extraction.
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                    <div className="bg-white p-3 rounded-lg border border-amber-200 text-center">
                      <span className="text-slate-500 text-[11px] block">Hive Internal Temp</span>
                      <span className="text-base font-bold text-slate-900">
                        {batch.simulatedTelemetrySnapshot.avgTempCelsius}°C
                      </span>
                    </div>
                    <div className="bg-white p-3 rounded-lg border border-amber-200 text-center">
                      <span className="text-slate-500 text-[11px] block">Hive Internal Humidity</span>
                      <span className="text-base font-bold text-slate-900">
                        {batch.simulatedTelemetrySnapshot.avgHumidity}%
                      </span>
                    </div>
                    <div className="bg-white p-3 rounded-lg border border-amber-200 text-center">
                      <span className="text-slate-500 text-[11px] block">Colony Pre-Weight</span>
                      <span className="text-base font-bold text-slate-900">
                        {batch.simulatedTelemetrySnapshot.preHarvestWeightKg} kg
                      </span>
                    </div>
                    <div className="bg-white p-3 rounded-lg border border-amber-200 text-center">
                      <span className="text-slate-500 text-[11px] block">Colony Acoustic Freq</span>
                      <span className="text-base font-bold text-slate-900">
                        {batch.simulatedTelemetrySnapshot.harvestAcousticFreqHz} Hz
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'qr' && (
            <div className="flex flex-col items-center justify-center py-4">
              <QRCodeView
                traceabilityId={batch.traceabilityId}
                batchNumber={batch.batchNumber}
                honeyType={batch.honeyType}
                apiaryName={batch.apiaryName}
                size={220}
              />
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
          <span className="text-xs text-slate-500">
            Honey Chain Cryptographic Provenance Certificate
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold rounded-lg bg-slate-800 hover:bg-slate-700 text-white transition-colors"
          >
            Close Inspector
          </button>
        </div>
      </div>
    </div>
  );
};

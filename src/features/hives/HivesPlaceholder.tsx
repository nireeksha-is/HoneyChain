import React, { useState, useEffect } from 'react';
import {
  Hexagon,
  MapPin,
  Radio,
} from 'lucide-react';
import type { Hive } from '../../types';
import { simulatedIotStore, APIARY_REGISTRY } from '../../services/simulatedIotStore';
import { Card } from '../../components/common/Card';
import { SimulatedBadge } from '../../components/layout/SimulatedBadge';

export const HivesPlaceholder: React.FC = () => {
  const [hives, setHives] = useState<Hive[]>(simulatedIotStore.getHives());
  const [selectedHive, setSelectedHive] = useState<Hive | null>(hives[0] || null);

  useEffect(() => {
    const unsub = simulatedIotStore.subscribe(() => {
      setHives(simulatedIotStore.getHives());
    });
    return () => unsub();
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Hexagon className="w-6 h-6 text-amber-600" />
            Apiaries & Hive Colony Registry
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Real-time hive colony management with attached Virtual IoT sensor layer and telemetry history.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <SimulatedBadge size="sm" />
        </div>
      </div>

      {/* Apiary Location Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {APIARY_REGISTRY.map((ap) => {
          const apiaryHives = hives.filter((h) => ap.hives.includes(h.code));
          return (
            <Card
              key={ap.id}
              title={ap.name}
              subtitle={ap.location}
              icon={<MapPin className="w-4 h-4 text-amber-600" />}
            >
              <div className="space-y-2 mt-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500">Registered Colonies:</span>
                  <span className="font-bold text-slate-800">{apiaryHives.length} Hives</span>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {apiaryHives.map((h) => (
                    <button
                      key={h.id}
                      onClick={() => setSelectedHive(h)}
                      className={`text-[11px] font-mono font-semibold px-2 py-0.5 rounded border transition-colors ${
                        selectedHive?.id === h.id
                          ? 'bg-amber-500 text-slate-950 border-amber-500'
                          : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                      }`}
                    >
                      {h.code}
                    </button>
                  ))}
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Selected Hive Telemetry & Colony Details Inspector */}
      {selectedHive && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-6 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm font-bold text-slate-900 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-md">
                  {selectedHive.code}
                </span>
                <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  Status: {selectedHive.status.toUpperCase()}
                </span>
              </div>
              <h3 className="text-base font-bold text-slate-900 mt-1">
                {selectedHive.apiaryName}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Queen Lineage: <strong>{selectedHive.queenLineage}</strong> • Installed {selectedHive.installationDate}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200 flex items-center gap-1.5">
                <Radio className="w-3.5 h-3.5 animate-pulse" />
                Virtual Sensor Node Online
              </span>
            </div>
          </div>

          {/* Real-time Telemetry Values */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center">
              <span className="text-xs text-slate-500 block">Core Brood Temperature</span>
              <span className="text-2xl font-black text-slate-900 mt-1 block">
                {selectedHive.currentTelemetry.temperatureCelsius}°C
              </span>
              <span className="text-[10px] text-emerald-700 font-medium">Optimal: 34.5°C - 35.5°C</span>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center">
              <span className="text-xs text-slate-500 block">Internal Relative Humidity</span>
              <span className="text-2xl font-black text-slate-900 mt-1 block">
                {selectedHive.currentTelemetry.humidityPercentage}%
              </span>
              <span className="text-[10px] text-emerald-700 font-medium">Optimal: 50% - 60%</span>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center">
              <span className="text-xs text-slate-500 block">Live Hive Weight</span>
              <span className="text-2xl font-black text-slate-900 mt-1 block">
                {selectedHive.currentTelemetry.weightKg} kg
              </span>
              <span className="text-[10px] text-amber-700 font-medium">Nectar flow indicator</span>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center">
              <span className="text-xs text-slate-500 block">Colony Acoustic Frequency</span>
              <span className="text-2xl font-black text-slate-900 mt-1 block">
                {selectedHive.currentTelemetry.frequencyHz} Hz
              </span>
              <span className="text-[10px] text-blue-700 font-medium">Calm queen state</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

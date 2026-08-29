import React from 'react';
import { Cpu, Radio, ShieldAlert, Code2, RefreshCw } from 'lucide-react';
import { Card } from '../../components/common/Card';
import { SimulatedBadge } from '../../components/layout/SimulatedBadge';

export const VirtualIotPlaceholder: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Top Banner with Strict Demarcation */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <SimulatedBadge size="md" />
              <span className="text-xs font-semibold text-amber-900">Virtual IoT Sensor Layer</span>
            </div>
            <p className="text-xs text-amber-900/80 max-w-2xl mt-1 leading-relaxed">
              This prototype utilizes a software-driven telemetry engine. All telemetry streams are synthetic and explicitly demarcated as <strong>SIMULATED IoT DATA</strong>. The API architecture is designed so physical IoT hardware can attach seamlessly via the same telemetry endpoint.
            </p>
          </div>
          <div className="shrink-0 flex items-center gap-2">
            <span className="text-xs text-emerald-800 bg-emerald-100/80 border border-emerald-300 font-mono font-medium px-3 py-1.5 rounded-lg flex items-center gap-1.5">
              <Radio className="w-3.5 h-3.5 text-emerald-600" />
              Contract: TelemetryIngestPayload
            </span>
          </div>
        </div>
      </div>

      {/* Telemetry Architecture Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <Card
          title="Virtual Sensor Node Engine"
          subtitle="Software telemetry generator"
          icon={<Cpu className="w-4 h-4" />}
        >
          <p className="text-xs text-slate-600 leading-relaxed mb-3">
            Will generate continuous telemetry streams with realistic environmental patterns (internal hive temp, humidity, colony weight trends).
          </p>
          <span className="text-[11px] font-mono text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
            Source: 'simulated'
          </span>
        </Card>

        <Card
          title="Hardware Telemetry Gateway"
          subtitle="Physical IoT device interface"
          icon={<Radio className="w-4 h-4" />}
        >
          <p className="text-xs text-slate-600 leading-relaxed mb-3">
            Identical REST/WebSocket ingestion endpoint for field microcontrollers (ESP32/Raspberry Pi) when real hardware is deployed.
          </p>
          <span className="text-[11px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
            Source: 'physical_iot'
          </span>
        </Card>

        <Card
          title="Anomaly & Alert Triggers"
          subtitle="Hive health threshold checks"
          icon={<ShieldAlert className="w-4 h-4" />}
        >
          <p className="text-xs text-slate-600 leading-relaxed mb-3">
            Threshold evaluations for swarming acoustic spikes, sudden hive weight drops (theft/robbing), or freezing temperatures.
          </p>
          <span className="text-[11px] font-medium text-slate-500 flex items-center gap-1">
            <RefreshCw className="w-3.5 h-3.5 text-amber-500" /> Engine Scheduled
          </span>
        </Card>
      </div>

      {/* Code Contract Preview */}
      <div className="bg-slate-900 text-slate-100 rounded-xl p-5 border border-slate-800 font-mono text-xs">
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800">
          <div className="flex items-center gap-2 text-slate-300">
            <Code2 className="w-4 h-4 text-amber-400" />
            <span className="font-semibold">Unified Ingestion Payload Schema (telemetryContract.ts)</span>
          </div>
          <span className="text-[10px] text-amber-400 bg-amber-950 px-2 py-0.5 rounded border border-amber-800">
            TypeScript Contract
          </span>
        </div>
        <pre className="text-slate-300 leading-relaxed overflow-x-auto text-[11px]">
{`interface TelemetryIngestPayload {
  hiveId: string;
  timestamp: string;
  source: 'simulated' | 'physical_iot'; // Strict distinction
  metrics: {
    temperatureCelsius: number;
    humidityPercentage: number;
    weightKg: number;
    frequencyHz?: number;
    batteryLevelPercentage: number;
  };
  deviceSignature?: string;
}`}
        </pre>
      </div>
    </div>
  );
};

/**
 * Honey Chain Core Domain Types
 * Designed for Honey Traceability & Smart Beekeeping Management
 */

export type UserRole = 'beekeeper' | 'inspector' | 'processor' | 'distributor' | 'consumer' | 'admin';

export type NavigationTab =
  | 'dashboard'
  | 'hives'
  | 'virtual-iot'
  | 'batches'
  | 'ledger'
  | 'qr'
  | 'auth';

export type TelemetrySource = 'simulated' | 'physical_iot';

export type SupplyChainStage = 'beekeeper' | 'processor' | 'distributor' | 'consumer';

export interface HiveTelemetry {
  id: string;
  hiveId: string;
  timestamp: string;
  temperatureCelsius: number;
  humidityPercentage: number;
  weightKg: number;
  frequencyHz: number;
  batteryLevelPercentage: number;
  telemetrySource: TelemetrySource;
  ambientTempCelsius?: number;
  foragingActivity?: 'low' | 'normal' | 'high' | 'peak';
}

export interface Hive {
  id: string;
  code: string;
  apiaryName: string;
  location: {
    lat: number;
    lng: number;
    region: string;
  };
  installationDate: string;
  status: 'active' | 'maintenance' | 'quarantine';
  queenLineage: string;
  hasVirtualSensor: boolean;
  currentTelemetry: HiveTelemetry;
}

export interface TimelineStep {
  stage: SupplyChainStage;
  title: string;
  description: string;
  timestamp: string;
  actorName: string;
  actorRole: UserRole;
  location: string;
  completed: boolean;
  verificationHash?: string;
  details?: Record<string, string | number>;
}

export interface SimulatedTelemetrySnapshot {
  avgTempCelsius: number;
  avgHumidity: number;
  preHarvestWeightKg: number;
  postHarvestWeightKg: number;
  harvestAcousticFreqHz: number;
  ambientTempCelsius: number;
  foragingCondition: string;
  sensorNodeId: string;
  isSimulated: true;
}

export interface HoneyBatch {
  id: string;
  batchId: string; // e.g. "BATCH-2026-081"
  traceabilityId: string; // e.g. "HC-TRC-9841-K8"
  batchNumber: string;
  apiaryName: string;
  apiaryLocation: string;
  hiveIds: string[];
  harvestDate: string;
  honeyType: string;
  quantityKg: number;
  estimatedJars: number;
  moisturePercentage: number;
  diastaseActivity: number; // Schade units
  colorPfund: number; // mm Pfund scale
  colorDescription: string;
  purityScore: number; // 0 - 100
  qualityGrade: 'Grade A Purity' | 'Export Quality' | 'Standard Grade';
  currentStage: SupplyChainStage;
  status: 'harvested' | 'processing' | 'distributed' | 'retail_ready';
  notes?: string;
  simulatedTelemetrySnapshot: SimulatedTelemetrySnapshot;
  timeline: TimelineStep[];
  registeredAt: string;
}

export interface LedgerBlock {
  blockIndex: number;
  timestamp: string;
  batchId: string;
  action: string;
  actorRole: UserRole;
  actorAddress: string;
  dataHash: string;
  previousHash: string;
  blockHash: string;
  verified: boolean;
}

export interface SystemStatus {
  virtualSensorLayer: 'ready' | 'active' | 'standby';
  physicalTelemetryApi: 'connected' | 'listening' | 'ready';
  ledgerStatus: 'synced' | 'indexing';
  activeRole: UserRole;
}

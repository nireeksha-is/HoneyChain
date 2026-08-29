import type { HiveTelemetry, TelemetrySource } from '../types';

/**
 * Unified Telemetry Ingestion Contract
 * Both Simulated Virtual IoT nodes and Physical IoT hardware send payloads conforming to this interface.
 */
export interface TelemetryIngestPayload {
  hiveId: string;
  timestamp: string;
  source: TelemetrySource;
  metrics: {
    temperatureCelsius: number;
    humidityPercentage: number;
    weightKg: number;
    frequencyHz?: number;
    batteryLevelPercentage: number;
  };
  deviceSignature?: string;
}

export interface TelemetryServiceContract {
  ingestTelemetry(payload: TelemetryIngestPayload): Promise<{ success: boolean; telemetryId: string }>;
  getLatestTelemetry(hiveId: string): Promise<HiveTelemetry | null>;
  getTelemetryHistory(hiveId: string, limit?: number): Promise<HiveTelemetry[]>;
}

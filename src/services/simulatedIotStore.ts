import type { Hive, SimulatedTelemetrySnapshot } from '../types';

export type SimulationPreset = 'normal' | 'nectar_flow' | 'heat_stress' | 'brood_active';

export interface ApiaryInfo {
  id: string;
  name: string;
  location: string;
  hives: string[];
}

export const APIARY_REGISTRY: ApiaryInfo[] = [
  {
    id: 'ap-1',
    name: 'Pine Valley Highland Apiary',
    location: 'Shimla Valley, Sector 4 (31.1048° N, 77.1734° E)',
    hives: ['HIVE-A101', 'HIVE-A102', 'HIVE-A103', 'HIVE-A104'],
  },
  {
    id: 'ap-2',
    name: 'Wildflower Foothills Meadow',
    location: 'Kangra Valley Basin (32.0998° N, 76.2691° E)',
    hives: ['HIVE-B201', 'HIVE-B202', 'HIVE-B203'],
  },
  {
    id: 'ap-3',
    name: 'Acacia Reserve Forest',
    location: 'Shivalik Ridge, Plot 12 (30.7333° N, 76.7794° E)',
    hives: ['HIVE-C301', 'HIVE-C302', 'HIVE-C303', 'HIVE-C304'],
  },
];

const INITIAL_HIVES: Hive[] = [
  {
    id: 'HIVE-A101',
    code: 'HIVE-A101',
    apiaryName: 'Pine Valley Highland Apiary',
    location: { lat: 31.1048, lng: 77.1734, region: 'Shimla Highland' },
    installationDate: '2024-03-15',
    status: 'active',
    queenLineage: 'Apis mellifera carnica (Carniolan Q-24)',
    hasVirtualSensor: true,
    currentTelemetry: {
      id: 'tel-101',
      hiveId: 'HIVE-A101',
      timestamp: new Date().toISOString(),
      temperatureCelsius: 34.8,
      humidityPercentage: 54.2,
      weightKg: 42.6,
      frequencyHz: 215,
      batteryLevelPercentage: 94,
      telemetrySource: 'simulated',
      ambientTempCelsius: 24.1,
      foragingActivity: 'high',
    },
  },
  {
    id: 'HIVE-A102',
    code: 'HIVE-A102',
    apiaryName: 'Pine Valley Highland Apiary',
    location: { lat: 31.1048, lng: 77.1734, region: 'Shimla Highland' },
    installationDate: '2024-03-15',
    status: 'active',
    queenLineage: 'Apis mellifera ligustica (Italian Q-23)',
    hasVirtualSensor: true,
    currentTelemetry: {
      id: 'tel-102',
      hiveId: 'HIVE-A102',
      timestamp: new Date().toISOString(),
      temperatureCelsius: 35.1,
      humidityPercentage: 52.8,
      weightKg: 46.2,
      frequencyHz: 220,
      batteryLevelPercentage: 88,
      telemetrySource: 'simulated',
      ambientTempCelsius: 24.1,
      foragingActivity: 'peak',
    },
  },
  {
    id: 'HIVE-B201',
    code: 'HIVE-B201',
    apiaryName: 'Wildflower Foothills Meadow',
    location: { lat: 32.0998, lng: 76.2691, region: 'Kangra Basin' },
    installationDate: '2024-04-10',
    status: 'active',
    queenLineage: 'Apis mellifera mellifera (Dark Bee Q-24)',
    hasVirtualSensor: true,
    currentTelemetry: {
      id: 'tel-201',
      hiveId: 'HIVE-B201',
      timestamp: new Date().toISOString(),
      temperatureCelsius: 34.5,
      humidityPercentage: 58.0,
      weightKg: 38.4,
      frequencyHz: 205,
      batteryLevelPercentage: 91,
      telemetrySource: 'simulated',
      ambientTempCelsius: 26.3,
      foragingActivity: 'normal',
    },
  },
  {
    id: 'HIVE-C301',
    code: 'HIVE-C301',
    apiaryName: 'Acacia Reserve Forest',
    location: { lat: 30.7333, lng: 76.7794, region: 'Shivalik Ridge' },
    installationDate: '2024-05-02',
    status: 'active',
    queenLineage: 'Apis cerana indica (Indian Native Q-24)',
    hasVirtualSensor: true,
    currentTelemetry: {
      id: 'tel-301',
      hiveId: 'HIVE-C301',
      timestamp: new Date().toISOString(),
      temperatureCelsius: 35.0,
      humidityPercentage: 55.4,
      weightKg: 51.0,
      frequencyHz: 230,
      batteryLevelPercentage: 96,
      telemetrySource: 'simulated',
      ambientTempCelsius: 27.5,
      foragingActivity: 'peak',
    },
  },
];

class SimulatedIotStore {
  private hives: Hive[] = INITIAL_HIVES;
  private currentPreset: SimulationPreset = 'normal';
  private listeners: Array<() => void> = [];

  public getHives(): Hive[] {
    return [...this.hives];
  }

  public getHiveById(id: string): Hive | undefined {
    return this.hives.find((h) => h.id === id || h.code === id);
  }

  public getCurrentPreset(): SimulationPreset {
    return this.currentPreset;
  }

  public setPreset(preset: SimulationPreset) {
    this.currentPreset = preset;
    this.updateTelemetryForPreset(preset);
    this.notify();
  }

  public updateTelemetryForPreset(preset: SimulationPreset) {
    const now = new Date().toISOString();
    this.hives = this.hives.map((hive) => {
      let temp = 34.8;
      let hum = 54.0;
      let freq = 215;
      let activity: 'low' | 'normal' | 'high' | 'peak' = 'normal';
      let weightOffset = 0;

      switch (preset) {
        case 'nectar_flow':
          temp = 35.2;
          hum = 51.5;
          freq = 240;
          activity = 'peak';
          weightOffset = 4.5;
          break;
        case 'heat_stress':
          temp = 37.8;
          hum = 65.2;
          freq = 295;
          activity = 'high';
          weightOffset = -1.2;
          break;
        case 'brood_active':
          temp = 35.5;
          hum = 55.0;
          freq = 230;
          activity = 'high';
          weightOffset = 1.8;
          break;
        case 'normal':
        default:
          temp = 34.6 + (Math.random() * 0.6 - 0.3);
          hum = 53.5 + (Math.random() * 2 - 1);
          freq = 210 + Math.floor(Math.random() * 15);
          activity = 'normal';
          break;
      }

      return {
        ...hive,
        currentTelemetry: {
          ...hive.currentTelemetry,
          timestamp: now,
          temperatureCelsius: Number(temp.toFixed(1)),
          humidityPercentage: Number(hum.toFixed(1)),
          frequencyHz: freq,
          weightKg: Number((hive.currentTelemetry.weightKg + weightOffset).toFixed(1)),
          foragingActivity: activity,
        },
      };
    });
  }

  /**
   * Generates a snapshot of simulated IoT telemetry captured during honey extraction
   */
  public generateTelemetrySnapshot(hiveIds: string[], harvestWeightKg: number): SimulatedTelemetrySnapshot {
    const selected = this.hives.filter((h) => hiveIds.includes(h.id) || hiveIds.includes(h.code));
    const avgTemp = selected.length
      ? selected.reduce((acc, h) => acc + h.currentTelemetry.temperatureCelsius, 0) / selected.length
      : 34.8;
    const avgHum = selected.length
      ? selected.reduce((acc, h) => acc + h.currentTelemetry.humidityPercentage, 0) / selected.length
      : 53.5;
    const avgPreWeight = selected.length
      ? selected.reduce((acc, h) => acc + h.currentTelemetry.weightKg, 0) / selected.length
      : 45.0;
    const avgFreq = selected.length
      ? selected.reduce((acc, h) => acc + h.currentTelemetry.frequencyHz, 0) / selected.length
      : 220;

    return {
      avgTempCelsius: Number(avgTemp.toFixed(1)),
      avgHumidity: Number(avgHum.toFixed(1)),
      preHarvestWeightKg: Number(avgPreWeight.toFixed(1)),
      postHarvestWeightKg: Number((avgPreWeight - harvestWeightKg / Math.max(1, selected.length)).toFixed(1)),
      harvestAcousticFreqHz: avgFreq,
      ambientTempCelsius: 24.5,
      foragingCondition: 'Optimal Nectar Forage & Stable Brood Temp',
      sensorNodeId: `SIM-NODE-${hiveIds.join('-') || 'A101'}`,
      isSimulated: true,
    };
  }

  public subscribe(listener: () => void): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  private notify() {
    this.listeners.forEach((listener) => listener());
  }
}

export const simulatedIotStore = new SimulatedIotStore();

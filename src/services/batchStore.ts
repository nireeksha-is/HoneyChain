import type { HoneyBatch, SupplyChainStage, SimulatedTelemetrySnapshot } from '../types';

export interface RegisterBatchInput {
  batchId: string;
  apiaryName: string;
  apiaryLocation: string;
  hiveIds: string[];
  harvestDate: string;
  honeyType: string;
  quantityKg: number;
  moisturePercentage: number;
  diastaseActivity: number;
  colorPfund: number;
  colorDescription: string;
  purityScore: number;
  notes?: string;
  simulatedTelemetrySnapshot: SimulatedTelemetrySnapshot;
}

const INITIAL_BATCHES: HoneyBatch[] = [
  {
    id: 'batch-1',
    batchId: 'BATCH-2026-081',
    traceabilityId: 'HC-TRC-2026-9812',
    batchNumber: 'HC/2026/WF/081',
    apiaryName: 'Pine Valley Highland Apiary',
    apiaryLocation: 'Shimla Valley, Sector 4 (31.1048° N, 77.1734° E)',
    hiveIds: ['HIVE-A101', 'HIVE-A102'],
    harvestDate: '2026-08-28',
    honeyType: 'Wildflower & Clover Blossom',
    quantityKg: 65,
    estimatedJars: 130,
    moisturePercentage: 17.2,
    diastaseActivity: 14.5,
    colorPfund: 34,
    colorDescription: 'Light Amber / Golden Purity',
    purityScore: 98,
    qualityGrade: 'Grade A Purity',
    currentStage: 'beekeeper',
    status: 'harvested',
    notes: 'Late summer harvest with high clover pollen density. Excellent aroma profile.',
    registeredAt: '2026-08-28T14:30:00Z',
    simulatedTelemetrySnapshot: {
      avgTempCelsius: 34.9,
      avgHumidity: 53.5,
      preHarvestWeightKg: 44.4,
      postHarvestWeightKg: 11.9,
      harvestAcousticFreqHz: 218,
      ambientTempCelsius: 24.1,
      foragingCondition: 'Optimal Nectar Forage & Stable Brood Temp',
      sensorNodeId: 'SIM-NODE-A101-A102',
      isSimulated: true,
    },
    timeline: [
      {
        stage: 'beekeeper',
        title: 'Apiary Harvest & Hive Telemetry Logged',
        description: 'Honey extracted from Pine Valley Apiary hives A101 & A102. Virtual IoT temperature & humidity snapshot permanently linked.',
        timestamp: '2026-08-28T14:30:00Z',
        actorName: 'Master Beekeeper Rajesh Sharma',
        actorRole: 'beekeeper',
        location: 'Pine Valley Apiary, Shimla Valley',
        completed: true,
        verificationHash: 'TRC-BEEK-SHA256-4b89f012e',
        details: {
          'Harvest Quantity': '65 kg (130 Jars equiv.)',
          'Moisture at Extraction': '17.2%',
          'Hives Extracted': 'HIVE-A101, HIVE-A102',
          'Virtual Sensor Node': 'SIM-NODE-A101-A102 (SIMULATED IoT DATA)',
        },
      },
      {
        stage: 'processor',
        title: 'Filtration, Moisture & Laboratory Purity Analysis',
        description: 'Micro-filtration (< 200 microns) without overheating, refractometer moisture check, and HMF lab certification.',
        timestamp: '',
        actorName: 'Himalayan Organic Honey Processing Facility',
        actorRole: 'processor',
        location: 'Solan Food Processing Park',
        completed: false,
      },
      {
        stage: 'distributor',
        title: 'Sealed Bottling, Tamper Packaging & Logistics',
        description: 'Packaging into UV-protective glass jars with sealed traceability lot IDs and temperature-controlled dispatch.',
        timestamp: '',
        actorName: 'GreenRoute Agro-Logistics',
        actorRole: 'distributor',
        location: 'Chandigarh Central Hub',
        completed: false,
      },
      {
        stage: 'consumer',
        title: 'Retail Distribution & Consumer QR Verification',
        description: 'Placed on retail shelves with public QR code allowing instant scan to view farm-to-jar provenance journey.',
        timestamp: '',
        actorName: 'Verified Retail Store / End Consumer',
        actorRole: 'consumer',
        location: 'Verified Consumer Scan',
        completed: false,
      },
    ],
  },
  {
    id: 'batch-2',
    batchId: 'BATCH-2026-074',
    traceabilityId: 'HC-TRC-2026-7439',
    batchNumber: 'HC/2026/AC/074',
    apiaryName: 'Acacia Reserve Forest',
    apiaryLocation: 'Shivalik Ridge, Plot 12 (30.7333° N, 76.7794° E)',
    hiveIds: ['HIVE-C301'],
    harvestDate: '2026-08-20',
    honeyType: 'Pure Monofloral White Acacia',
    quantityKg: 90,
    estimatedJars: 180,
    moisturePercentage: 16.5,
    diastaseActivity: 16.8,
    colorPfund: 18,
    colorDescription: 'Extra Light Amber / Water White',
    purityScore: 99,
    qualityGrade: 'Export Quality',
    currentStage: 'processor',
    status: 'processing',
    notes: 'Exceptional slow-crystallizing raw Acacia honey with premium clarity.',
    registeredAt: '2026-08-20T10:15:00Z',
    simulatedTelemetrySnapshot: {
      avgTempCelsius: 35.0,
      avgHumidity: 52.0,
      preHarvestWeightKg: 51.0,
      postHarvestWeightKg: 15.0,
      harvestAcousticFreqHz: 230,
      ambientTempCelsius: 27.5,
      foragingCondition: 'Heavy Acacia Flow & Low Humidity',
      sensorNodeId: 'SIM-NODE-C301',
      isSimulated: true,
    },
    timeline: [
      {
        stage: 'beekeeper',
        title: 'Apiary Harvest & Hive Telemetry Logged',
        description: 'Single-source Acacia harvest from Shivalik Ridge Reserve Hive C301. Virtual sensor readings sealed.',
        timestamp: '2026-08-20T10:15:00Z',
        actorName: 'Forester Beekeeper Ananya Sen',
        actorRole: 'beekeeper',
        location: 'Acacia Reserve, Shivalik Ridge',
        completed: true,
        verificationHash: 'TRC-BEEK-SHA256-9a28c11e4',
        details: {
          'Harvest Quantity': '90 kg',
          'Moisture at Extraction': '16.5%',
          'Hives Extracted': 'HIVE-C301',
        },
      },
      {
        stage: 'processor',
        title: 'Filtration, Moisture & Laboratory Purity Analysis',
        description: 'Micro-filtration completed at 38°C raw standard. Moisture confirmed at 16.5%, Diastase 16.8 Schade. Export certificate issued.',
        timestamp: '2026-08-24T16:00:00Z',
        actorName: 'Apex Food Quality Lab & Processing Center',
        actorRole: 'processor',
        location: 'Mohali Bio-Agro Facility',
        completed: true,
        verificationHash: 'TRC-PROC-SHA256-f510a77b8',
        details: {
          'Lab Purity Grade': 'Export Grade (99/100)',
          'Refractometer Moisture': '16.5%',
          'HMF Level': '< 10 mg/kg (Raw Standard)',
        },
      },
      {
        stage: 'distributor',
        title: 'Sealed Bottling, Tamper Packaging & Logistics',
        description: 'Bottling into numbered 500g amber jars. Dispatched in temperature monitored fleet.',
        timestamp: '',
        actorName: 'EcoLogix Cold-Chain Transport',
        actorRole: 'distributor',
        location: 'National Cold Chain Grid',
        completed: false,
      },
      {
        stage: 'consumer',
        title: 'Retail Distribution & Consumer QR Verification',
        description: 'Bottle QR active for retail shoppers to inspect verified origin.',
        timestamp: '',
        actorName: 'Retail & Consumer Portal',
        actorRole: 'consumer',
        location: 'Retail Outlets',
        completed: false,
      },
    ],
  },
  {
    id: 'batch-3',
    batchId: 'BATCH-2026-068',
    traceabilityId: 'HC-TRC-2026-6819',
    batchNumber: 'HC/2026/RD/068',
    apiaryName: 'Wildflower Foothills Meadow',
    apiaryLocation: 'Kangra Valley Basin (32.0998° N, 76.2691° E)',
    hiveIds: ['HIVE-B201'],
    harvestDate: '2026-08-10',
    honeyType: 'Raw Multi-flora Forest Honey',
    quantityKg: 120,
    estimatedJars: 240,
    moisturePercentage: 17.8,
    diastaseActivity: 15.2,
    colorPfund: 48,
    colorDescription: 'Amber Gold / Rich Forest',
    purityScore: 97,
    qualityGrade: 'Grade A Purity',
    currentStage: 'consumer',
    status: 'retail_ready',
    notes: 'Rich multi-floral honey with high mineral content and deep golden amber hue.',
    registeredAt: '2026-08-10T09:00:00Z',
    simulatedTelemetrySnapshot: {
      avgTempCelsius: 34.5,
      avgHumidity: 58.0,
      preHarvestWeightKg: 38.4,
      postHarvestWeightKg: 14.2,
      harvestAcousticFreqHz: 205,
      ambientTempCelsius: 26.3,
      foragingCondition: 'Active Forest Bloom & High Pollen Traffic',
      sensorNodeId: 'SIM-NODE-B201',
      isSimulated: true,
    },
    timeline: [
      {
        stage: 'beekeeper',
        title: 'Apiary Harvest & Hive Telemetry Logged',
        description: 'Harvested from Kangra Valley wildflower meadows. Virtual sensor telemetry logged.',
        timestamp: '2026-08-10T09:00:00Z',
        actorName: 'Kangra Valley Beekeepers Co-op',
        actorRole: 'beekeeper',
        location: 'Kangra Basin Meadow',
        completed: true,
        verificationHash: 'TRC-BEEK-SHA256-78ab31c92',
      },
      {
        stage: 'processor',
        title: 'Filtration, Moisture & Laboratory Purity Analysis',
        description: 'Tested and certified for 0% added invert syrup or C4 sugars.',
        timestamp: '2026-08-14T11:30:00Z',
        actorName: 'Highland Pure Processors',
        actorRole: 'processor',
        location: 'Dharamshala Hub',
        completed: true,
        verificationHash: 'TRC-PROC-SHA256-88c991e2b',
      },
      {
        stage: 'distributor',
        title: 'Sealed Bottling, Tamper Packaging & Logistics',
        description: 'Sealed with tamper-evident induction wads and unique QR traceability codes.',
        timestamp: '2026-08-18T15:45:00Z',
        actorName: 'North Agro Logistics Hub',
        actorRole: 'distributor',
        location: 'Delhi Metro Distribution Center',
        completed: true,
        verificationHash: 'TRC-DIST-SHA256-33d102e77',
      },
      {
        stage: 'consumer',
        title: 'Retail Distribution & Consumer QR Verification',
        description: 'Available at certified organic grocers. QR code actively verifies complete harvest-to-shelf provenance.',
        timestamp: '2026-08-22T08:00:00Z',
        actorName: 'Nature Fresh Organic Market & Shoppers',
        actorRole: 'consumer',
        location: 'Connaught Place Store #4, New Delhi',
        completed: true,
        verificationHash: 'TRC-CONS-SHA256-11f874c30',
        details: {
          'Retail Batch Status': 'Verified Genuine Organic',
          'Verification Code': 'HC-TRC-2026-6819',
          'Provenance Authenticity': '100% Unadulterated Raw Honey',
        },
      },
    ],
  },
];

class BatchStore {
  private batches: HoneyBatch[] = INITIAL_BATCHES;
  private listeners: Array<() => void> = [];

  public getBatches(): HoneyBatch[] {
    return [...this.batches];
  }

  public getBatchById(id: string): HoneyBatch | undefined {
    return this.batches.find((b) => b.id === id || b.batchId === id || b.traceabilityId === id);
  }

  public getBatchByTraceabilityId(traceId: string): HoneyBatch | undefined {
    const cleanId = traceId.trim().toUpperCase();
    return this.batches.find(
      (b) =>
        b.traceabilityId.toUpperCase() === cleanId ||
        b.batchId.toUpperCase() === cleanId ||
        b.batchNumber.toUpperCase() === cleanId
    );
  }

  public registerBatch(input: RegisterBatchInput): HoneyBatch {
    const randId = Math.floor(1000 + Math.random() * 9000);
    const traceId = `HC-TRC-2026-${randId}`;
    const newId = `batch-${Date.now()}`;
    const nowIso = new Date().toISOString();

    const grade: 'Grade A Purity' | 'Export Quality' | 'Standard Grade' =
      input.purityScore >= 98 && input.moisturePercentage <= 17.0
        ? 'Export Quality'
        : input.purityScore >= 92 && input.moisturePercentage <= 18.5
        ? 'Grade A Purity'
        : 'Standard Grade';

    const newBatch: HoneyBatch = {
      id: newId,
      batchId: input.batchId,
      traceabilityId: traceId,
      batchNumber: `HC/2026/${input.honeyType.substring(0, 2).toUpperCase()}/${input.batchId.replace(/\D/g, '').slice(-3) || randId}`,
      apiaryName: input.apiaryName,
      apiaryLocation: input.apiaryLocation,
      hiveIds: input.hiveIds,
      harvestDate: input.harvestDate,
      honeyType: input.honeyType,
      quantityKg: input.quantityKg,
      estimatedJars: input.quantityKg * 2, // 500g jars
      moisturePercentage: input.moisturePercentage,
      diastaseActivity: input.diastaseActivity,
      colorPfund: input.colorPfund,
      colorDescription: input.colorDescription,
      purityScore: input.purityScore,
      qualityGrade: grade,
      currentStage: 'beekeeper',
      status: 'harvested',
      notes: input.notes,
      registeredAt: nowIso,
      simulatedTelemetrySnapshot: input.simulatedTelemetrySnapshot,
      timeline: [
        {
          stage: 'beekeeper',
          title: 'Apiary Harvest & Hive Telemetry Logged',
          description: `Extracted ${input.quantityKg} kg of ${input.honeyType} from ${input.apiaryName} (Hives: ${input.hiveIds.join(', ')}). Simulated IoT telemetry snapshot permanently attached.`,
          timestamp: nowIso,
          actorName: 'Authorized Beekeeper',
          actorRole: 'beekeeper',
          location: input.apiaryLocation,
          completed: true,
          verificationHash: `TRC-BEEK-SHA256-${Math.random().toString(36).substring(2, 11)}`,
          details: {
            'Harvest Quantity': `${input.quantityKg} kg (~${input.quantityKg * 2} jars)`,
            'Moisture at Extraction': `${input.moisturePercentage}%`,
            'Purity Score': `${input.purityScore}/100`,
            'Attached Telemetry': `${input.simulatedTelemetrySnapshot.sensorNodeId} (SIMULATED IoT DATA)`,
          },
        },
        {
          stage: 'processor',
          title: 'Filtration, Moisture & Laboratory Purity Analysis',
          description: 'Micro-filtration (< 200 microns), laboratory refractometer test, and quality grading certification.',
          timestamp: '',
          actorName: 'Certified Processing Facility',
          actorRole: 'processor',
          location: 'Regional Agro Processing Unit',
          completed: false,
        },
        {
          stage: 'distributor',
          title: 'Sealed Bottling, Tamper Packaging & Logistics',
          description: 'Bottling into UV-shielded glass jars with unique QR traceability labels and tamper seals.',
          timestamp: '',
          actorName: 'Agro Logistics Network',
          actorRole: 'distributor',
          location: 'Central Distribution Hub',
          completed: false,
        },
        {
          stage: 'consumer',
          title: 'Retail Distribution & Consumer QR Verification',
          description: 'Active bottle QR code providing consumers with instant farm-to-jar provenance verification.',
          timestamp: '',
          actorName: 'Consumer Retail Point',
          actorRole: 'consumer',
          location: 'Retail Outlets & Verification Portal',
          completed: false,
        },
      ],
    };

    this.batches = [newBatch, ...this.batches];
    this.notify();
    return newBatch;
  }

  public advanceStage(
    batchId: string,
    targetStage: SupplyChainStage,
    actorName: string,
    location: string,
    note?: string
  ): HoneyBatch | undefined {
    const batchIndex = this.batches.findIndex((b) => b.id === batchId || b.batchId === batchId);
    if (batchIndex === -1) return undefined;

    const batch = this.batches[batchIndex];
    const nowIso = new Date().toISOString();

    const stageOrder: SupplyChainStage[] = ['beekeeper', 'processor', 'distributor', 'consumer'];
    const targetIdx = stageOrder.indexOf(targetStage);

    const updatedTimeline = batch.timeline.map((step) => {
      const stepIdx = stageOrder.indexOf(step.stage);
      if (stepIdx <= targetIdx) {
        return {
          ...step,
          completed: true,
          timestamp: step.timestamp || nowIso,
          actorName: step.actorName || actorName,
          location: step.location || location,
          verificationHash: step.verificationHash || `TRC-${step.stage.toUpperCase()}-SHA256-${Math.random().toString(36).substring(2, 11)}`,
          details: {
            ...step.details,
            ...(note ? { 'Audit Note': note } : {}),
            'Updated Stage Timestamp': nowIso,
          },
        };
      }
      return step;
    });

    const statusMap: Record<SupplyChainStage, HoneyBatch['status']> = {
      beekeeper: 'harvested',
      processor: 'processing',
      distributor: 'distributed',
      consumer: 'retail_ready',
    };

    const updatedBatch: HoneyBatch = {
      ...batch,
      currentStage: targetStage,
      status: statusMap[targetStage],
      timeline: updatedTimeline,
    };

    this.batches[batchIndex] = updatedBatch;
    this.notify();
    return updatedBatch;
  }

  public deleteBatch(id: string) {
    this.batches = this.batches.filter((b) => b.id !== id && b.batchId !== id);
    this.notify();
  }

  public subscribe(listener: () => void): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  private notify() {
    this.listeners.forEach((l) => l());
  }
}

export const batchStore = new BatchStore();

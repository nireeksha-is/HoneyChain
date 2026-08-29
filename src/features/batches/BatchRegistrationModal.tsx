import React, { useState } from 'react';
import {
  X,
  Hexagon,
  Plus,
  Award,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import type { HoneyBatch } from '../../types';
import { batchStore } from '../../services/batchStore';
import type { RegisterBatchInput } from '../../services/batchStore';
import { simulatedIotStore, APIARY_REGISTRY } from '../../services/simulatedIotStore';
import { SimulatedBadge } from '../../components/layout/SimulatedBadge';
import { QRCodeView } from '../../components/common/QRCodeView';

interface BatchRegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: (newBatch: HoneyBatch) => void;
}

const HONEY_TYPES = [
  'Wildflower & Clover Blossom',
  'Pure Monofloral White Acacia',
  'Raw Multi-flora Forest Honey',
  'Himalayan Mustard Blossom',
  'Organic Eucalyptus Bloom',
  'Wild Sidr & Forest Nectar',
];

export const BatchRegistrationModal: React.FC<BatchRegistrationModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [createdBatch, setCreatedBatch] = useState<HoneyBatch | null>(null);

  // Form State
  const defaultBatchNum = `BATCH-2026-${Math.floor(100 + Math.random() * 900)}`;
  const [batchId, setBatchId] = useState(defaultBatchNum);
  const [selectedApiaryId, setSelectedApiaryId] = useState(APIARY_REGISTRY[0].id);
  const [selectedHives, setSelectedHives] = useState<string[]>([
    APIARY_REGISTRY[0].hives[0],
    APIARY_REGISTRY[0].hives[1],
  ]);
  const [harvestDate, setHarvestDate] = useState(new Date().toISOString().split('T')[0]);
  const [honeyType, setHoneyType] = useState(HONEY_TYPES[0]);
  const [quantityKg, setQuantityKg] = useState<number>(50);
  const [moisturePercentage, setMoisturePercentage] = useState<number>(17.4);
  const [diastaseActivity, setDiastaseActivity] = useState<number>(15.0);
  const [colorPfund, setColorPfund] = useState<number>(34);
  const [purityScore, setPurityScore] = useState<number>(98);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!isOpen) return null;

  const currentApiary = APIARY_REGISTRY.find((a) => a.id === selectedApiaryId) || APIARY_REGISTRY[0];

  const handleApiaryChange = (apiaryId: string) => {
    setSelectedApiaryId(apiaryId);
    const ap = APIARY_REGISTRY.find((a) => a.id === apiaryId);
    if (ap && ap.hives.length > 0) {
      setSelectedHives([ap.hives[0]]);
    }
  };

  const toggleHiveSelection = (hiveCode: string) => {
    if (selectedHives.includes(hiveCode)) {
      if (selectedHives.length > 1) {
        setSelectedHives(selectedHives.filter((h) => h !== hiveCode));
      }
    } else {
      setSelectedHives([...selectedHives, hiveCode]);
    }
  };

  const autofillSampleData = () => {
    const randomBatchCode = `BATCH-2026-${Math.floor(100 + Math.random() * 900)}`;
    setBatchId(randomBatchCode);
    setHarvestDate(new Date().toISOString().split('T')[0]);
    setHoneyType(HONEY_TYPES[Math.floor(Math.random() * HONEY_TYPES.length)]);
    setQuantityKg(75);
    setMoisturePercentage(16.8);
    setDiastaseActivity(16.2);
    setColorPfund(28);
    setPurityScore(99);
    setNotes('Prime extraction from high-altitude blooming season. Superb clarity and clean raw aroma.');
    setErrors({});
  };

  const validate = (): boolean => {
    const errs: Record<string, string> = {};
    if (!batchId.trim()) errs.batchId = 'Batch ID is required';
    if (!harvestDate) errs.harvestDate = 'Harvest date is required';
    if (quantityKg <= 0) errs.quantityKg = 'Quantity must be greater than 0 kg';
    if (moisturePercentage < 10 || moisturePercentage > 25) {
      errs.moisturePercentage = 'Moisture should be between 12% and 22%';
    }
    if (selectedHives.length === 0) errs.hives = 'Select at least one hive';

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Generate real-time simulated telemetry snapshot for selected hives
    const telemetrySnapshot = simulatedIotStore.generateTelemetrySnapshot(
      selectedHives,
      quantityKg
    );

    let colorDesc = 'Light Amber / Golden';
    if (colorPfund <= 17) colorDesc = 'Water White / Extra Clear';
    else if (colorPfund <= 34) colorDesc = 'Extra Light Amber';
    else if (colorPfund <= 50) colorDesc = 'Light Amber';
    else colorDesc = 'Amber / Dark Forest';

    const input: RegisterBatchInput = {
      batchId: batchId.trim(),
      apiaryName: currentApiary.name,
      apiaryLocation: currentApiary.location,
      hiveIds: selectedHives,
      harvestDate,
      honeyType,
      quantityKg: Number(quantityKg),
      moisturePercentage: Number(moisturePercentage),
      diastaseActivity: Number(diastaseActivity),
      colorPfund: Number(colorPfund),
      colorDescription: colorDesc,
      purityScore: Number(purityScore),
      notes: notes.trim(),
      simulatedTelemetrySnapshot: telemetrySnapshot,
    };

    const newBatch = batchStore.registerBatch(input);
    setCreatedBatch(newBatch);
    setStep('success');
    if (onSuccess) onSuccess(newBatch);
  };

  const handleResetAndClose = () => {
    setStep('form');
    setCreatedBatch(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-3xl w-full max-h-[92vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Modal Top Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-bold shadow-xs">
              <Hexagon className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base">
                {step === 'form' ? 'Register New Honey Harvest Batch' : 'Batch Registered & QR Generated'}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {step === 'form'
                  ? 'Beekeeper harvest entry with attached simulated IoT telemetry'
                  : 'Unique cryptographic traceability identifier created'}
              </p>
            </div>
          </div>

          <button
            onClick={handleResetAndClose}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 overflow-y-auto flex-1">
          {step === 'form' ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Quick Autofill Helper Banner */}
              <div className="bg-amber-50/80 border border-amber-200 rounded-xl p-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs text-amber-900">
                  <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>
                    Fill out harvest & quality parameters below, or load realistic sample data.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={autofillSampleData}
                  className="px-2.5 py-1 text-xs font-semibold rounded bg-amber-200/80 hover:bg-amber-300 text-amber-900 transition-colors shrink-0"
                >
                  Autofill Sample Data
                </button>
              </div>

              {/* 1. Basic Identification */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 pb-1 border-b border-slate-100 flex items-center gap-1.5">
                  <Hexagon className="w-4 h-4 text-amber-600" />
                  1. Harvest Identification & Location
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Batch ID / Lot Identifier <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={batchId}
                      onChange={(e) => setBatchId(e.target.value)}
                      placeholder="e.g. BATCH-2026-081"
                      className="w-full bg-white border border-slate-300 text-slate-900 text-xs px-3 py-2 rounded-lg font-mono focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                    />
                    {errors.batchId && <p className="text-[11px] text-rose-600 mt-1">{errors.batchId}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Harvest Date <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="date"
                      value={harvestDate}
                      onChange={(e) => setHarvestDate(e.target.value)}
                      className="w-full bg-white border border-slate-300 text-slate-900 text-xs px-3 py-2 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                    />
                    {errors.harvestDate && <p className="text-[11px] text-rose-600 mt-1">{errors.harvestDate}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Apiary Location <span className="text-rose-500">*</span>
                    </label>
                    <select
                      value={selectedApiaryId}
                      onChange={(e) => handleApiaryChange(e.target.value)}
                      className="w-full bg-white border border-slate-300 text-slate-900 text-xs px-3 py-2 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                    >
                      {APIARY_REGISTRY.map((a) => (
                        <option key={a.id} value={a.id}>
                          {a.name}
                        </option>
                      ))}
                    </select>
                    <span className="text-[11px] text-slate-500 mt-1 block truncate">
                      {currentApiary.location}
                    </span>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Honey Type / Botanical Origin <span className="text-rose-500">*</span>
                    </label>
                    <select
                      value={honeyType}
                      onChange={(e) => setHoneyType(e.target.value)}
                      className="w-full bg-white border border-slate-300 text-slate-900 text-xs px-3 py-2 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                    >
                      {HONEY_TYPES.map((ht) => (
                        <option key={ht} value={ht}>
                          {ht}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Hive Selector */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Select Extracted Hives ({selectedHives.length} selected)
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {currentApiary.hives.map((hiveCode) => {
                      const isSelected = selectedHives.includes(hiveCode);
                      return (
                        <button
                          type="button"
                          key={hiveCode}
                          onClick={() => toggleHiveSelection(hiveCode)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold border transition-all ${
                            isSelected
                              ? 'bg-amber-500 text-slate-950 border-amber-500 shadow-xs'
                              : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {hiveCode} {isSelected && '✓'}
                        </button>
                      );
                    })}
                  </div>
                  {errors.hives && <p className="text-[11px] text-rose-600 mt-1">{errors.hives}</p>}
                </div>
              </div>

              {/* 2. Yield & Quality Parameters */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 pb-1 border-b border-slate-100 flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-emerald-600" />
                  2. Yield & Initial Lab Quality Parameters
                </h4>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                      Quantity (kg) <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="number"
                      min="1"
                      step="0.5"
                      value={quantityKg}
                      onChange={(e) => setQuantityKg(Number(e.target.value))}
                      className="w-full bg-white border border-slate-300 text-slate-900 text-xs px-2.5 py-1.5 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none"
                    />
                    <span className="text-[10px] text-slate-400 mt-0.5 block">
                      ~{quantityKg * 2} jars @ 500g
                    </span>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                      Moisture % <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="number"
                      min="10"
                      max="25"
                      step="0.1"
                      value={moisturePercentage}
                      onChange={(e) => setMoisturePercentage(Number(e.target.value))}
                      className="w-full bg-white border border-slate-300 text-slate-900 text-xs px-2.5 py-1.5 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none"
                    />
                    <span className="text-[10px] text-emerald-700 mt-0.5 block">
                      Standard &lt; 18.5%
                    </span>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                      Diastase (DN)
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="40"
                      step="0.1"
                      value={diastaseActivity}
                      onChange={(e) => setDiastaseActivity(Number(e.target.value))}
                      className="w-full bg-white border border-slate-300 text-slate-900 text-xs px-2.5 py-1.5 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none"
                    />
                    <span className="text-[10px] text-slate-400 mt-0.5 block">
                      Schade units
                    </span>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                      Color Pfund (mm)
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="140"
                      value={colorPfund}
                      onChange={(e) => setColorPfund(Number(e.target.value))}
                      className="w-full bg-white border border-slate-300 text-slate-900 text-xs px-2.5 py-1.5 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none"
                    />
                    <span className="text-[10px] text-slate-400 mt-0.5 block truncate">
                      Pfund scale
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Beekeeper Harvest Notes (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Clean extraction during sunny midday forage. High pollen purity."
                    className="w-full bg-white border border-slate-300 text-slate-900 text-xs p-2.5 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none resize-none"
                  />
                </div>
              </div>

              {/* 3. Simulated IoT Telemetry Binding Banner */}
              <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <SimulatedBadge size="sm" />
                    <span className="text-xs font-bold text-amber-950">
                      Virtual Sensor Snapshot Auto-Attachment
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-amber-800 bg-amber-200/60 px-2 py-0.5 rounded">
                    Contract Primed
                  </span>
                </div>
                <p className="text-[11px] text-amber-900/80 leading-relaxed">
                  Upon submission, the current environmental telemetry (temperature, humidity, pre/post hive weight, acoustic frequency) from the virtual sensor node will be cryptographically bound to this batch.
                </p>
              </div>

              {/* Form Buttons */}
              <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-5 py-2.5 text-xs font-bold rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 transition-all shadow-sm shadow-amber-500/20 flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>Register Batch & Generate QR Traceability ID</span>
                </button>
              </div>
            </form>
          ) : createdBatch ? (
            <div className="space-y-6 text-center py-2">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-900">
                  Batch Registered Successfully!
                </h3>
                <p className="text-xs text-slate-500 max-w-md mx-auto mt-1">
                  Unique Traceability ID and QR code have been minted with attached simulated IoT harvest telemetry.
                </p>
              </div>

              <div className="max-w-xs mx-auto">
                <QRCodeView
                  traceabilityId={createdBatch.traceabilityId}
                  batchNumber={createdBatch.batchNumber}
                  honeyType={createdBatch.honeyType}
                  apiaryName={createdBatch.apiaryName}
                  size={200}
                />
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs text-left grid grid-cols-2 gap-2 max-w-lg mx-auto">
                <div>
                  <span className="text-slate-500">Batch ID:</span>{' '}
                  <span className="font-bold text-slate-900">{createdBatch.batchId}</span>
                </div>
                <div>
                  <span className="text-slate-500">Traceability Code:</span>{' '}
                  <span className="font-bold font-mono text-amber-700">{createdBatch.traceabilityId}</span>
                </div>
                <div>
                  <span className="text-slate-500">Honey Type:</span>{' '}
                  <span className="font-semibold text-slate-800">{createdBatch.honeyType}</span>
                </div>
                <div>
                  <span className="text-slate-500">Quantity Harvested:</span>{' '}
                  <span className="font-semibold text-slate-800">{createdBatch.quantityKg} kg</span>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 flex items-center justify-center gap-3">
                <button
                  onClick={handleResetAndClose}
                  className="px-5 py-2.5 text-xs font-bold rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 transition-all shadow-sm"
                >
                  Done & View in Dashboard
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};

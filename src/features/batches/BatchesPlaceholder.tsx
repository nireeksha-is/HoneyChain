import React, { useState, useEffect } from 'react';
import {
  PackageCheck,
  Plus,
  Search,
  Filter,
  ArrowRight,
  MapPin,
  Calendar,
} from 'lucide-react';
import type { HoneyBatch, SupplyChainStage } from '../../types';
import { batchStore } from '../../services/batchStore';
import { BatchRegistrationModal } from './BatchRegistrationModal';
import { BatchDetailsModal } from './BatchDetailsModal';

export const BatchesPlaceholder: React.FC = () => {
  const [batches, setBatches] = useState<HoneyBatch[]>(batchStore.getBatches());
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [selectedBatch, setSelectedBatch] = useState<HoneyBatch | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [stageFilter, setStageFilter] = useState('all');

  useEffect(() => {
    const unsub = batchStore.subscribe(() => {
      setBatches(batchStore.getBatches());
    });
    return () => unsub();
  }, []);

  const filtered = batches.filter((b) => {
    const matchesSearch =
      b.batchId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.traceabilityId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.honeyType.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.apiaryName.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStage = stageFilter === 'all' || b.currentStage === stageFilter;
    return matchesSearch && matchesStage;
  });

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <PackageCheck className="w-6 h-6 text-emerald-600" />
            Honey Batch Traceability Registry
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Manage harvest lot entries, laboratory quality certificates, and supply chain provenance records.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setIsRegisterOpen(true)}
            className="px-4 py-2 text-xs font-bold rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 transition-all shadow-sm flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>+ Register New Batch</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by Batch ID, Trace Code, Apiary..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-amber-500"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-slate-400" />
          <select
            value={stageFilter}
            onChange={(e) => setStageFilter(e.target.value)}
            className="px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg text-slate-700 font-medium focus:outline-none"
          >
            <option value="all">All Stages ({batches.length})</option>
            <option value="beekeeper">Beekeeper Harvest</option>
            <option value="processor">Processing / Lab</option>
            <option value="distributor">Logistics & Transit</option>
            <option value="consumer">Consumer Retail Verified</option>
          </select>
        </div>
      </div>

      {/* Batches Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((batch) => {
          const stageStyles: Record<SupplyChainStage, string> = {
            beekeeper: 'bg-amber-50 text-amber-800 border-amber-200',
            processor: 'bg-blue-50 text-blue-800 border-blue-200',
            distributor: 'bg-purple-50 text-purple-800 border-purple-200',
            consumer: 'bg-emerald-50 text-emerald-800 border-emerald-200',
          };

          return (
            <div
              key={batch.id}
              onClick={() => setSelectedBatch(batch)}
              className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-amber-400 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-xs font-bold text-slate-900 bg-amber-50 border border-amber-200/80 px-2.5 py-1 rounded-md">
                    {batch.batchId}
                  </span>
                  <span
                    className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border ${
                      stageStyles[batch.currentStage]
                    }`}
                  >
                    {batch.currentStage}
                  </span>
                </div>

                <h3 className="font-bold text-slate-900 text-sm group-hover:text-amber-700 transition-colors">
                  {batch.honeyType}
                </h3>
                <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="truncate">{batch.apiaryName}</span>
                </p>

                <div className="grid grid-cols-3 gap-2 my-4 p-3 bg-slate-50 rounded-xl border border-slate-100 text-center">
                  <div>
                    <span className="text-[10px] text-slate-400 block">Harvest</span>
                    <span className="text-xs font-bold text-slate-800">{batch.quantityKg} kg</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block">Moisture</span>
                    <span className="text-xs font-bold text-slate-800">{batch.moisturePercentage}%</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block">Purity</span>
                    <span className="text-xs font-bold text-emerald-700">{batch.purityScore}/100</span>
                  </div>
                </div>

                <div className="text-[11px] font-mono text-slate-500 bg-slate-100 px-2 py-1 rounded text-center truncate">
                  Trace ID: {batch.traceabilityId}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] text-slate-400 flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {batch.harvestDate}
                </span>
                <span className="text-xs font-semibold text-amber-700 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  View Timeline & QR <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl p-12 text-center">
          <PackageCheck className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <h4 className="text-sm font-bold text-slate-700">No batches match your filter</h4>
          <p className="text-xs text-slate-500 mt-1">Try resetting the search or register a new harvest batch.</p>
        </div>
      )}

      {/* Modals */}
      <BatchRegistrationModal
        isOpen={isRegisterOpen}
        onClose={() => setIsRegisterOpen(false)}
        onSuccess={(newBatch) => setSelectedBatch(newBatch)}
      />

      <BatchDetailsModal
        batch={selectedBatch}
        onClose={() => setSelectedBatch(null)}
        onBatchUpdated={(upd) => setSelectedBatch(upd)}
      />
    </div>
  );
};

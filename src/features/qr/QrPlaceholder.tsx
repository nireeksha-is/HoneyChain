import React, { useState } from 'react';
import {
  QrCode,
  Search,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
import { batchStore } from '../../services/batchStore';
import type { HoneyBatch } from '../../types';
import { QRCodeView } from '../../components/common/QRCodeView';
import { BatchTimelineView } from '../batches/BatchTimelineView';
import { SimulatedBadge } from '../../components/layout/SimulatedBadge';

export const QrPlaceholder: React.FC = () => {
  const batches = batchStore.getBatches();
  const [searchCode, setSearchCode] = useState(batches[0]?.traceabilityId || 'HC-TRC-2026-9812');
  const [matchedBatch, setMatchedBatch] = useState<HoneyBatch | null>(batches[0] || null);
  const [hasSearched, setHasSearched] = useState(true);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchCode.trim()) return;
    const found = batchStore.getBatchByTraceabilityId(searchCode);
    setMatchedBatch(found || null);
    setHasSearched(true);
  };

  const handleSelectQuickBatch = (batch: HoneyBatch) => {
    setSearchCode(batch.traceabilityId);
    setMatchedBatch(batch);
    setHasSearched(true);
  };

  return (
    <div className="space-y-6">
      {/* Top Search & Scan Card */}
      <div className="bg-gradient-to-r from-purple-900 via-slate-900 to-slate-950 text-white rounded-2xl p-6 sm:p-8 border border-purple-800/40 shadow-lg">
        <div className="max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 text-purple-200 border border-purple-500/30 text-xs font-semibold">
            <QrCode className="w-3.5 h-3.5" />
            <span>Consumer Provenance Verification Portal</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Verify Honey Bottle Provenance
          </h2>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Enter the unique Traceability Identifier from the honey jar label or QR code to verify
            harvest origin, lab purity certificates, and the full supply chain journey.
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="pt-2 flex flex-col sm:flex-row gap-2 max-w-xl">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchCode}
                onChange={(e) => setSearchCode(e.target.value)}
                placeholder="e.g. HC-TRC-2026-9812 or BATCH-2026-081"
                className="w-full pl-9 pr-3 py-2.5 text-xs bg-slate-800/90 border border-slate-700 rounded-xl text-white font-mono placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold rounded-xl transition-colors shadow-sm"
            >
              Verify Provenance
            </button>
          </form>

          {/* Quick Select Buttons */}
          <div className="pt-2 flex flex-wrap items-center gap-2 text-xs">
            <span className="text-slate-400 text-[11px]">Quick test batches:</span>
            {batches.slice(0, 3).map((b) => (
              <button
                key={b.id}
                onClick={() => handleSelectQuickBatch(b)}
                className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-amber-300 font-mono text-[11px] border border-slate-700 transition-colors"
              >
                {b.traceabilityId}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Result Verification View */}
      {matchedBatch ? (
        <div className="space-y-6">
          {/* Provenance Certificate Badge */}
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-emerald-950 text-base">
                    Authentic Verified Honey Batch
                  </span>
                  <span className="text-xs font-mono font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
                    {matchedBatch.traceabilityId}
                  </span>
                </div>
                <p className="text-xs text-emerald-800/80 mt-0.5">
                  100% Unadulterated {matchedBatch.honeyType} • Purity Score {matchedBatch.purityScore}/100
                </p>
              </div>
            </div>

            <div className="shrink-0 flex items-center gap-2">
              <SimulatedBadge size="sm" />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left: Interactive QR Code Label */}
            <div className="lg:col-span-1">
              <QRCodeView
                traceabilityId={matchedBatch.traceabilityId}
                batchNumber={matchedBatch.batchNumber}
                honeyType={matchedBatch.honeyType}
                apiaryName={matchedBatch.apiaryName}
                size={220}
              />
            </div>

            {/* Right: Farm-to-Jar Journey Timeline */}
            <div className="lg:col-span-2">
              <BatchTimelineView batch={matchedBatch} onBatchUpdated={(upd) => setMatchedBatch(upd)} />
            </div>
          </div>
        </div>
      ) : hasSearched ? (
        <div className="bg-rose-50 border border-rose-200 rounded-2xl p-8 text-center">
          <ShieldCheck className="w-10 h-10 text-rose-400 mx-auto mb-2" />
          <h4 className="text-sm font-bold text-rose-900">Traceability Identifier Not Found</h4>
          <p className="text-xs text-rose-700 max-w-md mx-auto mt-1">
            No active honey batch matches "{searchCode}". Please check the alphanumeric code printed on the jar label.
          </p>
        </div>
      ) : null}
    </div>
  );
};

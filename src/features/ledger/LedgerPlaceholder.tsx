import React from 'react';
import { Link2, ShieldCheck, Database, KeyRound, Clock } from 'lucide-react';
import { Card } from '../../components/common/Card';

export const LedgerPlaceholder: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-xl border border-slate-200">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Link2 className="w-5 h-5 text-blue-600" />
            Blockchain Traceability Ledger
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Tamper-evident distributed ledger data structures for cryptographic honey supply chain verification.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-medium text-blue-800 bg-blue-50 border border-blue-200 px-3 py-1.5 rounded-lg flex items-center gap-1.5">
            <Database className="w-3.5 h-3.5 text-blue-600" />
            Ledger Schema: SHA-256 Block Chaining
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <Card title="Cryptographic Block Schema" subtitle="Genesis to retail chain" icon={<Link2 className="w-4 h-4" />}>
          <p className="text-xs text-slate-600 leading-relaxed mb-3">
            Each block encapsulates index, timestamp, batch ID, actor role address, data hash, and parent block hash.
          </p>
          <span className="text-[11px] font-mono text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
            Interface: LedgerBlock
          </span>
        </Card>

        <Card title="Provenance Event Types" subtitle="Immutable state transitions" icon={<ShieldCheck className="w-4 h-4" />}>
          <p className="text-xs text-slate-600 leading-relaxed mb-3">
            Records events: `HARVEST_LOGGED`, `LAB_INSPECTED`, `SEAL_VERIFIED`, `PACKAGE_LABELED`, and `QR_DISPATCHED`.
          </p>
          <span className="text-[11px] font-medium text-slate-500 flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-amber-500" /> Event Map Scaffolded
          </span>
        </Card>

        <Card title="Tamper-Evident Hashing" subtitle="Deterministic validation" icon={<KeyRound className="w-4 h-4" />}>
          <p className="text-xs text-slate-600 leading-relaxed mb-3">
            Ensures consumer verification can independently re-hash batch telemetry & certificates to prove purity.
          </p>
          <span className="text-[11px] font-medium text-emerald-700 flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Contract Scaffolded
          </span>
        </Card>
      </div>

      <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl p-8 text-center">
        <Link2 className="w-10 h-10 text-slate-300 mx-auto mb-2" />
        <h4 className="text-sm font-bold text-slate-700">Ledger Layer Scaffolding Initialized</h4>
        <p className="text-xs text-slate-500 max-w-md mx-auto mt-1">
          The ledger data structures and cryptographic block interfaces are established. Block generation and chain explorer will be built in the dedicated ledger step.
        </p>
      </div>
    </div>
  );
};

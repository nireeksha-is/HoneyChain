import React from 'react';
import { ShieldCheck, Users, Lock, Key, CheckCircle } from 'lucide-react';
import { Card } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';

export const AuthPlaceholder: React.FC = () => {
  const roles = [
    {
      role: 'Beekeeper',
      badge: 'amber' as const,
      permissions: ['Register & manage hives', 'Pair virtual/physical telemetry', 'Log harvest batches'],
    },
    {
      role: 'Quality Inspector',
      badge: 'emerald' as const,
      permissions: ['Perform lab purity testing', 'Verify moisture & sugar ratios', 'Issue cryptographic quality certificates'],
    },
    {
      role: 'Processor / Packager',
      badge: 'purple' as const,
      permissions: ['Batch bottling & filtering logs', 'Generate batch QR codes', 'Seal supply chain manifests'],
    },
    {
      role: 'Consumer',
      badge: 'sky' as const,
      permissions: ['Scan QR codes', 'View farm-to-jar provenance trail', 'Inspect lab certifications'],
    },
    {
      role: 'System Administrator',
      badge: 'slate' as const,
      permissions: ['System oversight', 'Telemetry node gateway management', 'Platform configuration'],
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-xl border border-slate-200">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-slate-700" />
            Role-Based Access Control Architecture
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Permission matrices and authentication scaffolding for Honey Chain's multi-stakeholder ecosystem.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-800 bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-lg flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5 text-slate-600" />
            RBAC Schema: 5 Roles Scaffolded
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {roles.map((r) => (
          <Card key={r.role} title={r.role} icon={<Users className="w-4 h-4" />}>
            <div className="mb-3">
              <Badge variant={r.badge} size="sm">
                Role Type
              </Badge>
            </div>
            <ul className="space-y-2 text-xs text-slate-600">
              {r.permissions.map((perm, idx) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{perm}</span>
                </li>
              ))}
            </ul>
          </Card>
        ))}

        <Card title="Security & Token Storage" subtitle="JWT & session architecture" icon={<Key className="w-4 h-4" />}>
          <p className="text-xs text-slate-600 leading-relaxed mb-3">
            Prepared for secure cookie or token handling, role elevation, and cryptographic signing keys for supply chain actors.
          </p>
          <span className="text-[11px] font-medium text-emerald-700 flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Model Ready
          </span>
        </Card>
      </div>

      <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl p-8 text-center">
        <ShieldCheck className="w-10 h-10 text-slate-300 mx-auto mb-2" />
        <h4 className="text-sm font-bold text-slate-700">Authentication & Roles Scaffolding Initialized</h4>
        <p className="text-xs text-slate-500 max-w-md mx-auto mt-1">
          The role schemas are established. Authentication providers, login flows, and route guards will be connected in future iterations.
        </p>
      </div>
    </div>
  );
};

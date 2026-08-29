import React from 'react';
import { Cpu } from 'lucide-react';

interface SimulatedBadgeProps {
  size?: 'sm' | 'md';
  pulse?: boolean;
  className?: string;
  showDetails?: boolean;
}

/**
 * Standard Honey Chain SIMULATED IoT DATA indicator.
 * Clearly demarcates synthetic telemetry from virtual nodes
 * while highlighting compatibility with real IoT hardware telemetry ingestion.
 */
export const SimulatedBadge: React.FC<SimulatedBadgeProps> = ({
  size = 'sm',
  pulse = true,
  className = '',
  showDetails = false,
}) => {
  const isSmall = size === 'sm';

  return (
    <div
      className={`inline-flex items-center gap-1.5 font-mono font-semibold uppercase tracking-wider rounded-md border border-amber-300 bg-amber-50 text-amber-900 ${
        isSmall ? 'text-[11px] px-2 py-0.5' : 'text-xs px-2.5 py-1'
      } ${className}`}
      title="Software-only virtual telemetry stream. Hardware telemetry API interface is ready for physical nodes."
    >
      <span className="relative flex h-2 w-2">
        {pulse && (
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
        )}
        <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
      </span>
      <Cpu className={isSmall ? 'w-3 h-3' : 'w-3.5 h-3.5'} />
      <span>SIMULATED IoT DATA</span>
      {showDetails && (
        <span className="text-[10px] text-amber-700 font-sans normal-case tracking-normal ml-1 border-l border-amber-300 pl-1.5">
          Virtual Layer
        </span>
      )}
    </div>
  );
};

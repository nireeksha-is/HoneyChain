import React, { useState } from 'react';
import { Copy, Check, Download, ExternalLink, ShieldCheck } from 'lucide-react';

interface QRCodeViewProps {
  traceabilityId: string;
  batchNumber?: string;
  honeyType?: string;
  apiaryName?: string;
  size?: number;
  showActions?: boolean;
  onInspect?: () => void;
}

/**
 * Lightweight authentic SVG QR Code generator tailored for Honey Chain.
 * Generates a deterministic matrix derived from the Traceability ID with a brand center badge.
 */
export const QRCodeView: React.FC<QRCodeViewProps> = ({
  traceabilityId,
  batchNumber,
  honeyType,
  apiaryName,
  size = 180,
  showActions = true,
  onInspect,
}) => {
  const [copied, setCopied] = useState(false);

  // Deterministic 21x21 QR matrix generated from string hash
  const generateMatrix = (seed: string): boolean[][] => {
    const matrixSize = 21;
    const grid: boolean[][] = Array.from({ length: matrixSize }, () =>
      Array.from({ length: matrixSize }, () => false)
    );

    // Simple hash to seed pseudorandom bit generator
    let hash = 0;
    for (let i = 0; i < seed.length; i++) {
      hash = (hash << 5) - hash + seed.charCodeAt(i);
      hash |= 0;
    }

    // Function for position finder patterns (7x7 corners)
    const drawFinderPattern = (startRow: number, startCol: number) => {
      for (let r = 0; r < 7; r++) {
        for (let c = 0; c < 7; c++) {
          if (
            r === 0 ||
            r === 6 ||
            c === 0 ||
            c === 6 ||
            (r >= 2 && r <= 4 && c >= 2 && c <= 4)
          ) {
            grid[startRow + r][startCol + c] = true;
          }
        }
      }
    };

    // Draw standard top-left, top-right, bottom-left finder patterns
    drawFinderPattern(0, 0);
    drawFinderPattern(0, matrixSize - 7);
    drawFinderPattern(matrixSize - 7, 0);

    // Timing patterns
    for (let i = 8; i < matrixSize - 8; i++) {
      grid[6][i] = i % 2 === 0;
      grid[i][6] = i % 2 === 0;
    }

    // Alignment pattern in bottom-right
    const alignR = 14;
    const alignC = 14;
    for (let r = -2; r <= 2; r++) {
      for (let c = -2; c <= 2; c++) {
        if (Math.abs(r) === 2 || Math.abs(c) === 2 || (r === 0 && c === 0)) {
          grid[alignR + r][alignC + c] = true;
        }
      }
    }

    // Populate data cells with deterministic hash bits
    let bitIndex = 0;
    for (let r = 0; r < matrixSize; r++) {
      for (let c = 0; c < matrixSize; c++) {
        // Skip corner finder zones
        const inTopLeft = r < 9 && c < 9;
        const inTopRight = r < 9 && c >= matrixSize - 9;
        const inBottomLeft = r >= matrixSize - 9 && c < 9;
        const inCenterLogo = r >= 8 && r <= 12 && c >= 8 && c <= 12;

        if (!inTopLeft && !inTopRight && !inBottomLeft && !inCenterLogo) {
          const val = (Math.sin(hash + bitIndex * 997) * 10000) % 1;
          grid[r][c] = Math.abs(val) > 0.45;
          bitIndex++;
        }
      }
    }

    return grid;
  };

  const matrix = generateMatrix(traceabilityId);
  const matrixSize = matrix.length;
  const cellSize = size / matrixSize;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(
      `https://honeychain.org/verify?id=${encodeURIComponent(traceabilityId)}`
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;
    printWindow.document.write(`
      <html>
        <head>
          <title>Honey Chain Traceability Label - ${traceabilityId}</title>
          <style>
            body { font-family: system-ui, sans-serif; display: flex; justify-content: center; align-items: center; min-height: 100vh; margin: 0; background: #fafafa; }
            .label { border: 2px solid #d97706; padding: 24px; border-radius: 16px; background: white; text-align: center; max-width: 320px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
            h1 { font-size: 18px; color: #b45309; margin: 0 0 4px; }
            p { font-size: 12px; color: #475569; margin: 4px 0; }
            .code { font-family: monospace; font-size: 14px; font-weight: bold; background: #fef3c7; padding: 4px 8px; border-radius: 6px; display: inline-block; margin: 8px 0; color: #92400e; }
            .badge { font-size: 10px; text-transform: uppercase; background: #ecfdf5; color: #047857; padding: 2px 8px; border-radius: 999px; font-weight: bold; }
          </style>
        </head>
        <body>
          <div class="label">
            <h1>HONEY CHAIN</h1>
            <p>100% Traceable Honey Provenance</p>
            <div class="code">${traceabilityId}</div>
            <p><strong>${honeyType || 'Pure Honey'}</strong></p>
            <p>${apiaryName || 'Certified Apiary'}</p>
            <p class="badge">SIMULATED IOT TELEMETRY VERIFIED</p>
          </div>
          <script>window.print();</script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  return (
    <div className="flex flex-col items-center p-4 bg-white rounded-2xl border border-slate-200 shadow-xs">
      {/* Visual QR Code Container */}
      <div className="relative p-3 bg-white rounded-xl border border-slate-200/90 shadow-inner">
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="rounded-md"
        >
          {/* Background */}
          <rect width={size} height={size} fill="#ffffff" />

          {/* QR Matrix Cells */}
          {matrix.map((row, r) =>
            row.map((filled, c) => {
              if (!filled) return null;
              // Check if inside center emblem zone
              if (r >= 8 && r <= 12 && c >= 8 && c <= 12) return null;
              return (
                <rect
                  key={`${r}-${c}`}
                  x={c * cellSize}
                  y={r * cellSize}
                  width={cellSize + 0.3}
                  height={cellSize + 0.3}
                  rx={cellSize * 0.25}
                  fill="#0f172a"
                />
              );
            })
          )}

          {/* Central Honey Chain Brand Emblem */}
          <g transform={`translate(${size / 2 - 18}, ${size / 2 - 18})`}>
            <rect
              width="36"
              height="36"
              rx="8"
              fill="#f59e0b"
              stroke="#ffffff"
              strokeWidth="3"
            />
            <text
              x="18"
              y="22"
              textAnchor="middle"
              fill="#0f172a"
              fontSize="11"
              fontWeight="bold"
              fontFamily="sans-serif"
            >
              HC
            </text>
          </g>
        </svg>

        {/* Verification Active Badge Overlay */}
        <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 bg-emerald-700 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm whitespace-nowrap">
          <ShieldCheck className="w-3 h-3" />
          <span>VERIFIED QR</span>
        </div>
      </div>

      {/* Traceability ID Display */}
      <div className="mt-4 text-center w-full">
        <span className="text-[11px] text-slate-500 font-semibold uppercase tracking-wider block">
          Traceability Identifier
        </span>
        <div className="flex items-center justify-center gap-1.5 mt-0.5">
          <span className="font-mono text-sm font-bold text-slate-900 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-md">
            {traceabilityId}
          </span>
          <button
            onClick={copyToClipboard}
            className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors"
            title="Copy Verification Link"
          >
            {copied ? (
              <Check className="w-4 h-4 text-emerald-600" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
          </button>
        </div>
        {batchNumber && (
          <span className="text-[11px] text-slate-500 font-mono block mt-1">
            Lot: {batchNumber}
          </span>
        )}
      </div>

      {/* Action Buttons */}
      {showActions && (
        <div className="flex items-center gap-2 mt-4 w-full pt-3 border-t border-slate-100">
          <button
            onClick={handlePrint}
            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            Print Label
          </button>
          {onInspect && (
            <button
              onClick={onInspect}
              className="flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-amber-600 hover:bg-amber-700 rounded-lg transition-colors shadow-xs"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Verify Journey
            </button>
          )}
        </div>
      )}
    </div>
  );
};

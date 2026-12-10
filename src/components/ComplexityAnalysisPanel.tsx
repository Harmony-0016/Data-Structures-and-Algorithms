import { useState } from 'react';
import {
  COMPLEXITY_SERIES,
  evaluateComplexity,
  formatOperationEstimate,
} from '../engine/complexityMath';
import type { AlgorithmDefinition, ComplexityClass } from '../engine/types';

interface ComplexityAnalysisPanelProps {
  algorithm: AlgorithmDefinition;
}

const CHART_CURVES: ComplexityClass[] = [
  'O(1)',
  'O(log n)',
  'O(sqrt n)',
  'O(n)',
  'O(n log n)',
  'O(n^2)',
];

export function ComplexityAnalysisPanel({
  algorithm,
}: ComplexityAnalysisPanelProps) {
  const [inputSize, setInputSize] = useState(100);
  const { complexity } = algorithm;

  const bestOps = evaluateComplexity(complexity.bestClass, inputSize);
  const avgOps = evaluateComplexity(complexity.averageClass, inputSize);
  const worstOps = evaluateComplexity(complexity.worstClass, inputSize);

  // Build SVG coordinates on a log-normalized Y scale so all Big-O families are readable together
  const width = 520;
  const height = 240;
  const padLeft = 52;
  const padRight = 92;
  const padTop = 20;
  const padBottom = 36;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;
  const maxN = 1000;
  const maxYLog = Math.log10(maxN * maxN);

  const mapX = (n: number) => padLeft + (n / maxN) * plotW;
  const mapY = (ops: number) => {
    const clamped = Math.max(1, Math.min(maxN * maxN, ops));
    const ratio = Math.log10(clamped) / maxYLog;
    return padTop + plotH * (1 - ratio);
  };

  const samplePoints = [10, 40, 80, 140, 220, 320, 450, 600, 800, 1000];

  const isHighlightedAvg = (cls: ComplexityClass) =>
    cls === complexity.averageClass ||
    (complexity.averageClass === 'O(log log n)' && cls === 'O(log n)');
  const isHighlightedWorst = (cls: ComplexityClass) =>
    cls === complexity.worstClass && cls !== complexity.averageClass;

  return (
    <section
      id="complexity"
      aria-label="Time and space complexity analysis"
      className="scroll-mt-20 bg-white border border-slate-200 rounded-xl overflow-hidden"
    >
      <div className="px-5 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Time &amp; Space Complexity Analysis
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {algorithm.name} · {algorithm.dataStructure} · {algorithm.paradigm}
          </p>
        </div>

        <div className="text-xs text-slate-600 flex items-center gap-2 flex-wrap">
          {complexity.properties.inPlace !== undefined && (
            <>
              <span>
                In-Place:{' '}
                <strong className="font-semibold text-slate-900">
                  {complexity.properties.inPlace ? 'Yes' : 'No'}
                </strong>
              </span>
              <span aria-hidden="true">·</span>
            </>
          )}
          {complexity.properties.stable !== undefined && (
            <>
              <span>
                Stable:{' '}
                <strong className="font-semibold text-slate-900">
                  {complexity.properties.stable ? 'Yes' : 'No'}
                </strong>
              </span>
              <span aria-hidden="true">·</span>
            </>
          )}
          <span className="text-slate-500">{complexity.properties.prerequisite}</span>
        </div>
      </div>

      <div className="p-5 flex flex-col gap-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
            <div className="text-xs font-medium text-slate-500">Best Case Time</div>
            <div
              data-testid="complexity-best"
              className="mt-1.5 font-mono text-xl font-semibold text-emerald-700 tabular-nums"
            >
              {complexity.best}
            </div>
            <p className="mt-2 text-xs text-slate-600 leading-relaxed">
              {complexity.bestExplanation}
            </p>
          </div>

          <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
            <div className="text-xs font-medium text-slate-500">Average Case Time</div>
            <div
              data-testid="complexity-average"
              className="mt-1.5 font-mono text-xl font-semibold text-blue-700 tabular-nums"
            >
              {complexity.average}
            </div>
            <p className="mt-2 text-xs text-slate-600 leading-relaxed">
              {complexity.averageExplanation}
            </p>
          </div>

          <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
            <div className="text-xs font-medium text-slate-500">Worst Case Time</div>
            <div
              data-testid="complexity-worst"
              className="mt-1.5 font-mono text-xl font-semibold text-amber-700 tabular-nums"
            >
              {complexity.worst}
            </div>
            <p className="mt-2 text-xs text-slate-600 leading-relaxed">
              {complexity.worstExplanation}
            </p>
          </div>

          <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
            <div className="text-xs font-medium text-slate-500">Auxiliary Space</div>
            <div
              data-testid="complexity-space"
              className="mt-1.5 font-mono text-xl font-semibold text-slate-900 tabular-nums"
            >
              {complexity.space}
            </div>
            <p className="mt-2 text-xs text-slate-600 leading-relaxed">
              {complexity.spaceExplanation}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2 border-t border-slate-100 items-center">
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-semibold text-slate-900">
                Asymptotic Growth Comparison (Log-Scaled Operations)
              </h3>
              <span className="font-mono text-xs text-slate-500 tabular-nums">
                n = {inputSize.toLocaleString('en-US')}
              </span>
            </div>

            <svg
              viewBox={`0 0 ${width} ${height}`}
              className="w-full h-auto border border-slate-200 rounded-lg bg-[#F8FAFC]"
              role="img"
              aria-label={`Big-O growth curve chart comparing ${algorithm.name} complexity classes`}
            >
              {[1, 10, 100, 1000, 10000, 1000000].map((tick) => {
                const y = mapY(tick);
                return (
                  <g key={tick}>
                    <line
                      x1={padLeft}
                      y1={y}
                      x2={width - padRight}
                      y2={y}
                      stroke="#E2E8F0"
                      strokeWidth={1}
                    />
                    <text
                      x={padLeft - 8}
                      y={y}
                      textAnchor="end"
                      dominantBaseline="central"
                      fontSize="10"
                      fontFamily="IBM Plex Mono, monospace"
                      fill="#64748B"
                    >
                      {formatOperationEstimate(tick)}
                    </text>
                  </g>
                );
              })}

              <line
                x1={mapX(inputSize)}
                y1={padTop}
                x2={mapX(inputSize)}
                y2={height - padBottom}
                stroke="#94A3B8"
                strokeWidth={1.25}
                strokeDasharray="4 4"
              />

              {CHART_CURVES.map((cls) => {
                const series = COMPLEXITY_SERIES.find((s) => s.id === cls)!;
                const isAvg = isHighlightedAvg(cls);
                const isWorst = isHighlightedWorst(cls);
                const d = samplePoints
                  .map(
                    (n, i) =>
                      `${i === 0 ? 'M' : 'L'} ${mapX(n).toFixed(1)} ${mapY(
                        series.evaluate(n)
                      ).toFixed(1)}`
                  )
                  .join(' ');
                const endY = mapY(series.evaluate(maxN));
                const activeX = mapX(inputSize);
                const activeY = mapY(series.evaluate(inputSize));

                return (
                  <g key={cls}>
                    <path
                      d={d}
                      fill="none"
                      stroke={
                        isAvg ? '#2563EB' : isWorst ? '#D97706' : '#CBD5E1'
                      }
                      strokeWidth={isAvg || isWorst ? 2.75 : 1.5}
                      strokeDasharray={isWorst ? '6 3' : undefined}
                    />
                    {(isAvg || isWorst) && (
                      <circle
                        cx={activeX}
                        cy={activeY}
                        r={4.5}
                        fill={isAvg ? '#2563EB' : '#D97706'}
                        stroke="#FFFFFF"
                        strokeWidth={1.5}
                      />
                    )}
                    <text
                      x={width - padRight + 8}
                      y={endY}
                      dominantBaseline="central"
                      fontSize="11"
                      fontWeight={isAvg || isWorst ? '700' : '400'}
                      fontFamily="IBM Plex Mono, monospace"
                      fill={
                        isAvg ? '#1D4ED8' : isWorst ? '#B45309' : '#64748B'
                      }
                    >
                      {series.label}
                    </text>
                  </g>
                );
              })}

              <text
                x={padLeft + plotW / 2}
                y={height - 10}
                textAnchor="middle"
                fontSize="11"
                fontFamily="Plus Jakarta Sans, sans-serif"
                fill="#475569"
              >
                Input Size (n = 10 to 1,000)
              </text>
            </svg>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4">
            <div>
              <div className="flex items-center justify-between text-xs mb-2">
                <label
                  htmlFor="complexity-n-slider"
                  className="font-semibold text-slate-700"
                >
                  Interactive Input Size (n)
                </label>
                <span
                  data-testid="complexity-n-value"
                  className="font-mono font-semibold text-blue-700 tabular-nums"
                >
                  n = {inputSize.toLocaleString('en-US')} elements
                </span>
              </div>
              <input
                id="complexity-n-slider"
                type="range"
                min={10}
                max={1000}
                step={10}
                value={inputSize}
                onChange={(e) => setInputSize(Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
              <div className="flex justify-between font-mono text-[11px] text-slate-400 mt-1 tabular-nums">
                <span>10</span>
                <span>250</span>
                <span>500</span>
                <span>1,000</span>
              </div>
            </div>

            <div className="border border-slate-200 rounded-lg divide-y divide-slate-200 text-xs">
              <div className="px-3.5 py-2.5 flex items-center justify-between bg-slate-50 font-medium text-slate-600">
                <span>Estimated Operations at n = {inputSize}</span>
                <span>Bound</span>
              </div>
              <div className="px-3.5 py-2.5 flex items-center justify-between">
                <span className="text-slate-700">Best Case ({complexity.best})</span>
                <span
                  data-testid="est-best-ops"
                  className="font-mono font-semibold text-emerald-700 tabular-nums"
                >
                  ~{formatOperationEstimate(bestOps)} ops
                </span>
              </div>
              <div className="px-3.5 py-2.5 flex items-center justify-between">
                <span className="text-slate-700">Average Case ({complexity.average})</span>
                <span
                  data-testid="est-avg-ops"
                  className="font-mono font-semibold text-blue-700 tabular-nums"
                >
                  ~{formatOperationEstimate(avgOps)} ops
                </span>
              </div>
              <div className="px-3.5 py-2.5 flex items-center justify-between">
                <span className="text-slate-700">Worst Case ({complexity.worst})</span>
                <span
                  data-testid="est-worst-ops"
                  className="font-mono font-semibold text-amber-700 tabular-nums"
                >
                  ~{formatOperationEstimate(worstOps)} ops
                </span>
              </div>
            </div>

            <div className="text-xs text-slate-500 flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <span className="inline-block w-4 h-0.5 bg-blue-600" aria-hidden="true" />
                Average curve
              </span>
              {complexity.worstClass !== complexity.averageClass && (
                <span className="flex items-center gap-1.5">
                  <span
                    className="inline-block w-4 h-0.5 border-t-2 border-dashed border-amber-600"
                    aria-hidden="true"
                  />
                  Worst curve
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

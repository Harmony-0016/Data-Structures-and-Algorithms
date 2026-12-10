import type { HeapVisualState } from '../../engine/types';
import { HIGHLIGHT_THEMES } from './visualStyles';

interface HeapVisualizerProps {
  visual: HeapVisualState;
}

function getHeapCoords(index: number, width = 620): { x: number; y: number } {
  const level = Math.floor(Math.log2(index + 1));
  const levelStart = Math.pow(2, level) - 1;
  const posInLevel = index - levelStart;
  const slotsInLevel = Math.pow(2, level);
  const padding = 36;
  const usableWidth = width - padding * 2;
  const step = usableWidth / slotsInLevel;
  const x = padding + step * (posInLevel + 0.5);
  const y = 34 + level * 66;
  return { x, y };
}

export function HeapVisualizer({ visual }: HeapVisualizerProps) {
  const n = visual.values.length;
  const activeHeapCount = visual.heapSize;

  return (
    <div className="w-full flex flex-col gap-4" data-testid="visualizer-heap">
      <div className="w-full overflow-x-auto">
        <svg
          viewBox="0 0 620 245"
          className="w-full h-auto max-h-[235px] select-none"
          role="img"
          aria-label={`Binary max-heap visualization with ${activeHeapCount} active heap nodes`}
        >
          {visual.values.map((_, idx) => {
            if (idx === 0) return null;
            const parent = Math.floor((idx - 1) / 2);
            const pPos = getHeapCoords(parent);
            const cPos = getHeapCoords(idx);
            const inHeap = idx < activeHeapCount;
            const isActivePair =
              (visual.comparingPair &&
                ((visual.comparingPair[0] === parent && visual.comparingPair[1] === idx) ||
                  (visual.comparingPair[1] === parent && visual.comparingPair[0] === idx))) ||
              (visual.swappingPair &&
                ((visual.swappingPair[0] === parent && visual.swappingPair[1] === idx) ||
                  (visual.swappingPair[1] === parent && visual.swappingPair[0] === idx)));

            return (
              <line
                key={`edge-${parent}-${idx}`}
                x1={pPos.x}
                y1={pPos.y}
                x2={cPos.x}
                y2={cPos.y}
                stroke={
                  isActivePair ? '#2563EB' : inHeap ? '#CBD5E1' : '#E2E8F0'
                }
                strokeWidth={isActivePair ? 2.75 : 1.5}
                strokeDasharray={inHeap ? undefined : '4 4'}
              />
            );
          })}

          {visual.values.map((val, idx) => {
            const { x, y } = getHeapCoords(idx);
            const state = visual.highlights[idx] ?? 'default';
            const theme = HIGHLIGHT_THEMES[state];
            const inHeap = idx < activeHeapCount;

            return (
              <g
                key={`node-${idx}`}
                transform={`translate(${x}, ${y})`}
                opacity={inHeap || state === 'sorted' ? 1 : 0.45}
              >
                <circle
                  r={18}
                  fill={theme.svgFill}
                  stroke={theme.svgStroke}
                  strokeWidth={state === 'default' ? 1.75 : 2.5}
                />
                <text
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill={theme.svgText}
                  fontSize="12"
                  fontWeight="600"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {val}
                </text>
                <text
                  y={28}
                  textAnchor="middle"
                  fill="#64748B"
                  fontSize="10"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  [{idx}]
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="pt-3 border-t border-slate-200">
        <div className="flex items-center justify-between text-xs text-slate-600 mb-2">
          <span className="font-medium">Backing Array Representation</span>
          <span className="font-mono tabular-nums text-slate-500">
            Active Heap: 0..{Math.max(0, activeHeapCount - 1)} · Sorted Suffix:{' '}
            {activeHeapCount < n ? `${activeHeapCount}..${n - 1}` : 'none'}
          </span>
        </div>
        <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5">
          {visual.values.map((val, idx) => {
            const state = visual.highlights[idx] ?? 'default';
            const theme = HIGHLIGHT_THEMES[state];
            return (
              <div
                key={`cell-${idx}`}
                className={`rounded border px-2 py-1.5 text-center transition-colors ${theme.barBg} ${theme.barBorder}`}
              >
                <div className={`font-mono text-xs font-semibold tabular-nums ${theme.text}`}>
                  {val}
                </div>
                <div
                  className={`font-mono text-[10px] tabular-nums ${
                    state === 'comparing' || state === 'swapping' || state === 'pivot'
                      ? 'text-white/80'
                      : 'text-slate-400'
                  }`}
                >
                  [{idx}]
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

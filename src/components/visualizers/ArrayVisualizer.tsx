import type { ArrayVisualState } from '../../engine/types';
import { HIGHLIGHT_THEMES } from './visualStyles';

interface ArrayVisualizerProps {
  visual: ArrayVisualState;
  isSearch: boolean;
  onSelectTarget?: (value: number) => void;
}

export function ArrayVisualizer({
  visual,
  isSearch,
  onSelectTarget,
}: ArrayVisualizerProps) {
  const maxVal = Math.max(...visual.values, 1);

  return (
    <div className="w-full flex flex-col gap-5" data-testid="visualizer-array">
      <div className="h-[220px] flex items-end justify-center gap-2 sm:gap-3 px-2 pt-6 pb-2 border-b border-slate-200">
        {visual.values.map((val, idx) => {
          const state = visual.highlights[idx] ?? 'default';
          const theme = HIGHLIGHT_THEMES[state];
          const heightPct = Math.max(18, Math.round((val / maxVal) * 100));
          const inRange =
            visual.range && idx >= visual.range[0] && idx <= visual.range[1];
          const isTargetMatch =
            isSearch && visual.target !== undefined && val === visual.target;

          const barInner = (
            <>
              <span
                className={`font-mono text-xs font-semibold tabular-nums mb-1.5 ${
                  state === 'eliminated' ? 'text-slate-400' : 'text-slate-700'
                }`}
              >
                {val}
              </span>
              <div
                className={`w-full rounded-t-md border transition-all duration-200 flex items-start justify-center pt-1.5 ${theme.barBg} ${theme.barBorder} ${
                  isTargetMatch && state === 'default'
                    ? 'ring-2 ring-emerald-500/70 ring-offset-1'
                    : ''
                }`}
                style={{ height: `${heightPct}%` }}
              >
                {state !== 'default' && (
                  <span
                    className={`text-[11px] font-mono leading-none ${theme.text}`}
                    aria-hidden="true"
                  >
                    {theme.symbol}
                  </span>
                )}
              </div>
            </>
          );

          return (
            <div
              key={idx}
              className="flex-1 max-w-[68px] h-full flex flex-col items-center justify-end"
            >
              {isSearch && onSelectTarget ? (
                <button
                  type="button"
                  onClick={() => onSelectTarget(val)}
                  aria-label={`Set search target to ${val} at index ${idx}`}
                  title={`Click to search for ${val}`}
                  className="w-full h-full flex flex-col items-center justify-end rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 cursor-pointer group"
                >
                  {barInner}
                </button>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-end">
                  {barInner}
                </div>
              )}

              <div className="mt-2 flex flex-col items-center min-h-[38px]">
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    inRange ? 'text-blue-700 font-semibold' : 'text-slate-500'
                  }`}
                >
                  [{idx}]
                </span>
                <div className="flex flex-wrap justify-center gap-0.5 mt-0.5">
                  {visual.pointers
                    .filter((p) => p.index === idx)
                    .map((p) => (
                      <span
                        key={p.label}
                        className="font-mono text-[10px] font-semibold text-blue-700 leading-tight"
                      >
                        {p.label}
                      </span>
                    ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {isSearch && (
        <p className="text-xs text-slate-500">
          Tip: Click any array bar above to immediately set it as the search target.
        </p>
      )}
    </div>
  );
}

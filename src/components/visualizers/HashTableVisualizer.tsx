import { ArrowRight } from 'lucide-react';
import type { HashTableVisualState } from '../../engine/types';
import { HIGHLIGHT_THEMES } from './visualStyles';

interface HashTableVisualizerProps {
  visual: HashTableVisualState;
  onSelectTarget?: (key: number) => void;
}

export function HashTableVisualizer({
  visual,
  onSelectTarget,
}: HashTableVisualizerProps) {
  return (
    <div className="w-full flex flex-col gap-4" data-testid="visualizer-hash-table">
      <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg">
        <span className="text-xs font-medium text-slate-600">Hash Function</span>
        <span className="font-mono text-sm font-semibold text-blue-700 tabular-nums">
          {visual.hashFormula}
        </span>
      </div>

      <div className="flex flex-col gap-2">
        {visual.buckets.map((chain, bucketIdx) => {
          const isTargetBucket = visual.activeBucket === bucketIdx;
          return (
            <div
              key={bucketIdx}
              className={`flex items-center gap-3 px-3 py-2 rounded-md border transition-colors ${
                isTargetBucket
                  ? 'bg-blue-50/70 border-blue-300'
                  : 'bg-white border-slate-200'
              }`}
            >
              <div
                className={`w-16 shrink-0 font-mono text-xs font-semibold tabular-nums ${
                  isTargetBucket ? 'text-blue-700' : 'text-slate-500'
                }`}
              >
                [{bucketIdx}]
              </div>

              <div className="flex items-center gap-1.5 flex-wrap">
                {chain.length === 0 ? (
                  <span className="font-mono text-xs text-slate-400">null</span>
                ) : (
                  chain.map((entry, entryIdx) => {
                    const theme = HIGHLIGHT_THEMES[entry.state];
                    return (
                      <div key={`${entry.key}-${entryIdx}`} className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onSelectTarget?.(entry.key)}
                          aria-label={`Search hash table for key ${entry.key}`}
                          className={`px-3 py-1 rounded border font-mono text-xs font-semibold tabular-nums flex items-center gap-1 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${theme.barBg} ${theme.barBorder} ${theme.text}`}
                        >
                          {entry.state !== 'default' && (
                            <span aria-hidden="true">{theme.symbol}</span>
                          )}
                          <span>{entry.key}</span>
                        </button>
                        {entryIdx < chain.length - 1 ? (
                          <ArrowRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                        ) : (
                          <>
                            <ArrowRight className="w-3.5 h-3.5 text-slate-300" aria-hidden="true" />
                            <span className="font-mono text-[11px] text-slate-400">null</span>
                          </>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>

      <p className="text-xs text-slate-500">
        Tip: Click any key in a bucket chain to look it up via separate chaining.
      </p>
    </div>
  );
}

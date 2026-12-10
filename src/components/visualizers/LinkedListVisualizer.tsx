import { ArrowRight } from 'lucide-react';
import type { LinkedListVisualState } from '../../engine/types';
import { HIGHLIGHT_THEMES } from './visualStyles';

interface LinkedListVisualizerProps {
  visual: LinkedListVisualState;
  isSearch: boolean;
  onSelectTarget?: (value: number) => void;
}

export function LinkedListVisualizer({
  visual,
  isSearch,
  onSelectTarget,
}: LinkedListVisualizerProps) {
  return (
    <div className="w-full flex flex-col gap-4" data-testid="visualizer-linked-list">
      <div className="w-full overflow-x-auto py-8 px-2">
        <div className="flex items-center justify-start sm:justify-center gap-1.5 min-w-max">
          {visual.nodes.map((node, idx) => {
            const theme = HIGHLIGHT_THEMES[node.state];
            const isSplitHere = visual.splitAfterIndex === idx;

            const box = (
              <div
                className={`flex items-stretch rounded-md border overflow-hidden transition-colors duration-200 ${theme.barBorder}`}
              >
                <div
                  className={`px-3.5 py-2.5 font-mono text-sm font-semibold tabular-nums flex items-center gap-1.5 ${theme.barBg} ${theme.text}`}
                >
                  {node.state !== 'default' && (
                    <span className="text-xs" aria-hidden="true">
                      {theme.symbol}
                    </span>
                  )}
                  <span>{node.value}</span>
                </div>
                <div className="px-2 py-2.5 bg-white border-l border-slate-200 font-mono text-[10px] text-slate-400 flex items-center">
                  next
                </div>
              </div>
            );

            return (
              <div key={`${node.id}-${idx}`} className="flex items-center gap-1.5">
                <div className="flex flex-col items-center">
                  <div className="min-h-[20px] flex items-center gap-1 mb-1">
                    {node.pointerLabels.map((lbl) => (
                      <span
                        key={lbl}
                        className="font-mono text-[11px] font-semibold text-blue-700"
                      >
                        {lbl}
                      </span>
                    ))}
                  </div>
                  {isSearch && onSelectTarget ? (
                    <button
                      type="button"
                      onClick={() => onSelectTarget(node.value)}
                      aria-label={`Set search target to linked list node ${node.value}`}
                      className="rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 cursor-pointer"
                    >
                      {box}
                    </button>
                  ) : (
                    box
                  )}
                  <span className="mt-1.5 font-mono text-[11px] text-slate-400 tabular-nums">
                    #{idx}
                  </span>
                </div>

                {idx < visual.nodes.length - 1 ? (
                  isSplitHere ? (
                    <div
                      className="flex flex-col items-center px-2 text-amber-600"
                      aria-label="List split point"
                    >
                      <span className="font-mono text-[10px] font-semibold">split</span>
                      <span className="h-6 border-l-2 border-dashed border-amber-500" />
                    </div>
                  ) : (
                    <ArrowRight
                      className="w-4 h-4 text-slate-400 shrink-0 -mt-1"
                      aria-hidden="true"
                    />
                  )
                ) : (
                  <div className="flex items-center gap-1.5 -mt-1">
                    <ArrowRight className="w-4 h-4 text-slate-400" aria-hidden="true" />
                    <span className="font-mono text-xs text-slate-400 px-2 py-1 border border-dashed border-slate-300 rounded">
                      null
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {isSearch && (
        <p className="text-xs text-slate-500">
          Tip: Click any linked list node to search for its value starting from head.
        </p>
      )}
    </div>
  );
}

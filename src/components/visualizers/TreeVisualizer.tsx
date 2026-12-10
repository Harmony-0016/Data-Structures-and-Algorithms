import type { TreeVisualState } from '../../engine/types';
import { HIGHLIGHT_THEMES } from './visualStyles';

interface TreeVisualizerProps {
  visual: TreeVisualState;
  onSelectTarget?: (value: number) => void;
}

export function TreeVisualizer({ visual, onSelectTarget }: TreeVisualizerProps) {
  const nodeMap = new Map(visual.nodes.map((n) => [n.id, n]));

  const edges: Array<{ from: number; to: number }> = [];
  for (const n of visual.nodes) {
    if (n.leftId) edges.push({ from: n.id, to: n.leftId });
    if (n.rightId) edges.push({ from: n.id, to: n.rightId });
  }

  return (
    <div className="w-full flex flex-col gap-3" data-testid="visualizer-tree">
      <div className="w-full overflow-x-auto">
        <svg
          viewBox="0 0 640 330"
          className="w-full h-auto max-h-[310px] select-none"
          role="img"
          aria-label={`Binary search tree searching for ${visual.target}`}
        >
          {edges.map(({ from, to }) => {
            const a = nodeMap.get(from)!;
            const b = nodeMap.get(to)!;
            const isActive =
              visual.activeEdge &&
              visual.activeEdge[0] === from &&
              visual.activeEdge[1] === to;
            const isVisited =
              visual.visitedPath.includes(from) && visual.visitedPath.includes(to);
            const isPruned = visual.nodeStates[to] === 'eliminated';

            return (
              <line
                key={`${from}-${to}`}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={
                  isActive
                    ? '#2563EB'
                    : isVisited
                    ? '#0284C7'
                    : isPruned
                    ? '#E2E8F0'
                    : '#CBD5E1'
                }
                strokeWidth={isActive ? 3 : isVisited ? 2.25 : 1.5}
                strokeDasharray={isPruned ? '4 4' : undefined}
              />
            );
          })}

          {visual.nodes.map((node) => {
            const state = visual.nodeStates[node.id] ?? 'default';
            const theme = HIGHLIGHT_THEMES[state];
            const isTarget = node.value === visual.target;

            return (
              <g
                key={node.id}
                transform={`translate(${node.x}, ${node.y})`}
                onClick={() => onSelectTarget?.(node.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectTarget?.(node.value);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label={`BST node ${node.value}. Click to search for ${node.value}`}
                className="cursor-pointer focus:outline-none"
              >
                {isTarget && (
                  <circle
                    r={25}
                    fill="none"
                    stroke="#059669"
                    strokeWidth={1.5}
                    strokeDasharray="3 3"
                  />
                )}
                <circle
                  r={20}
                  fill={theme.svgFill}
                  stroke={theme.svgStroke}
                  strokeWidth={state === 'default' ? 1.75 : 2.5}
                />
                <text
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill={theme.svgText}
                  fontSize="13"
                  fontWeight="600"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {node.value}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <p className="text-xs text-slate-500">
        Tip: Click any tree node to search for its value; dashed branches indicate pruned subtrees.
      </p>
    </div>
  );
}

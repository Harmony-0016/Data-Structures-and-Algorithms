import type { GraphVisualState } from '../../engine/types';
import { HIGHLIGHT_THEMES } from './visualStyles';

interface GraphVisualizerProps {
  visual: GraphVisualState;
  onSelectTarget?: (nodeId: string) => void;
}

export function GraphVisualizer({
  visual,
  onSelectTarget,
}: GraphVisualizerProps) {
  const nodeMap = new Map(visual.nodes.map((n) => [n.id, n]));

  const isEdgeMatch = (pair: [string, string] | undefined, a: string, b: string) =>
    Boolean(
      pair && ((pair[0] === a && pair[1] === b) || (pair[0] === b && pair[1] === a))
    );

  return (
    <div className="w-full flex flex-col gap-4" data-testid="visualizer-graph">
      <div className="w-full overflow-x-auto">
        <svg
          viewBox="0 0 610 305"
          className="w-full h-auto max-h-[295px] select-none"
          role="img"
          aria-label={`Graph traversal from ${visual.startNode} to ${visual.targetNode}`}
        >
          {visual.edges.map((edge) => {
            const a = nodeMap.get(edge.from)!;
            const b = nodeMap.get(edge.to)!;
            const onPath = visual.pathEdges.some((pe) =>
              isEdgeMatch(pe, edge.from, edge.to)
            );
            const active = isEdgeMatch(visual.activeEdge, edge.from, edge.to);
            const midX = (a.x + b.x) / 2;
            const midY = (a.y + b.y) / 2;

            return (
              <g key={`${edge.from}-${edge.to}`}>
                <line
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke={
                    onPath ? '#059669' : active ? '#2563EB' : '#CBD5E1'
                  }
                  strokeWidth={onPath ? 3.5 : active ? 3 : 1.75}
                />
                {visual.weighted && edge.weight !== undefined && (
                  <g transform={`translate(${midX}, ${midY})`}>
                    <rect
                      x={-11}
                      y={-10}
                      width={22}
                      height={20}
                      rx={4}
                      fill="#FFFFFF"
                      stroke={onPath ? '#059669' : active ? '#2563EB' : '#E2E8F0'}
                      strokeWidth={1}
                    />
                    <text
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize="11"
                      fontWeight="600"
                      fontFamily="IBM Plex Mono, monospace"
                      fill={onPath ? '#047857' : '#334155'}
                    >
                      {edge.weight}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {visual.nodes.map((node) => {
            const state = visual.nodeStates[node.id] ?? 'default';
            const theme = HIGHLIGHT_THEMES[state];
            const isStart = node.id === visual.startNode;
            const isTarget = node.id === visual.targetNode;
            const distVal = visual.distances?.[node.id];

            return (
              <g
                key={node.id}
                transform={`translate(${node.x}, ${node.y})`}
                onClick={() => onSelectTarget?.(node.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectTarget?.(node.id);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label={`Graph vertex ${node.label}. Click to set as search target`}
                className="cursor-pointer focus:outline-none"
              >
                {isTarget && (
                  <circle
                    r={28}
                    fill="none"
                    stroke="#059669"
                    strokeWidth={1.75}
                    strokeDasharray="4 3"
                  />
                )}
                <circle
                  r={22}
                  fill={theme.svgFill}
                  stroke={theme.svgStroke}
                  strokeWidth={state === 'default' ? 1.75 : 2.5}
                />
                <text
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill={theme.svgText}
                  fontSize="14"
                  fontWeight="700"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {node.label}
                </text>
                {isStart && (
                  <text
                    y={-30}
                    textAnchor="middle"
                    fill="#2563EB"
                    fontSize="10"
                    fontWeight="600"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    START
                  </text>
                )}
                {isTarget && (
                  <text
                    y={38}
                    textAnchor="middle"
                    fill="#047857"
                    fontSize="10"
                    fontWeight="600"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    TARGET
                  </text>
                )}
                {visual.weighted && (
                  <text
                    y={isTarget ? -30 : 35}
                    textAnchor="middle"
                    fill="#475569"
                    fontSize="11"
                    fontWeight="500"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    d={distVal === null || distVal === undefined ? '∞' : distVal}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-200 text-xs">
        <div className="flex items-center gap-2.5 flex-wrap">
          <span className="font-medium text-slate-600">{visual.frontierLabel}:</span>
          {visual.frontierItems.length === 0 ? (
            <span className="font-mono text-slate-400">[ empty ]</span>
          ) : (
            <div className="flex items-center gap-1.5 flex-wrap">
              {visual.frontierItems.map((item, idx) => (
                <span
                  key={`${item}-${idx}`}
                  className="font-mono px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-800 tabular-nums"
                >
                  {item}
                </span>
              ))}
            </div>
          )}
        </div>
        <span className="text-slate-500">Click any vertex to change target</span>
      </div>
    </div>
  );
}

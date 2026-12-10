import type {
  ArrayPreset,
  CellHighlight,
  GraphEdgeData,
  GraphNodeData,
  HashBucketEntry,
  LinkedListNodeData,
  TreeNodeData,
  VisualStep,
} from './types';

export const DEFAULT_SORTED_ARRAY = [7, 14, 21, 29, 36, 47, 53, 58, 64, 72, 85, 93];
export const DEFAULT_UNSORTED_ARRAY = [38, 19, 64, 12, 51, 27, 42, 73, 16, 45];
export const DEFAULT_SORT_ARRAY = [54, 26, 78, 17, 63, 31, 44, 85, 20, 49];
export const DEFAULT_LIST_VALUES = [18, 42, 11, 39, 64, 27, 53];
export const DEFAULT_HASH_KEYS = [14, 23, 37, 9, 44, 51, 16, 30, 62];

export const DEFAULT_BST_NODES: TreeNodeData[] = [
  { id: 1, value: 50, x: 320, y: 44, leftId: 2, rightId: 3 },
  { id: 2, value: 28, x: 170, y: 124, leftId: 4, rightId: 5 },
  { id: 3, value: 74, x: 470, y: 124, leftId: 6, rightId: 7 },
  { id: 4, value: 15, x: 96, y: 208, leftId: 8, rightId: 9 },
  { id: 5, value: 38, x: 244, y: 208, leftId: 10, rightId: 11 },
  { id: 6, value: 65, x: 396, y: 208, leftId: 12, rightId: 13 },
  { id: 7, value: 88, x: 544, y: 208, leftId: 14, rightId: 15 },
  { id: 8, value: 8, x: 58, y: 286 },
  { id: 9, value: 21, x: 134, y: 286 },
  { id: 10, value: 33, x: 208, y: 286 },
  { id: 11, value: 44, x: 280, y: 286 },
  { id: 12, value: 59, x: 360, y: 286 },
  { id: 13, value: 70, x: 432, y: 286 },
  { id: 14, value: 81, x: 506, y: 286 },
  { id: 15, value: 95, x: 582, y: 286 },
];

export const DEFAULT_GRAPH_NODES: GraphNodeData[] = [
  { id: 'A', label: 'A', x: 84, y: 150 },
  { id: 'B', label: 'B', x: 214, y: 64 },
  { id: 'C', label: 'C', x: 214, y: 236 },
  { id: 'D', label: 'D', x: 364, y: 64 },
  { id: 'E', label: 'E', x: 364, y: 162 },
  { id: 'F', label: 'F', x: 364, y: 256 },
  { id: 'G', label: 'G', x: 526, y: 116 },
  { id: 'H', label: 'H', x: 526, y: 224 },
];

export const DEFAULT_GRAPH_EDGES: GraphEdgeData[] = [
  { from: 'A', to: 'B', weight: 4 },
  { from: 'A', to: 'C', weight: 2 },
  { from: 'B', to: 'D', weight: 5 },
  { from: 'B', to: 'E', weight: 3 },
  { from: 'C', to: 'E', weight: 6 },
  { from: 'C', to: 'F', weight: 3 },
  { from: 'D', to: 'G', weight: 4 },
  { from: 'E', to: 'G', weight: 2 },
  { from: 'E', to: 'H', weight: 5 },
  { from: 'F', to: 'H', weight: 4 },
  { from: 'G', to: 'H', weight: 3 },
];

export function generateArrayData(
  size: number,
  preset: ArrayPreset | 'sorted',
  seedOffset = 0
): number[] {
  const clamped = Math.max(5, Math.min(14, size));
  if (preset === 'sorted') {
    const out: number[] = [];
    let current = 6 + (seedOffset % 5);
    for (let i = 0; i < clamped; i++) {
      current += 5 + ((i * 7 + seedOffset * 3) % 7);
      out.push(current);
    }
    return out;
  }

  if (preset === 'reversed') {
    const out: number[] = [];
    for (let i = 0; i < clamped; i++) {
      out.push(92 - i * Math.floor(76 / Math.max(1, clamped - 1)));
    }
    return out;
  }

  if (preset === 'nearly-sorted') {
    const out = generateArrayData(clamped, 'sorted', seedOffset);
    if (clamped >= 4) {
      [out[1], out[2]] = [out[2], out[1]];
      [out[clamped - 2], out[clamped - 3]] = [out[clamped - 3], out[clamped - 2]];
    }
    return out;
  }

  // Deterministic pseudo-random spread for reliable visuals & randomization
  const pool: number[] = [];
  let state = (seedOffset + 17) * 9301 + 49297;
  while (pool.length < clamped) {
    state = (state * 1103515245 + 12345) & 0x7fffffff;
    const candidate = 10 + (state % 85);
    if (!pool.includes(candidate)) {
      pool.push(candidate);
    }
  }
  return pool;
}

export interface GeneratorInput {
  array?: number[];
  target?: number | string;
}

function makeArrayHighlights(len: number, fill: CellHighlight = 'default'): CellHighlight[] {
  return Array.from({ length: len }, () => fill);
}

export function generateSteps(algorithmId: string, input: GeneratorInput = {}): VisualStep[] {
  switch (algorithmId) {
    case 'binary-search':
      return generateBinarySearchSteps(
        input.array ?? DEFAULT_SORTED_ARRAY,
        typeof input.target === 'number' ? input.target : 47
      );
    case 'linear-search':
      return generateLinearSearchSteps(
        input.array ?? DEFAULT_UNSORTED_ARRAY,
        typeof input.target === 'number' ? input.target : 42
      );
    case 'jump-search':
      return generateJumpSearchSteps(
        input.array ?? DEFAULT_SORTED_ARRAY,
        typeof input.target === 'number' ? input.target : 58
      );
    case 'interpolation-search':
      return generateInterpolationSearchSteps(
        input.array ?? DEFAULT_SORTED_ARRAY,
        typeof input.target === 'number' ? input.target : 64
      );
    case 'bst-search':
      return generateBstSearchSteps(typeof input.target === 'number' ? input.target : 65);
    case 'bfs-graph':
      return generateBfsSteps(typeof input.target === 'string' ? input.target : 'G');
    case 'dfs-graph':
      return generateDfsSteps(typeof input.target === 'string' ? input.target : 'G');
    case 'dijkstra-search':
      return generateDijkstraSteps(typeof input.target === 'string' ? input.target : 'G');
    case 'linked-list-search':
      return generateLinkedListSearchSteps(
        input.array ?? DEFAULT_LIST_VALUES,
        typeof input.target === 'number' ? input.target : 39
      );
    case 'hash-table-lookup':
      return generateHashLookupSteps(
        DEFAULT_HASH_KEYS,
        typeof input.target === 'number' ? input.target : 37
      );
    case 'quick-sort':
      return generateQuickSortSteps(input.array ?? DEFAULT_SORT_ARRAY);
    case 'merge-sort':
      return generateMergeSortSteps(input.array ?? DEFAULT_SORT_ARRAY);
    case 'heap-sort':
      return generateHeapSortSteps(input.array ?? DEFAULT_SORT_ARRAY);
    case 'insertion-sort':
      return generateInsertionSortSteps(input.array ?? DEFAULT_SORT_ARRAY);
    case 'bubble-sort':
      return generateBubbleSortSteps(input.array ?? DEFAULT_SORT_ARRAY);
    case 'linked-list-merge-sort':
      return generateLinkedListMergeSortSteps(input.array ?? DEFAULT_LIST_VALUES);
    default:
      return generateBinarySearchSteps(DEFAULT_SORTED_ARRAY, 47);
  }
}

function generateBinarySearchSteps(raw: number[], target: number): VisualStep[] {
  const arr = [...raw].sort((a, b) => a - b);
  const steps: VisualStep[] = [];
  let low = 0;
  let high = arr.length - 1;
  let comparisons = 0;
  let probes = 0;

  const push = (
    line: number,
    explanation: string,
    highlights: CellHighlight[],
    pointers: Array<{ index: number; label: string }>,
    range: [number, number] | undefined,
    outcome: 'running' | 'found' | 'not-found' = 'running'
  ) => {
    steps.push({
      stepIndex: steps.length,
      pseudocodeLine: line,
      explanation,
      metrics: { comparisons, operations: probes, operationLabel: 'Probes' },
      visual: {
        kind: 'array',
        values: [...arr],
        highlights: [...highlights],
        pointers,
        range,
        target,
        outcome,
      },
    });
  };

  push(
    2,
    `Initialize bounds: low = 0 and high = ${high}. Searching sorted array for ${target}.`,
    makeArrayHighlights(arr.length),
    [
      { index: low, label: 'low' },
      { index: high, label: 'high' },
    ],
    [low, high]
  );

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    probes++;
    comparisons++;

    const hl = arr.map((_, idx): CellHighlight => {
      if (idx < low || idx > high) return 'eliminated';
      if (idx === mid) return 'comparing';
      return 'default';
    });

    push(
      4,
      `Probe midpoint index ${mid} (value ${arr[mid]}) inside active interval [${low}..${high}].`,
      hl,
      [
        { index: low, label: 'low' },
        { index: mid, label: 'mid' },
        { index: high, label: 'high' },
      ],
      [low, high]
    );

    if (arr[mid] === target) {
      hl[mid] = 'found';
      push(
        5,
        `Match found! arr[${mid}] equals target ${target} after ${comparisons} comparison${comparisons === 1 ? '' : 's'}.`,
        hl,
        [{ index: mid, label: 'found' }],
        [mid, mid],
        'found'
      );
      return steps;
    }

    if (arr[mid] < target) {
      low = mid + 1;
      const nextHl = arr.map((_, idx): CellHighlight =>
        idx < low || idx > high ? 'eliminated' : 'default'
      );
      push(
        6,
        `${arr[mid]} < ${target}, so discard indices 0..${mid} and advance low to ${low}.`,
        nextHl,
        low <= high
          ? [
              { index: low, label: 'low' },
              { index: high, label: 'high' },
            ]
          : [],
        low <= high ? [low, high] : undefined
      );
    } else {
      high = mid - 1;
      const nextHl = arr.map((_, idx): CellHighlight =>
        idx < low || idx > high ? 'eliminated' : 'default'
      );
      push(
        7,
        `${arr[mid]} > ${target}, so discard indices ${mid}..${arr.length - 1} and move high to ${high}.`,
        nextHl,
        low <= high
          ? [
              { index: low, label: 'low' },
              { index: high, label: 'high' },
            ]
          : [],
        low <= high ? [low, high] : undefined
      );
    }
  }

  push(
    8,
    `Search bounds crossed (low > high). Target ${target} is not present in the array; return -1.`,
    makeArrayHighlights(arr.length, 'eliminated'),
    [],
    undefined,
    'not-found'
  );
  return steps;
}

function generateLinearSearchSteps(arr: number[], target: number): VisualStep[] {
  const steps: VisualStep[] = [];
  let comparisons = 0;

  steps.push({
    stepIndex: 0,
    pseudocodeLine: 2,
    explanation: `Start sequential scan from index 0 looking for target ${target}.`,
    metrics: { comparisons: 0, operations: 0, operationLabel: 'Steps' },
    visual: {
      kind: 'array',
      values: [...arr],
      highlights: makeArrayHighlights(arr.length),
      pointers: [{ index: 0, label: 'i' }],
      target,
      outcome: 'running',
    },
  });

  for (let i = 0; i < arr.length; i++) {
    comparisons++;
    const hl = arr.map((_, idx): CellHighlight => {
      if (idx < i) return 'eliminated';
      if (idx === i) return 'comparing';
      return 'default';
    });

    steps.push({
      stepIndex: steps.length,
      pseudocodeLine: 3,
      explanation: `Check index ${i}: compare arr[${i}] = ${arr[i]} against target ${target}.`,
      metrics: { comparisons, operations: i + 1, operationLabel: 'Steps' },
      visual: {
        kind: 'array',
        values: [...arr],
        highlights: hl,
        pointers: [{ index: i, label: 'i' }],
        target,
        outcome: 'running',
      },
    });

    if (arr[i] === target) {
      const foundHl = [...hl];
      foundHl[i] = 'found';
      steps.push({
        stepIndex: steps.length,
        pseudocodeLine: 4,
        explanation: `Match found at index ${i}! Return ${i}.`,
        metrics: { comparisons, operations: i + 1, operationLabel: 'Steps' },
        visual: {
          kind: 'array',
          values: [...arr],
          highlights: foundHl,
          pointers: [{ index: i, label: 'found' }],
          target,
          outcome: 'found',
        },
      });
      return steps;
    }
  }

  steps.push({
    stepIndex: steps.length,
    pseudocodeLine: 5,
    explanation: `Reached end of array without matching ${target}. Return -1.`,
    metrics: { comparisons, operations: arr.length, operationLabel: 'Steps' },
    visual: {
      kind: 'array',
      values: [...arr],
      highlights: makeArrayHighlights(arr.length, 'eliminated'),
      pointers: [],
      target,
      outcome: 'not-found',
    },
  });
  return steps;
}

function generateJumpSearchSteps(raw: number[], target: number): VisualStep[] {
  const arr = [...raw].sort((a, b) => a - b);
  const n = arr.length;
  const jump = Math.max(1, Math.floor(Math.sqrt(n)));
  const steps: VisualStep[] = [];
  let prev = 0;
  let step = jump;
  let comparisons = 0;
  let hops = 0;

  steps.push({
    stepIndex: 0,
    pseudocodeLine: 2,
    explanation: `Compute optimal block stride √${n} ≈ ${jump}. Jump ahead in blocks of ${jump} to locate the target block for ${target}.`,
    metrics: { comparisons: 0, operations: 0, operationLabel: 'Hops' },
    visual: {
      kind: 'array',
      values: [...arr],
      highlights: makeArrayHighlights(n),
      pointers: [
        { index: 0, label: 'prev' },
        { index: Math.min(step, n) - 1, label: 'block' },
      ],
      range: [0, Math.min(step, n) - 1],
      target,
      outcome: 'running',
    },
  });

  while (arr[Math.min(step, n) - 1] < target) {
    const endIdx = Math.min(step, n) - 1;
    comparisons++;
    hops++;
    const hl = arr.map((_, idx): CellHighlight => {
      if (idx < prev) return 'eliminated';
      if (idx === endIdx) return 'comparing';
      return 'default';
    });
    steps.push({
      stepIndex: steps.length,
      pseudocodeLine: 3,
      explanation: `Block end arr[${endIdx}] = ${arr[endIdx]} < ${target}. Skip entire block [${prev}..${endIdx}].`,
      metrics: { comparisons, operations: hops, operationLabel: 'Hops' },
      visual: {
        kind: 'array',
        values: [...arr],
        highlights: hl,
        pointers: [
          { index: prev, label: 'prev' },
          { index: endIdx, label: 'step' },
        ],
        range: [prev, endIdx],
        target,
        outcome: 'running',
      },
    });

    prev = step;
    step += jump;
    if (prev >= n) {
      steps.push({
        stepIndex: steps.length,
        pseudocodeLine: 5,
        explanation: `Jumped past array end (prev = ${prev} ≥ ${n}). Target ${target} is absent; return -1.`,
        metrics: { comparisons, operations: hops, operationLabel: 'Hops' },
        visual: {
          kind: 'array',
          values: [...arr],
          highlights: makeArrayHighlights(n, 'eliminated'),
          pointers: [],
          target,
          outcome: 'not-found',
        },
      });
      return steps;
    }
  }

  const limit = Math.min(step, n);
  comparisons++;
  steps.push({
    stepIndex: steps.length,
    pseudocodeLine: 6,
    explanation: `Block end arr[${limit - 1}] = ${arr[limit - 1]} ≥ ${target}. Begin linear scan inside block [${prev}..${limit - 1}].`,
    metrics: { comparisons, operations: hops, operationLabel: 'Hops' },
    visual: {
      kind: 'array',
      values: [...arr],
      highlights: arr.map((_, idx): CellHighlight =>
        idx < prev || idx >= limit ? 'eliminated' : idx === prev ? 'active' : 'default'
      ),
      pointers: [
        { index: prev, label: 'prev' },
        { index: limit - 1, label: 'limit' },
      ],
      range: [prev, limit - 1],
      target,
      outcome: 'running',
    },
  });

  while (arr[prev] < target) {
    comparisons++;
    hops++;
    steps.push({
      stepIndex: steps.length,
      pseudocodeLine: 7,
      explanation: `arr[${prev}] = ${arr[prev]} < ${target}. Advance prev to ${prev + 1}.`,
      metrics: { comparisons, operations: hops, operationLabel: 'Hops' },
      visual: {
        kind: 'array',
        values: [...arr],
        highlights: arr.map((_, idx): CellHighlight =>
          idx < prev || idx >= limit ? 'eliminated' : idx === prev ? 'comparing' : 'default'
        ),
        pointers: [{ index: prev, label: 'prev' }],
        range: [prev, limit - 1],
        target,
        outcome: 'running',
      },
    });
    prev++;
    if (prev === limit) {
      steps.push({
        stepIndex: steps.length,
        pseudocodeLine: 8,
        explanation: `Reached block boundary ${limit} without finding ${target}. Return -1.`,
        metrics: { comparisons, operations: hops, operationLabel: 'Hops' },
        visual: {
          kind: 'array',
          values: [...arr],
          highlights: makeArrayHighlights(n, 'eliminated'),
          pointers: [],
          target,
          outcome: 'not-found',
        },
      });
      return steps;
    }
  }

  comparisons++;
  if (arr[prev] === target) {
    steps.push({
      stepIndex: steps.length,
      pseudocodeLine: 9,
      explanation: `Match found! arr[${prev}] equals ${target}. Return ${prev}.`,
      metrics: { comparisons, operations: hops, operationLabel: 'Hops' },
      visual: {
        kind: 'array',
        values: [...arr],
        highlights: arr.map((_, idx): CellHighlight => (idx === prev ? 'found' : 'eliminated')),
        pointers: [{ index: prev, label: 'found' }],
        range: [prev, prev],
        target,
        outcome: 'found',
      },
    });
  } else {
    steps.push({
      stepIndex: steps.length,
      pseudocodeLine: 9,
      explanation: `arr[${prev}] = ${arr[prev]} ≠ ${target}. Target is not in the array; return -1.`,
      metrics: { comparisons, operations: hops, operationLabel: 'Hops' },
      visual: {
        kind: 'array',
        values: [...arr],
        highlights: makeArrayHighlights(n, 'eliminated'),
        pointers: [],
        target,
        outcome: 'not-found',
      },
    });
  }

  return steps;
}

function generateInterpolationSearchSteps(raw: number[], target: number): VisualStep[] {
  const arr = [...raw].sort((a, b) => a - b);
  const steps: VisualStep[] = [];
  let low = 0;
  let high = arr.length - 1;
  let comparisons = 0;
  let probes = 0;

  steps.push({
    stepIndex: 0,
    pseudocodeLine: 2,
    explanation: `Initialize low = 0 (${arr[0]}) and high = ${high} (${arr[high]}). Estimate probe index proportionally for ${target}.`,
    metrics: { comparisons: 0, operations: 0, operationLabel: 'Probes' },
    visual: {
      kind: 'array',
      values: [...arr],
      highlights: makeArrayHighlights(arr.length),
      pointers: [
        { index: low, label: 'low' },
        { index: high, label: 'high' },
      ],
      range: [low, high],
      target,
      outcome: 'running',
    },
  });

  while (low <= high && target >= arr[low] && target <= arr[high]) {
    if (arr[low] === arr[high]) {
      comparisons++;
      if (arr[low] === target) {
        steps.push({
          stepIndex: steps.length,
          pseudocodeLine: 5,
          explanation: `Uniform flat range matches target ${target} at index ${low}.`,
          metrics: { comparisons, operations: ++probes, operationLabel: 'Probes' },
          visual: {
            kind: 'array',
            values: [...arr],
            highlights: arr.map((_, i) => (i === low ? 'found' : 'eliminated')),
            pointers: [{ index: low, label: 'found' }],
            target,
            outcome: 'found',
          },
        });
        return steps;
      }
      break;
    }

    const pos =
      low +
      Math.floor(((target - arr[low]) * (high - low)) / (arr[high] - arr[low]));
    probes++;
    comparisons++;

    const hl = arr.map((_, idx): CellHighlight => {
      if (idx < low || idx > high) return 'eliminated';
      if (idx === pos) return 'comparing';
      return 'default';
    });

    steps.push({
      stepIndex: steps.length,
      pseudocodeLine: 4,
      explanation: `Interpolated probe pos = ${pos} (value ${arr[pos]}) based on value ratio within [${arr[low]}..${arr[high]}].`,
      metrics: { comparisons, operations: probes, operationLabel: 'Probes' },
      visual: {
        kind: 'array',
        values: [...arr],
        highlights: hl,
        pointers: [
          { index: low, label: 'low' },
          { index: pos, label: 'pos' },
          { index: high, label: 'high' },
        ],
        range: [low, high],
        target,
        outcome: 'running',
      },
    });

    if (arr[pos] === target) {
      hl[pos] = 'found';
      steps.push({
        stepIndex: steps.length,
        pseudocodeLine: 5,
        explanation: `Match found! arr[${pos}] == ${target} in just ${probes} probe${probes === 1 ? '' : 's'}.`,
        metrics: { comparisons, operations: probes, operationLabel: 'Probes' },
        visual: {
          kind: 'array',
          values: [...arr],
          highlights: hl,
          pointers: [{ index: pos, label: 'found' }],
          range: [pos, pos],
          target,
          outcome: 'found',
        },
      });
      return steps;
    }

    if (arr[pos] < target) {
      low = pos + 1;
      steps.push({
        stepIndex: steps.length,
        pseudocodeLine: 6,
        explanation: `${arr[pos]} < ${target}; raise low to ${low}.`,
        metrics: { comparisons, operations: probes, operationLabel: 'Probes' },
        visual: {
          kind: 'array',
          values: [...arr],
          highlights: arr.map((_, idx) => (idx < low || idx > high ? 'eliminated' : 'default')),
          pointers:
            low <= high
              ? [
                  { index: low, label: 'low' },
                  { index: high, label: 'high' },
                ]
              : [],
          range: low <= high ? [low, high] : undefined,
          target,
          outcome: 'running',
        },
      });
    } else {
      high = pos - 1;
      steps.push({
        stepIndex: steps.length,
        pseudocodeLine: 7,
        explanation: `${arr[pos]} > ${target}; lower high to ${high}.`,
        metrics: { comparisons, operations: probes, operationLabel: 'Probes' },
        visual: {
          kind: 'array',
          values: [...arr],
          highlights: arr.map((_, idx) => (idx < low || idx > high ? 'eliminated' : 'default')),
          pointers:
            low <= high
              ? [
                  { index: low, label: 'low' },
                  { index: high, label: 'high' },
                ]
              : [],
          range: low <= high ? [low, high] : undefined,
          target,
          outcome: 'running',
        },
      });
    }
  }

  steps.push({
    stepIndex: steps.length,
    pseudocodeLine: 8,
    explanation: `Target ${target} lies outside the remaining value bounds; return -1.`,
    metrics: { comparisons, operations: probes, operationLabel: 'Probes' },
    visual: {
      kind: 'array',
      values: [...arr],
      highlights: makeArrayHighlights(arr.length, 'eliminated'),
      pointers: [],
      target,
      outcome: 'not-found',
    },
  });
  return steps;
}

function collectSubtreeIds(nodes: TreeNodeData[], startId?: number): number[] {
  if (!startId) return [];
  const map = new Map(nodes.map((n) => [n.id, n]));
  const ids: number[] = [];
  const stack = [startId];
  while (stack.length > 0) {
    const id = stack.pop()!;
    ids.push(id);
    const node = map.get(id);
    if (node?.leftId) stack.push(node.leftId);
    if (node?.rightId) stack.push(node.rightId);
  }
  return ids;
}

function generateBstSearchSteps(target: number): VisualStep[] {
  const nodes = DEFAULT_BST_NODES;
  const map = new Map(nodes.map((n) => [n.id, n]));
  const steps: VisualStep[] = [];
  const states: Record<number, CellHighlight> = {};
  for (const n of nodes) states[n.id] = 'default';

  let currId: number | undefined = 1;
  let prevId: number | undefined = undefined;
  const visitedPath: number[] = [];
  let comparisons = 0;
  let depth = 0;

  steps.push({
    stepIndex: 0,
    pseudocodeLine: 2,
    explanation: `Start at the root node (value 50) searching for target ${target}.`,
    metrics: { comparisons: 0, operations: 0, operationLabel: 'Tree Depth' },
    visual: {
      kind: 'tree',
      nodes,
      nodeStates: { ...states, 1: 'active' },
      visitedPath: [],
      target,
      outcome: 'running',
    },
  });

  while (currId !== undefined) {
    const node: TreeNodeData = map.get(currId)!;
    comparisons++;
    depth++;
    visitedPath.push(node.id);
    states[node.id] = 'comparing';

    steps.push({
      stepIndex: steps.length,
      pseudocodeLine: 4,
      explanation: `Compare target ${target} with node ${node.value}.`,
      metrics: { comparisons, operations: depth, operationLabel: 'Tree Depth' },
      visual: {
        kind: 'tree',
        nodes,
        nodeStates: { ...states },
        activeEdge: prevId ? [prevId, node.id] : undefined,
        visitedPath: [...visitedPath],
        target,
        outcome: 'running',
      },
    });

    if (target === node.value) {
      states[node.id] = 'found';
      steps.push({
        stepIndex: steps.length,
        pseudocodeLine: 4,
        explanation: `Found target ${target} at depth ${depth - 1} in ${comparisons} comparisons!`,
        metrics: { comparisons, operations: depth, operationLabel: 'Tree Depth' },
        visual: {
          kind: 'tree',
          nodes,
          nodeStates: { ...states },
          activeEdge: prevId ? [prevId, node.id] : undefined,
          visitedPath: [...visitedPath],
          target,
          outcome: 'found',
        },
      });
      return steps;
    }

    states[node.id] = 'active';
    prevId = node.id;

    if (target < node.value) {
      for (const pruned of collectSubtreeIds(nodes, node.rightId)) {
        states[pruned] = 'eliminated';
      }
      currId = node.leftId;
      steps.push({
        stepIndex: steps.length,
        pseudocodeLine: 5,
        explanation: `${target} < ${node.value}: prune right subtree and descend to ${currId ? `left child (${map.get(currId)!.value})` : 'null'}.`,
        metrics: { comparisons, operations: depth, operationLabel: 'Tree Depth' },
        visual: {
          kind: 'tree',
          nodes,
          nodeStates: { ...states },
          activeEdge: currId ? [node.id, currId] : undefined,
          visitedPath: [...visitedPath],
          target,
          outcome: 'running',
        },
      });
    } else {
      for (const pruned of collectSubtreeIds(nodes, node.leftId)) {
        states[pruned] = 'eliminated';
      }
      currId = node.rightId;
      steps.push({
        stepIndex: steps.length,
        pseudocodeLine: 6,
        explanation: `${target} > ${node.value}: prune left subtree and descend to ${currId ? `right child (${map.get(currId)!.value})` : 'null'}.`,
        metrics: { comparisons, operations: depth, operationLabel: 'Tree Depth' },
        visual: {
          kind: 'tree',
          nodes,
          nodeStates: { ...states },
          activeEdge: currId ? [node.id, currId] : undefined,
          visitedPath: [...visitedPath],
          target,
          outcome: 'running',
        },
      });
    }
  }

  steps.push({
    stepIndex: steps.length,
    pseudocodeLine: 7,
    explanation: `Reached a null child pointer. Target ${target} does not exist in this BST.`,
    metrics: { comparisons, operations: depth, operationLabel: 'Tree Depth' },
    visual: {
      kind: 'tree',
      nodes,
      nodeStates: { ...states },
      visitedPath: [...visitedPath],
      target,
      outcome: 'not-found',
    },
  });
  return steps;
}

function buildAdjacency(): Record<string, Array<{ to: string; weight: number }>> {
  const adj: Record<string, Array<{ to: string; weight: number }>> = {};
  for (const n of DEFAULT_GRAPH_NODES) adj[n.id] = [];
  for (const e of DEFAULT_GRAPH_EDGES) {
    adj[e.from].push({ to: e.to, weight: e.weight ?? 1 });
    adj[e.to].push({ to: e.from, weight: e.weight ?? 1 });
  }
  return adj;
}

function reconstructEdges(parent: Record<string, string | null>, target: string): Array<[string, string]> {
  const edges: Array<[string, string]> = [];
  let curr: string | null = target;
  while (curr && parent[curr]) {
    edges.push([parent[curr]!, curr]);
    curr = parent[curr];
  }
  return edges.reverse();
}

function generateBfsSteps(target: string): VisualStep[] {
  const adj = buildAdjacency();
  const steps: VisualStep[] = [];
  const start = 'A';
  const queue: string[] = [start];
  const visited = new Set<string>([start]);
  const parent: Record<string, string | null> = { [start]: null };
  const states: Record<string, CellHighlight> = {};
  for (const n of DEFAULT_GRAPH_NODES) states[n.id] = 'default';
  states[start] = 'frontier';

  let comparisons = 0;
  let edgeChecks = 0;

  steps.push({
    stepIndex: 0,
    pseudocodeLine: 2,
    explanation: `Initialize FIFO queue with source vertex ${start} and mark it visited. Target: ${target}.`,
    metrics: { comparisons, operations: edgeChecks, operationLabel: 'Edges Checked' },
    visual: {
      kind: 'graph',
      nodes: DEFAULT_GRAPH_NODES,
      edges: DEFAULT_GRAPH_EDGES,
      weighted: false,
      nodeStates: { ...states },
      pathEdges: [],
      frontierLabel: 'Queue (FIFO)',
      frontierItems: [...queue],
      startNode: start,
      targetNode: target,
      outcome: 'running',
    },
  });

  while (queue.length > 0) {
    const u = queue.shift()!;
    comparisons++;
    states[u] = 'comparing';

    steps.push({
      stepIndex: steps.length,
      pseudocodeLine: 4,
      explanation: `Dequeue vertex ${u} from the front of the queue and test if ${u} == ${target}.`,
      metrics: { comparisons, operations: edgeChecks, operationLabel: 'Edges Checked' },
      visual: {
        kind: 'graph',
        nodes: DEFAULT_GRAPH_NODES,
        edges: DEFAULT_GRAPH_EDGES,
        weighted: false,
        nodeStates: { ...states },
        pathEdges: [],
        frontierLabel: 'Queue (FIFO)',
        frontierItems: [...queue],
        startNode: start,
        targetNode: target,
        outcome: 'running',
      },
    });

    if (u === target) {
      const pathEdges = reconstructEdges(parent, target);
      for (const [a, b] of pathEdges) {
        states[a] = 'found';
        states[b] = 'found';
      }
      states[target] = 'found';
      steps.push({
        stepIndex: steps.length,
        pseudocodeLine: 5,
        explanation: `Reached target ${target}! Shortest unweighted path has ${pathEdges.length} hop${pathEdges.length === 1 ? '' : 's'}.`,
        metrics: { comparisons, operations: edgeChecks, operationLabel: 'Edges Checked' },
        visual: {
          kind: 'graph',
          nodes: DEFAULT_GRAPH_NODES,
          edges: DEFAULT_GRAPH_EDGES,
          weighted: false,
          nodeStates: { ...states },
          pathEdges,
          frontierLabel: 'Queue (FIFO)',
          frontierItems: [...queue],
          startNode: start,
          targetNode: target,
          outcome: 'found',
        },
      });
      return steps;
    }

    for (const { to: v } of adj[u]) {
      edgeChecks++;
      if (!visited.has(v)) {
        visited.add(v);
        parent[v] = u;
        queue.push(v);
        states[v] = 'frontier';
        steps.push({
          stepIndex: steps.length,
          pseudocodeLine: 8,
          explanation: `Discover unvisited neighbor ${v} via edge ${u}–${v}; enqueue ${v}.`,
          metrics: { comparisons, operations: edgeChecks, operationLabel: 'Edges Checked' },
          visual: {
            kind: 'graph',
            nodes: DEFAULT_GRAPH_NODES,
            edges: DEFAULT_GRAPH_EDGES,
            weighted: false,
            nodeStates: { ...states },
            activeEdge: [u, v],
            pathEdges: [],
            frontierLabel: 'Queue (FIFO)',
            frontierItems: [...queue],
            startNode: start,
            targetNode: target,
            outcome: 'running',
          },
        });
      }
    }

    states[u] = 'eliminated';
  }

  steps.push({
    stepIndex: steps.length,
    pseudocodeLine: 9,
    explanation: `Queue exhausted without finding vertex ${target}.`,
    metrics: { comparisons, operations: edgeChecks, operationLabel: 'Edges Checked' },
    visual: {
      kind: 'graph',
      nodes: DEFAULT_GRAPH_NODES,
      edges: DEFAULT_GRAPH_EDGES,
      weighted: false,
      nodeStates: { ...states },
      pathEdges: [],
      frontierLabel: 'Queue (FIFO)',
      frontierItems: [],
      startNode: start,
      targetNode: target,
      outcome: 'not-found',
    },
  });
  return steps;
}

function generateDfsSteps(target: string): VisualStep[] {
  const adj = buildAdjacency();
  const steps: VisualStep[] = [];
  const start = 'A';
  const stack: string[] = [start];
  const visited = new Set<string>();
  const parent: Record<string, string | null> = { [start]: null };
  const states: Record<string, CellHighlight> = {};
  for (const n of DEFAULT_GRAPH_NODES) states[n.id] = 'default';
  states[start] = 'frontier';

  let comparisons = 0;
  let edgeChecks = 0;

  steps.push({
    stepIndex: 0,
    pseudocodeLine: 2,
    explanation: `Push source vertex ${start} onto the LIFO stack. Searching depth-first for ${target}.`,
    metrics: { comparisons, operations: edgeChecks, operationLabel: 'Edges Checked' },
    visual: {
      kind: 'graph',
      nodes: DEFAULT_GRAPH_NODES,
      edges: DEFAULT_GRAPH_EDGES,
      weighted: false,
      nodeStates: { ...states },
      pathEdges: [],
      frontierLabel: 'Stack (LIFO, top → right)',
      frontierItems: [...stack],
      startNode: start,
      targetNode: target,
      outcome: 'running',
    },
  });

  while (stack.length > 0) {
    const u = stack.pop()!;
    if (visited.has(u)) continue;
    visited.add(u);
    comparisons++;
    states[u] = 'comparing';

    steps.push({
      stepIndex: steps.length,
      pseudocodeLine: 6,
      explanation: `Pop ${u} from top of stack, mark visited, and compare against target ${target}.`,
      metrics: { comparisons, operations: edgeChecks, operationLabel: 'Edges Checked' },
      visual: {
        kind: 'graph',
        nodes: DEFAULT_GRAPH_NODES,
        edges: DEFAULT_GRAPH_EDGES,
        weighted: false,
        nodeStates: { ...states },
        activeEdge: parent[u] ? [parent[u]!, u] : undefined,
        pathEdges: [],
        frontierLabel: 'Stack (LIFO, top → right)',
        frontierItems: [...stack],
        startNode: start,
        targetNode: target,
        outcome: 'running',
      },
    });

    if (u === target) {
      const pathEdges = reconstructEdges(parent, target);
      for (const [a, b] of pathEdges) {
        states[a] = 'found';
        states[b] = 'found';
      }
      states[target] = 'found';
      steps.push({
        stepIndex: steps.length,
        pseudocodeLine: 7,
        explanation: `Found target ${target} via depth-first traversal!`,
        metrics: { comparisons, operations: edgeChecks, operationLabel: 'Edges Checked' },
        visual: {
          kind: 'graph',
          nodes: DEFAULT_GRAPH_NODES,
          edges: DEFAULT_GRAPH_EDGES,
          weighted: false,
          nodeStates: { ...states },
          pathEdges,
          frontierLabel: 'Stack (LIFO, top → right)',
          frontierItems: [...stack],
          startNode: start,
          targetNode: target,
          outcome: 'found',
        },
      });
      return steps;
    }

    const neighbors = [...adj[u]].reverse();
    for (const { to: v } of neighbors) {
      edgeChecks++;
      if (!visited.has(v)) {
        if (!(v in parent)) parent[v] = u;
        stack.push(v);
        states[v] = 'frontier';
        steps.push({
          stepIndex: steps.length,
          pseudocodeLine: 9,
          explanation: `Push unvisited neighbor ${v} onto stack from ${u}.`,
          metrics: { comparisons, operations: edgeChecks, operationLabel: 'Edges Checked' },
          visual: {
            kind: 'graph',
            nodes: DEFAULT_GRAPH_NODES,
            edges: DEFAULT_GRAPH_EDGES,
            weighted: false,
            nodeStates: { ...states },
            activeEdge: [u, v],
            pathEdges: [],
            frontierLabel: 'Stack (LIFO, top → right)',
            frontierItems: [...stack],
            startNode: start,
            targetNode: target,
            outcome: 'running',
          },
        });
      }
    }

    states[u] = 'eliminated';
  }

  steps.push({
    stepIndex: steps.length,
    pseudocodeLine: 7,
    explanation: `Stack is empty; target vertex ${target} is unreachable.`,
    metrics: { comparisons, operations: edgeChecks, operationLabel: 'Edges Checked' },
    visual: {
      kind: 'graph',
      nodes: DEFAULT_GRAPH_NODES,
      edges: DEFAULT_GRAPH_EDGES,
      weighted: false,
      nodeStates: { ...states },
      pathEdges: [],
      frontierLabel: 'Stack (LIFO, top → right)',
      frontierItems: [],
      startNode: start,
      targetNode: target,
      outcome: 'not-found',
    },
  });
  return steps;
}

function generateDijkstraSteps(target: string): VisualStep[] {
  const adj = buildAdjacency();
  const steps: VisualStep[] = [];
  const start = 'A';
  const dist: Record<string, number | null> = {};
  const parent: Record<string, string | null> = { [start]: null };
  const settled = new Set<string>();
  const states: Record<string, CellHighlight> = {};

  for (const n of DEFAULT_GRAPH_NODES) {
    dist[n.id] = null;
    states[n.id] = 'default';
  }
  dist[start] = 0;
  states[start] = 'frontier';

  let pq: Array<{ node: string; d: number }> = [{ node: start, d: 0 }];
  let comparisons = 0;
  let relaxations = 0;

  const formatPq = () =>
    [...pq]
      .sort((a, b) => a.d - b.d)
      .map((item) => `${item.node}:${item.d}`);

  steps.push({
    stepIndex: 0,
    pseudocodeLine: 2,
    explanation: `Set dist[${start}] = 0 and all other vertices to ∞. Push (${start}, 0) into min-priority queue.`,
    metrics: { comparisons, operations: relaxations, operationLabel: 'Relaxations' },
    visual: {
      kind: 'graph',
      nodes: DEFAULT_GRAPH_NODES,
      edges: DEFAULT_GRAPH_EDGES,
      weighted: true,
      nodeStates: { ...states },
      pathEdges: [],
      frontierLabel: 'Min-Priority Queue',
      frontierItems: formatPq(),
      distances: { ...dist },
      startNode: start,
      targetNode: target,
      outcome: 'running',
    },
  });

  while (pq.length > 0) {
    pq.sort((a, b) => a.d - b.d);
    const { node: u, d } = pq.shift()!;
    if (settled.has(u)) continue;
    settled.add(u);
    comparisons++;
    states[u] = 'comparing';

    steps.push({
      stepIndex: steps.length,
      pseudocodeLine: 4,
      explanation: `Extract minimum-distance vertex ${u} (dist = ${d}) from priority queue.`,
      metrics: { comparisons, operations: relaxations, operationLabel: 'Relaxations' },
      visual: {
        kind: 'graph',
        nodes: DEFAULT_GRAPH_NODES,
        edges: DEFAULT_GRAPH_EDGES,
        weighted: true,
        nodeStates: { ...states },
        pathEdges: [],
        frontierLabel: 'Min-Priority Queue',
        frontierItems: formatPq(),
        distances: { ...dist },
        startNode: start,
        targetNode: target,
        outcome: 'running',
      },
    });

    if (u === target) {
      const pathEdges = reconstructEdges(parent, target);
      for (const [a, b] of pathEdges) {
        states[a] = 'found';
        states[b] = 'found';
      }
      states[target] = 'found';
      steps.push({
        stepIndex: steps.length,
        pseudocodeLine: 5,
        explanation: `Settled target ${target} with optimal shortest path cost ${d}!`,
        metrics: { comparisons, operations: relaxations, operationLabel: 'Relaxations' },
        visual: {
          kind: 'graph',
          nodes: DEFAULT_GRAPH_NODES,
          edges: DEFAULT_GRAPH_EDGES,
          weighted: true,
          nodeStates: { ...states },
          pathEdges,
          frontierLabel: 'Min-Priority Queue',
          frontierItems: formatPq(),
          distances: { ...dist },
          startNode: start,
          targetNode: target,
          outcome: 'found',
        },
      });
      return steps;
    }

    for (const { to: v, weight } of adj[u]) {
      if (settled.has(v)) continue;
      const cand = d + weight;
      const cur = dist[v];
      if (cur === null || cand < cur) {
        dist[v] = cand;
        parent[v] = u;
        pq.push({ node: v, d: cand });
        relaxations++;
        states[v] = 'frontier';
        steps.push({
          stepIndex: steps.length,
          pseudocodeLine: 8,
          explanation: `Relax edge ${u}→${v} (weight ${weight}): update dist[${v}] from ${cur ?? '∞'} to ${cand}.`,
          metrics: { comparisons, operations: relaxations, operationLabel: 'Relaxations' },
          visual: {
            kind: 'graph',
            nodes: DEFAULT_GRAPH_NODES,
            edges: DEFAULT_GRAPH_EDGES,
            weighted: true,
            nodeStates: { ...states },
            activeEdge: [u, v],
            pathEdges: [],
            frontierLabel: 'Min-Priority Queue',
            frontierItems: formatPq(),
            distances: { ...dist },
            startNode: start,
            targetNode: target,
            outcome: 'running',
          },
        });
      }
    }

    states[u] = 'eliminated';
  }

  steps.push({
    stepIndex: steps.length,
    pseudocodeLine: 5,
    explanation: `Priority queue empty; vertex ${target} could not be reached.`,
    metrics: { comparisons, operations: relaxations, operationLabel: 'Relaxations' },
    visual: {
      kind: 'graph',
      nodes: DEFAULT_GRAPH_NODES,
      edges: DEFAULT_GRAPH_EDGES,
      weighted: true,
      nodeStates: { ...states },
      pathEdges: [],
      frontierLabel: 'Min-Priority Queue',
      frontierItems: [],
      distances: { ...dist },
      startNode: start,
      targetNode: target,
      outcome: 'not-found',
    },
  });
  return steps;
}

function generateLinkedListSearchSteps(values: number[], target: number): VisualStep[] {
  const steps: VisualStep[] = [];
  let comparisons = 0;

  const makeNodes = (activeIdx: number | null, foundIdx: number | null): LinkedListNodeData[] =>
    values.map((v, i) => {
      let state: CellHighlight = 'default';
      if (foundIdx === i) state = 'found';
      else if (activeIdx !== null && i < activeIdx) state = 'eliminated';
      else if (activeIdx === i) state = 'comparing';

      const pointerLabels: string[] = [];
      if (i === 0) pointerLabels.push('head');
      if (activeIdx === i) pointerLabels.push('curr');
      if (foundIdx === i) pointerLabels.push('found');

      return { id: `node-${i}`, value: v, state, pointerLabels };
    });

  steps.push({
    stepIndex: 0,
    pseudocodeLine: 2,
    explanation: `Set curr = head (value ${values[0]}) and index = 0. Target key: ${target}.`,
    metrics: { comparisons: 0, operations: 0, operationLabel: 'Pointer Hops' },
    visual: {
      kind: 'linked-list',
      nodes: makeNodes(0, null),
      target,
      outcome: 'running',
    },
  });

  for (let i = 0; i < values.length; i++) {
    comparisons++;
    steps.push({
      stepIndex: steps.length,
      pseudocodeLine: 4,
      explanation: `Dereference curr at node ${i}: compare ${values[i]} == ${target}.`,
      metrics: { comparisons, operations: i, operationLabel: 'Pointer Hops' },
      visual: {
        kind: 'linked-list',
        nodes: makeNodes(i, null),
        target,
        outcome: 'running',
      },
    });

    if (values[i] === target) {
      steps.push({
        stepIndex: steps.length,
        pseudocodeLine: 4,
        explanation: `Found target ${target} at node index ${i} after ${i} pointer hops!`,
        metrics: { comparisons, operations: i, operationLabel: 'Pointer Hops' },
        visual: {
          kind: 'linked-list',
          nodes: makeNodes(null, i),
          target,
          outcome: 'found',
        },
      });
      return steps;
    }

    if (i + 1 < values.length) {
      steps.push({
        stepIndex: steps.length,
        pseudocodeLine: 5,
        explanation: `${values[i]} ≠ ${target}. Follow curr = curr.next to node ${i + 1} (${values[i + 1]}).`,
        metrics: { comparisons, operations: i + 1, operationLabel: 'Pointer Hops' },
        visual: {
          kind: 'linked-list',
          nodes: makeNodes(i + 1, null),
          target,
          outcome: 'running',
        },
      });
    }
  }

  steps.push({
    stepIndex: steps.length,
    pseudocodeLine: 6,
    explanation: `Reached null tail pointer. Target ${target} is not in the linked list; return -1.`,
    metrics: { comparisons, operations: values.length, operationLabel: 'Pointer Hops' },
    visual: {
      kind: 'linked-list',
      nodes: values.map((v, i) => ({
        id: `node-${i}`,
        value: v,
        state: 'eliminated',
        pointerLabels: i === 0 ? ['head'] : [],
      })),
      target,
      outcome: 'not-found',
    },
  });
  return steps;
}

function generateHashLookupSteps(keys: number[], target: number): VisualStep[] {
  const bucketCount = 7;
  const baseBuckets: number[][] = Array.from({ length: bucketCount }, () => []);
  for (const k of keys) {
    baseBuckets[((k % bucketCount) + bucketCount) % bucketCount].push(k);
  }

  const targetBucket = ((target % bucketCount) + bucketCount) % bucketCount;
  const formula = `h(${target}) = ${target} mod ${bucketCount} = ${targetBucket}`;
  const steps: VisualStep[] = [];
  let comparisons = 0;

  const snapshotBuckets = (
    activeBucket: number | null,
    comparingChainIdx: number | null,
    foundChainIdx: number | null
  ): HashBucketEntry[][] =>
    baseBuckets.map((chain, bIdx) =>
      chain.map((k, cIdx): HashBucketEntry => {
        if (bIdx !== activeBucket) {
          return { key: k, state: activeBucket === null ? 'default' : 'eliminated' };
        }
        if (foundChainIdx === cIdx) return { key: k, state: 'found' };
        if (comparingChainIdx !== null && cIdx < comparingChainIdx) {
          return { key: k, state: 'eliminated' };
        }
        if (comparingChainIdx === cIdx) return { key: k, state: 'comparing' };
        return { key: k, state: 'default' };
      })
    );

  steps.push({
    stepIndex: 0,
    pseudocodeLine: 2,
    explanation: `Compute hash index: ${formula}. Jump directly to bucket ${targetBucket} in O(1).`,
    metrics: { comparisons: 0, operations: 1, operationLabel: 'Hash Ops' },
    visual: {
      kind: 'hash-table',
      bucketCount,
      buckets: snapshotBuckets(targetBucket, null, null),
      activeBucket: targetBucket,
      hashFormula: formula,
      target,
      outcome: 'running',
    },
  });

  const chain = baseBuckets[targetBucket];
  if (chain.length === 0) {
    steps.push({
      stepIndex: steps.length,
      pseudocodeLine: 7,
      explanation: `Bucket ${targetBucket} is empty. Target key ${target} is absent; return null.`,
      metrics: { comparisons, operations: 1, operationLabel: 'Hash Ops' },
      visual: {
        kind: 'hash-table',
        bucketCount,
        buckets: snapshotBuckets(targetBucket, null, null),
        activeBucket: targetBucket,
        hashFormula: formula,
        target,
        outcome: 'not-found',
      },
    });
    return steps;
  }

  for (let i = 0; i < chain.length; i++) {
    comparisons++;
    steps.push({
      stepIndex: steps.length,
      pseudocodeLine: 5,
      explanation: `Inspect chain node ${i} in bucket ${targetBucket}: compare key ${chain[i]} == ${target}.`,
      metrics: { comparisons, operations: 1 + i, operationLabel: 'Hash Ops' },
      visual: {
        kind: 'hash-table',
        bucketCount,
        buckets: snapshotBuckets(targetBucket, i, null),
        activeBucket: targetBucket,
        hashFormula: formula,
        target,
        outcome: 'running',
      },
    });

    if (chain[i] === target) {
      steps.push({
        stepIndex: steps.length,
        pseudocodeLine: 5,
        explanation: `Match found in bucket ${targetBucket} at chain position ${i} after ${comparisons} comparison${comparisons === 1 ? '' : 's'}!`,
        metrics: { comparisons, operations: 1 + i, operationLabel: 'Hash Ops' },
        visual: {
          kind: 'hash-table',
          bucketCount,
          buckets: snapshotBuckets(targetBucket, null, i),
          activeBucket: targetBucket,
          hashFormula: formula,
          target,
          outcome: 'found',
        },
      });
      return steps;
    }
  }

  steps.push({
    stepIndex: steps.length,
    pseudocodeLine: 7,
    explanation: `Reached end of collision chain in bucket ${targetBucket}. Key ${target} is not in the table.`,
    metrics: { comparisons, operations: 1 + chain.length, operationLabel: 'Hash Ops' },
    visual: {
      kind: 'hash-table',
      bucketCount,
      buckets: snapshotBuckets(targetBucket, chain.length, null),
      activeBucket: targetBucket,
      hashFormula: formula,
      target,
      outcome: 'not-found',
    },
  });
  return steps;
}

function generateQuickSortSteps(raw: number[]): VisualStep[] {
  const arr = [...raw];
  const steps: VisualStep[] = [];
  const fixed = new Set<number>();
  let comparisons = 0;
  let swaps = 0;

  const snapshot = (
    line: number,
    explanation: string,
    custom: Partial<Record<number, CellHighlight>>,
    pointers: Array<{ index: number; label: string }>,
    range?: [number, number],
    outcome: 'running' | 'sorted' = 'running'
  ) => {
    const hl = arr.map((_, idx): CellHighlight => {
      if (custom[idx]) return custom[idx]!;
      if (fixed.has(idx)) return 'sorted';
      return 'default';
    });
    steps.push({
      stepIndex: steps.length,
      pseudocodeLine: line,
      explanation,
      metrics: { comparisons, operations: swaps, operationLabel: 'Swaps' },
      visual: {
        kind: 'array',
        values: [...arr],
        highlights: hl,
        pointers,
        range,
        outcome,
      },
    });
  };

  snapshot(1, `Begin Quick Sort on ${arr.length} elements.`, {}, []);

  const partition = (low: number, high: number): number => {
    const pivot = arr[high];
    let i = low - 1;

    snapshot(
      7,
      `Partition [${low}..${high}]: choose pivot arr[${high}] = ${pivot}.`,
      { [high]: 'pivot' },
      [
        { index: low, label: 'low' },
        { index: high, label: 'pivot' },
      ],
      [low, high]
    );

    for (let j = low; j < high; j++) {
      comparisons++;
      const ptrs = [
        { index: j, label: 'j' },
        { index: high, label: 'pivot' },
      ];
      if (i >= low) ptrs.unshift({ index: i, label: 'i' });

      snapshot(
        9,
        `Compare arr[${j}] = ${arr[j]} ≤ pivot ${pivot}.`,
        { [j]: 'comparing', [high]: 'pivot' },
        ptrs,
        [low, high]
      );

      if (arr[j] <= pivot) {
        i++;
        if (i !== j) {
          [arr[i], arr[j]] = [arr[j], arr[i]];
          swaps++;
          snapshot(
            9,
            `Swap arr[${i}] (${arr[i]}) and arr[${j}] (${arr[j]}) into the ≤ pivot zone.`,
            { [i]: 'swapping', [j]: 'swapping', [high]: 'pivot' },
            [
              { index: i, label: 'i' },
              { index: j, label: 'j' },
              { index: high, label: 'pivot' },
            ],
            [low, high]
          );
        }
      }
    }

    const pivotPos = i + 1;
    if (pivotPos !== high) {
      [arr[pivotPos], arr[high]] = [arr[high], arr[pivotPos]];
      swaps++;
    }
    fixed.add(pivotPos);
    snapshot(
      10,
      `Place pivot ${pivot} at its final sorted index ${pivotPos}.`,
      { [pivotPos]: 'sorted' },
      [{ index: pivotPos, label: 'pivot' }],
      [low, high]
    );
    return pivotPos;
  };

  const quickSort = (low: number, high: number) => {
    if (low < high) {
      const p = partition(low, high);
      quickSort(low, p - 1);
      quickSort(p + 1, high);
    } else if (low === high && low >= 0 && low < arr.length) {
      fixed.add(low);
    }
  };

  quickSort(0, arr.length - 1);
  for (let i = 0; i < arr.length; i++) fixed.add(i);

  snapshot(
    1,
    `Quick Sort complete! Array sorted in ${comparisons} comparisons and ${swaps} swaps.`,
    {},
    [],
    undefined,
    'sorted'
  );
  return steps;
}

function generateMergeSortSteps(raw: number[]): VisualStep[] {
  const arr = [...raw];
  const steps: VisualStep[] = [];
  let comparisons = 0;
  let writes = 0;

  steps.push({
    stepIndex: 0,
    pseudocodeLine: 1,
    explanation: `Begin Merge Sort on ${arr.length} elements using divide-and-conquer splitting.`,
    metrics: { comparisons: 0, operations: 0, operationLabel: 'Writes' },
    visual: {
      kind: 'array',
      values: [...arr],
      highlights: makeArrayHighlights(arr.length),
      pointers: [],
      outcome: 'running',
    },
  });

  const mergeSort = (left: number, right: number) => {
    if (left >= right) return;
    const mid = Math.floor((left + right) / 2);

    steps.push({
      stepIndex: steps.length,
      pseudocodeLine: 3,
      explanation: `Split subarray [${left}..${right}] at midpoint ${mid} into [${left}..${mid}] and [${mid + 1}..${right}].`,
      metrics: { comparisons, operations: writes, operationLabel: 'Writes' },
      visual: {
        kind: 'array',
        values: [...arr],
        highlights: arr.map((_, idx) =>
          idx >= left && idx <= right ? (idx === mid ? 'pivot' : 'active') : 'default'
        ),
        pointers: [
          { index: left, label: 'L' },
          { index: mid, label: 'mid' },
          { index: right, label: 'R' },
        ],
        range: [left, right],
        outcome: 'running',
      },
    });

    mergeSort(left, mid);
    mergeSort(mid + 1, right);

    const L = arr.slice(left, mid + 1);
    const R = arr.slice(mid + 1, right + 1);
    let i = 0;
    let j = 0;
    let k = left;

    while (i < L.length && j < R.length) {
      comparisons++;
      if (L[i] <= R[j]) {
        arr[k] = L[i++];
      } else {
        arr[k] = R[j++];
      }
      writes++;
      steps.push({
        stepIndex: steps.length,
        pseudocodeLine: 9,
        explanation: `Merge [${left}..${mid}] & [${mid + 1}..${right}]: write smaller value ${arr[k]} into index ${k}.`,
        metrics: { comparisons, operations: writes, operationLabel: 'Writes' },
        visual: {
          kind: 'array',
          values: [...arr],
          highlights: arr.map((_, idx) => {
            if (idx === k) return 'swapping';
            if (idx >= left && idx < k) return 'sorted';
            if (idx > k && idx <= right) return 'comparing';
            return 'default';
          }),
          pointers: [{ index: k, label: 'k' }],
          range: [left, right],
          outcome: 'running',
        },
      });
      k++;
    }

    while (i < L.length) {
      arr[k] = L[i++];
      writes++;
      steps.push({
        stepIndex: steps.length,
        pseudocodeLine: 10,
        explanation: `Copy remaining left-half element ${arr[k]} into index ${k}.`,
        metrics: { comparisons, operations: writes, operationLabel: 'Writes' },
        visual: {
          kind: 'array',
          values: [...arr],
          highlights: arr.map((_, idx) =>
            idx === k ? 'swapping' : idx >= left && idx < k ? 'sorted' : 'default'
          ),
          pointers: [{ index: k, label: 'k' }],
          range: [left, right],
          outcome: 'running',
        },
      });
      k++;
    }

    while (j < R.length) {
      arr[k] = R[j++];
      writes++;
      steps.push({
        stepIndex: steps.length,
        pseudocodeLine: 10,
        explanation: `Copy remaining right-half element ${arr[k]} into index ${k}.`,
        metrics: { comparisons, operations: writes, operationLabel: 'Writes' },
        visual: {
          kind: 'array',
          values: [...arr],
          highlights: arr.map((_, idx) =>
            idx === k ? 'swapping' : idx >= left && idx < k ? 'sorted' : 'default'
          ),
          pointers: [{ index: k, label: 'k' }],
          range: [left, right],
          outcome: 'running',
        },
      });
      k++;
    }
  };

  mergeSort(0, arr.length - 1);

  steps.push({
    stepIndex: steps.length,
    pseudocodeLine: 1,
    explanation: `Merge Sort complete! All ${arr.length} elements merged into ascending order.`,
    metrics: { comparisons, operations: writes, operationLabel: 'Writes' },
    visual: {
      kind: 'array',
      values: [...arr],
      highlights: makeArrayHighlights(arr.length, 'sorted'),
      pointers: [],
      outcome: 'sorted',
    },
  });
  return steps;
}

function generateHeapSortSteps(raw: number[]): VisualStep[] {
  const arr = [...raw];
  const n = arr.length;
  const steps: VisualStep[] = [];
  let comparisons = 0;
  let swaps = 0;

  const pushHeap = (
    line: number,
    explanation: string,
    heapSize: number,
    custom: Partial<Record<number, CellHighlight>>,
    comparingPair?: [number, number],
    swappingPair?: [number, number],
    outcome: 'running' | 'sorted' = 'running'
  ) => {
    const highlights = arr.map((_, idx): CellHighlight => {
      if (custom[idx]) return custom[idx]!;
      if (idx >= heapSize) return 'sorted';
      return 'default';
    });
    steps.push({
      stepIndex: steps.length,
      pseudocodeLine: line,
      explanation,
      metrics: { comparisons, operations: swaps, operationLabel: 'Swaps' },
      visual: {
        kind: 'heap',
        values: [...arr],
        heapSize,
        highlights,
        comparingPair,
        swappingPair,
        outcome,
      },
    });
  };

  pushHeap(2, `Start Heap Sort: build a max-heap from ${n} elements bottom-up.`, n, {});

  const heapify = (size: number, root: number) => {
    let largest = root;
    const left = 2 * root + 1;
    const right = 2 * root + 2;

    if (left < size) {
      comparisons++;
      pushHeap(
        9,
        `Compare node [${root}] (${arr[root]}) with left child [${left}] (${arr[left]}).`,
        size,
        { [root]: 'active', [left]: 'comparing' },
        [root, left]
      );
      if (arr[left] > arr[largest]) largest = left;
    }

    if (right < size) {
      comparisons++;
      pushHeap(
        9,
        `Compare current largest [${largest}] (${arr[largest]}) with right child [${right}] (${arr[right]}).`,
        size,
        { [largest]: 'active', [right]: 'comparing' },
        [largest, right]
      );
      if (arr[right] > arr[largest]) largest = right;
    }

    if (largest !== root) {
      [arr[root], arr[largest]] = [arr[largest], arr[root]];
      swaps++;
      pushHeap(
        10,
        `Sift down: swap [${root}] (${arr[root]}) with [${largest}] (${arr[largest]}).`,
        size,
        { [root]: 'swapping', [largest]: 'swapping' },
        undefined,
        [root, largest]
      );
      heapify(size, largest);
    }
  };

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(n, i);
  }

  pushHeap(
    5,
    `Max-heap built! Root arr[0] = ${arr[0]} is the largest value. Begin extracting roots.`,
    n,
    { 0: 'pivot' }
  );

  for (let end = n - 1; end > 0; end--) {
    [arr[0], arr[end]] = [arr[end], arr[0]];
    swaps++;
    pushHeap(
      6,
      `Extract max ${arr[end]}: swap root [0] with heap tail [${end}], locking index ${end} as sorted.`,
      end,
      { 0: 'swapping', [end]: 'sorted' },
      undefined,
      [0, end]
    );
    heapify(end, 0);
  }

  pushHeap(
    1,
    `Heap Sort complete! Array sorted in-place with ${comparisons} comparisons and ${swaps} swaps.`,
    0,
    {},
    undefined,
    undefined,
    'sorted'
  );
  return steps;
}

function generateInsertionSortSteps(raw: number[]): VisualStep[] {
  const arr = [...raw];
  const steps: VisualStep[] = [];
  let comparisons = 0;
  let shifts = 0;

  steps.push({
    stepIndex: 0,
    pseudocodeLine: 2,
    explanation: `Index 0 (${arr[0]}) forms a trivial sorted prefix of length 1.`,
    metrics: { comparisons: 0, operations: 0, operationLabel: 'Shifts' },
    visual: {
      kind: 'array',
      values: [...arr],
      highlights: arr.map((_, idx) => (idx === 0 ? 'sorted' : 'default')),
      pointers: [{ index: 0, label: 'sorted' }],
      outcome: 'running',
    },
  });

  for (let i = 1; i < arr.length; i++) {
    const key = arr[i];
    let j = i - 1;

    steps.push({
      stepIndex: steps.length,
      pseudocodeLine: 3,
      explanation: `Select key arr[${i}] = ${key} to insert into sorted prefix [0..${i - 1}].`,
      metrics: { comparisons, operations: shifts, operationLabel: 'Shifts' },
      visual: {
        kind: 'array',
        values: [...arr],
        highlights: arr.map((_, idx) =>
          idx === i ? 'pivot' : idx < i ? 'sorted' : 'default'
        ),
        pointers: [{ index: i, label: 'key' }],
        outcome: 'running',
      },
    });

    while (j >= 0 && arr[j] > key) {
      comparisons++;
      arr[j + 1] = arr[j];
      shifts++;
      steps.push({
        stepIndex: steps.length,
        pseudocodeLine: 5,
        explanation: `${arr[j]} > ${key}: shift ${arr[j]} right from index ${j} to ${j + 1}.`,
        metrics: { comparisons, operations: shifts, operationLabel: 'Shifts' },
        visual: {
          kind: 'array',
          values: [...arr],
          highlights: arr.map((_, idx) =>
            idx === j || idx === j + 1 ? 'swapping' : idx <= i ? 'sorted' : 'default'
          ),
          pointers: [
            { index: j, label: 'j' },
            { index: j + 1, label: 'j+1' },
          ],
          outcome: 'running',
        },
      });
      j--;
    }
    if (j >= 0) comparisons++;

    arr[j + 1] = key;
    steps.push({
      stepIndex: steps.length,
      pseudocodeLine: 7,
      explanation: `Insert key ${key} into position ${j + 1}. Prefix [0..${i}] is now sorted.`,
      metrics: { comparisons, operations: shifts, operationLabel: 'Shifts' },
      visual: {
        kind: 'array',
        values: [...arr],
        highlights: arr.map((_, idx) =>
          idx === j + 1 ? 'active' : idx <= i ? 'sorted' : 'default'
        ),
        pointers: [{ index: j + 1, label: 'inserted' }],
        outcome: 'running',
      },
    });
  }

  steps.push({
    stepIndex: steps.length,
    pseudocodeLine: 1,
    explanation: `Insertion Sort complete! ${comparisons} comparisons and ${shifts} shifts.`,
    metrics: { comparisons, operations: shifts, operationLabel: 'Shifts' },
    visual: {
      kind: 'array',
      values: [...arr],
      highlights: makeArrayHighlights(arr.length, 'sorted'),
      pointers: [],
      outcome: 'sorted',
    },
  });
  return steps;
}

function generateBubbleSortSteps(raw: number[]): VisualStep[] {
  const arr = [...raw];
  const n = arr.length;
  const steps: VisualStep[] = [];
  let comparisons = 0;
  let swaps = 0;

  steps.push({
    stepIndex: 0,
    pseudocodeLine: 3,
    explanation: `Begin Bubble Sort across ${n} elements, bubbling the largest value rightward on each pass.`,
    metrics: { comparisons: 0, operations: 0, operationLabel: 'Swaps' },
    visual: {
      kind: 'array',
      values: [...arr],
      highlights: makeArrayHighlights(n),
      pointers: [],
      outcome: 'running',
    },
  });

  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - 1 - i; j++) {
      comparisons++;
      steps.push({
        stepIndex: steps.length,
        pseudocodeLine: 6,
        explanation: `Pass ${i + 1}: compare adjacent pair arr[${j}] = ${arr[j]} and arr[${j + 1}] = ${arr[j + 1]}.`,
        metrics: { comparisons, operations: swaps, operationLabel: 'Swaps' },
        visual: {
          kind: 'array',
          values: [...arr],
          highlights: arr.map((_, idx) => {
            if (idx >= n - i) return 'sorted';
            if (idx === j || idx === j + 1) return 'comparing';
            return 'default';
          }),
          pointers: [
            { index: j, label: 'j' },
            { index: j + 1, label: 'j+1' },
          ],
          outcome: 'running',
        },
      });

      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swaps++;
        swapped = true;
        steps.push({
          stepIndex: steps.length,
          pseudocodeLine: 7,
          explanation: `Swap ${arr[j + 1]} and ${arr[j]} because ${arr[j + 1]} > ${arr[j]}.`,
          metrics: { comparisons, operations: swaps, operationLabel: 'Swaps' },
          visual: {
            kind: 'array',
            values: [...arr],
            highlights: arr.map((_, idx) => {
              if (idx >= n - i) return 'sorted';
              if (idx === j || idx === j + 1) return 'swapping';
              return 'default';
            }),
            pointers: [
              { index: j, label: 'j' },
              { index: j + 1, label: 'j+1' },
            ],
            outcome: 'running',
          },
        });
      }
    }

    if (!swapped) {
      steps.push({
        stepIndex: steps.length,
        pseudocodeLine: 8,
        explanation: `No swaps occurred during pass ${i + 1}; early exit triggered — array is already sorted!`,
        metrics: { comparisons, operations: swaps, operationLabel: 'Swaps' },
        visual: {
          kind: 'array',
          values: [...arr],
          highlights: makeArrayHighlights(n, 'sorted'),
          pointers: [],
          outcome: 'sorted',
        },
      });
      return steps;
    }
  }

  steps.push({
    stepIndex: steps.length,
    pseudocodeLine: 1,
    explanation: `Bubble Sort complete! Sorted in ${comparisons} comparisons and ${swaps} swaps.`,
    metrics: { comparisons, operations: swaps, operationLabel: 'Swaps' },
    visual: {
      kind: 'array',
      values: [...arr],
      highlights: makeArrayHighlights(n, 'sorted'),
      pointers: [],
      outcome: 'sorted',
    },
  });
  return steps;
}

function generateLinkedListMergeSortSteps(raw: number[]): VisualStep[] {
  const arr = [...raw];
  const steps: VisualStep[] = [];
  let comparisons = 0;
  let relinks = 0;

  const makeNodes = (
    values: number[],
    custom: Partial<Record<number, CellHighlight>>,
    labels: Partial<Record<number, string[]>>,
    sortedAll = false
  ): LinkedListNodeData[] =>
    values.map((v, idx) => ({
      id: `ll-${idx}-${v}`,
      value: v,
      state: sortedAll ? 'sorted' : custom[idx] ?? 'default',
      pointerLabels: labels[idx] ?? (idx === 0 ? ['head'] : []),
    }));

  steps.push({
    stepIndex: 0,
    pseudocodeLine: 1,
    explanation: `Start Linked List Merge Sort on ${arr.length} nodes.`,
    metrics: { comparisons: 0, operations: 0, operationLabel: 'Re-links' },
    visual: {
      kind: 'linked-list',
      nodes: makeNodes(arr, {}, {}),
      outcome: 'running',
    },
  });

  const sortRange = (left: number, right: number) => {
    if (left >= right) return;
    const mid = Math.floor((left + right) / 2);

    const splitLabels: Partial<Record<number, string[]>> = {
      [left]: ['head'],
      [mid]: ['slow (mid)'],
      [right]: ['fast'],
    };
    steps.push({
      stepIndex: steps.length,
      pseudocodeLine: 3,
      explanation: `Fast/slow pointers locate midpoint node ${arr[mid]} (index ${mid}); sever next link into [${left}..${mid}] and [${mid + 1}..${right}].`,
      metrics: { comparisons, operations: relinks, operationLabel: 'Re-links' },
      visual: {
        kind: 'linked-list',
        nodes: makeNodes(
          arr,
          { [mid]: 'pivot', [right]: 'active' },
          splitLabels
        ),
        splitAfterIndex: mid,
        outcome: 'running',
      },
    });

    sortRange(left, mid);
    sortRange(mid + 1, right);

    const leftPart = arr.slice(left, mid + 1);
    const rightPart = arr.slice(mid + 1, right + 1);
    let i = 0;
    let j = 0;
    let k = left;

    while (i < leftPart.length && j < rightPart.length) {
      comparisons++;
      if (leftPart[i] <= rightPart[j]) {
        arr[k] = leftPart[i++];
      } else {
        arr[k] = rightPart[j++];
      }
      relinks++;
      k++;
    }
    while (i < leftPart.length) {
      arr[k++] = leftPart[i++];
      relinks++;
    }
    while (j < rightPart.length) {
      arr[k++] = rightPart[j++];
      relinks++;
    }

    const mergedCustom: Partial<Record<number, CellHighlight>> = {};
    for (let idx = left; idx <= right; idx++) mergedCustom[idx] = 'sorted';
    steps.push({
      stepIndex: steps.length,
      pseudocodeLine: 7,
      explanation: `Re-linked sorted sublists into ascending chain [${arr.slice(left, right + 1).join(' → ')}].`,
      metrics: { comparisons, operations: relinks, operationLabel: 'Re-links' },
      visual: {
        kind: 'linked-list',
        nodes: makeNodes(arr, mergedCustom, { [left]: ['merged'] }),
        outcome: 'running',
      },
    });
  };

  sortRange(0, arr.length - 1);

  steps.push({
    stepIndex: steps.length,
    pseudocodeLine: 7,
    explanation: `Linked List Merge Sort complete! All ${arr.length} nodes linked in ascending order.`,
    metrics: { comparisons, operations: relinks, operationLabel: 'Re-links' },
    visual: {
      kind: 'linked-list',
      nodes: makeNodes(arr, {}, { 0: ['head'] }, true),
      outcome: 'sorted',
    },
  });
  return steps;
}

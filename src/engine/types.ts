export type AlgorithmCategory = 'search' | 'sort';

export type DataStructureType =
  | 'Array'
  | 'Tree'
  | 'Graph'
  | 'Linked List'
  | 'Hash Table'
  | 'Heap';

export type CodeLanguage = 'java' | 'python' | 'c';

export type ComplexityClass =
  | 'O(1)'
  | 'O(log log n)'
  | 'O(log n)'
  | 'O(sqrt n)'
  | 'O(n)'
  | 'O(n log n)'
  | 'O(n^2)';

export type ArrayPreset = 'random' | 'nearly-sorted' | 'reversed';

export type VisualKind =
  | 'array'
  | 'tree'
  | 'graph'
  | 'linked-list'
  | 'hash-table'
  | 'heap';

export interface ComplexityDetails {
  best: string;
  average: string;
  worst: string;
  space: string;
  bestClass: ComplexityClass;
  averageClass: ComplexityClass;
  worstClass: ComplexityClass;
  bestExplanation: string;
  averageExplanation: string;
  worstExplanation: string;
  spaceExplanation: string;
  properties: {
    inPlace?: boolean;
    stable?: boolean;
    prerequisite: string;
  };
}

export interface AlgorithmDefinition {
  id: string;
  name: string;
  shortName: string;
  category: AlgorithmCategory;
  dataStructure: DataStructureType;
  visualKind: VisualKind;
  paradigm: string;
  summary: string;
  keywords: string[];
  defaultTarget?: number | string;
  pseudocode: string[];
  code: {
    java: string;
    python: string;
    c: string;
  };
  complexity: ComplexityDetails;
}

export type CellHighlight =
  | 'default'
  | 'active'
  | 'comparing'
  | 'swapping'
  | 'pivot'
  | 'found'
  | 'sorted'
  | 'eliminated'
  | 'frontier';

export interface ArrayPointer {
  index: number;
  label: string;
}

export interface ArrayVisualState {
  kind: 'array';
  values: number[];
  highlights: CellHighlight[];
  pointers: ArrayPointer[];
  range?: [number, number];
  target?: number;
  outcome?: 'running' | 'found' | 'not-found' | 'sorted';
}

export interface TreeNodeData {
  id: number;
  value: number;
  x: number;
  y: number;
  leftId?: number;
  rightId?: number;
}

export interface TreeVisualState {
  kind: 'tree';
  nodes: TreeNodeData[];
  nodeStates: Record<number, CellHighlight>;
  activeEdge?: [number, number];
  visitedPath: number[];
  target: number;
  outcome: 'running' | 'found' | 'not-found';
}

export interface GraphNodeData {
  id: string;
  label: string;
  x: number;
  y: number;
}

export interface GraphEdgeData {
  from: string;
  to: string;
  weight?: number;
}

export interface GraphVisualState {
  kind: 'graph';
  nodes: GraphNodeData[];
  edges: GraphEdgeData[];
  weighted: boolean;
  nodeStates: Record<string, CellHighlight>;
  activeEdge?: [string, string];
  pathEdges: Array<[string, string]>;
  frontierLabel: string;
  frontierItems: string[];
  distances?: Record<string, number | null>;
  startNode: string;
  targetNode: string;
  outcome: 'running' | 'found' | 'not-found';
}

export interface LinkedListNodeData {
  id: string;
  value: number;
  state: CellHighlight;
  pointerLabels: string[];
}

export interface LinkedListVisualState {
  kind: 'linked-list';
  nodes: LinkedListNodeData[];
  splitAfterIndex?: number;
  target?: number;
  outcome: 'running' | 'found' | 'not-found' | 'sorted';
}

export interface HashBucketEntry {
  key: number;
  state: CellHighlight;
}

export interface HashTableVisualState {
  kind: 'hash-table';
  bucketCount: number;
  buckets: HashBucketEntry[][];
  activeBucket: number | null;
  hashFormula: string;
  target: number;
  outcome: 'running' | 'found' | 'not-found';
}

export interface HeapVisualState {
  kind: 'heap';
  values: number[];
  heapSize: number;
  highlights: CellHighlight[];
  comparingPair?: [number, number];
  swappingPair?: [number, number];
  outcome: 'running' | 'sorted';
}

export type VisualPayload =
  | ArrayVisualState
  | TreeVisualState
  | GraphVisualState
  | LinkedListVisualState
  | HashTableVisualState
  | HeapVisualState;

export interface StepMetrics {
  comparisons: number;
  operations: number;
  operationLabel: string;
}

export interface VisualStep {
  stepIndex: number;
  pseudocodeLine: number;
  explanation: string;
  metrics: StepMetrics;
  visual: VisualPayload;
}

import type { ComplexityClass } from './types';

export interface GrowthSeries {
  id: ComplexityClass;
  label: string;
  evaluate: (n: number) => number;
}

export const COMPLEXITY_SERIES: GrowthSeries[] = [
  {
    id: 'O(1)',
    label: 'O(1)',
    evaluate: () => 1,
  },
  {
    id: 'O(log log n)',
    label: 'O(log log n)',
    evaluate: (n) => Math.max(1, Math.log2(Math.max(2, Math.log2(Math.max(2, n))))),
  },
  {
    id: 'O(log n)',
    label: 'O(log n)',
    evaluate: (n) => Math.max(1, Math.log2(Math.max(2, n))),
  },
  {
    id: 'O(sqrt n)',
    label: 'O(√n)',
    evaluate: (n) => Math.sqrt(Math.max(1, n)),
  },
  {
    id: 'O(n)',
    label: 'O(n)',
    evaluate: (n) => Math.max(1, n),
  },
  {
    id: 'O(n log n)',
    label: 'O(n log n)',
    evaluate: (n) => Math.max(1, n * Math.log2(Math.max(2, n))),
  },
  {
    id: 'O(n^2)',
    label: 'O(n²)',
    evaluate: (n) => n * n,
  },
];

export function evaluateComplexity(cls: ComplexityClass, n: number): number {
  const found = COMPLEXITY_SERIES.find((s) => s.id === cls);
  if (!found) return n;
  return found.evaluate(n);
}

export function formatOperationEstimate(ops: number): string {
  if (ops >= 1_000_000) {
    return `${(ops / 1_000_000).toFixed(1)}M`;
  }
  if (ops >= 10_000) {
    return `${(ops / 1_000).toFixed(1)}K`;
  }
  if (ops < 10) {
    return ops.toFixed(1).replace(/\.0$/, '');
  }
  return Math.round(ops).toLocaleString('en-US');
}

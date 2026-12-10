import type { CellHighlight } from '../../engine/types';

export interface HighlightTheme {
  barBg: string;
  barBorder: string;
  text: string;
  svgFill: string;
  svgStroke: string;
  svgText: string;
  symbol: string;
  label: string;
}

export const HIGHLIGHT_THEMES: Record<CellHighlight, HighlightTheme> = {
  default: {
    barBg: 'bg-slate-100',
    barBorder: 'border-slate-300',
    text: 'text-slate-800',
    svgFill: '#FFFFFF',
    svgStroke: '#CBD5E1',
    svgText: '#0F172A',
    symbol: '○',
    label: 'Unvisited',
  },
  active: {
    barBg: 'bg-sky-100',
    barBorder: 'border-sky-500',
    text: 'text-sky-900',
    svgFill: '#E0F2FE',
    svgStroke: '#0284C7',
    svgText: '#0C4A6E',
    symbol: '◉',
    label: 'Active',
  },
  comparing: {
    barBg: 'bg-blue-600',
    barBorder: 'border-blue-700',
    text: 'text-white',
    svgFill: '#2563EB',
    svgStroke: '#1D4ED8',
    svgText: '#FFFFFF',
    symbol: '◆',
    label: 'Comparing',
  },
  swapping: {
    barBg: 'bg-amber-500',
    barBorder: 'border-amber-600',
    text: 'text-white',
    svgFill: '#D97706',
    svgStroke: '#B45309',
    svgText: '#FFFFFF',
    symbol: '⇄',
    label: 'Swapping / Writing',
  },
  pivot: {
    barBg: 'bg-indigo-600',
    barBorder: 'border-indigo-700',
    text: 'text-white',
    svgFill: '#4F46E5',
    svgStroke: '#4338CA',
    svgText: '#FFFFFF',
    symbol: '▲',
    label: 'Pivot / Key',
  },
  frontier: {
    barBg: 'bg-amber-100',
    barBorder: 'border-amber-500',
    text: 'text-amber-900',
    svgFill: '#FEF3C7',
    svgStroke: '#D97706',
    svgText: '#78350F',
    symbol: '◇',
    label: 'Frontier',
  },
  found: {
    barBg: 'bg-emerald-600',
    barBorder: 'border-emerald-700',
    text: 'text-white',
    svgFill: '#059669',
    svgStroke: '#047857',
    svgText: '#FFFFFF',
    symbol: '✓',
    label: 'Found',
  },
  sorted: {
    barBg: 'bg-emerald-100',
    barBorder: 'border-emerald-500',
    text: 'text-emerald-900',
    svgFill: '#D1FAE5',
    svgStroke: '#059669',
    svgText: '#065F46',
    symbol: '✓',
    label: 'Sorted',
  },
  eliminated: {
    barBg: 'bg-slate-50',
    barBorder: 'border-slate-200',
    text: 'text-slate-400',
    svgFill: '#F1F5F9',
    svgStroke: '#E2E8F0',
    svgText: '#94A3B8',
    symbol: '×',
    label: 'Eliminated / Settled',
  },
};

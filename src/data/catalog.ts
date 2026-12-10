import { SEARCH_ALGORITHMS } from './algorithmsSearch';
import { SORT_ALGORITHMS } from './algorithmsSort';
import type {
  AlgorithmCategory,
  AlgorithmDefinition,
  DataStructureType,
} from '../engine/types';

export const ALGORITHMS: AlgorithmDefinition[] = [
  ...SEARCH_ALGORITHMS,
  ...SORT_ALGORITHMS,
];

export const DATA_STRUCTURES: DataStructureType[] = [
  'Array',
  'Tree',
  'Graph',
  'Linked List',
  'Hash Table',
  'Heap',
];

export function getAlgorithmById(id: string): AlgorithmDefinition | undefined {
  return ALGORITHMS.find((algo) => algo.id === id);
}

export function searchAlgorithms(
  query: string,
  structureFilter: DataStructureType | 'All' = 'All',
  categoryFilter: AlgorithmCategory | 'all' = 'all'
): AlgorithmDefinition[] {
  const normalized = query.trim().toLowerCase();
  const tokens = normalized.split(/\s+/).filter(Boolean);

  return ALGORITHMS.filter((algo) => {
    if (structureFilter !== 'All' && algo.dataStructure !== structureFilter) {
      return false;
    }
    if (categoryFilter !== 'all' && algo.category !== categoryFilter) {
      return false;
    }
    if (tokens.length === 0) {
      return true;
    }

    const haystack = [
      algo.name,
      algo.shortName,
      algo.dataStructure,
      algo.category,
      algo.paradigm,
      algo.summary,
      algo.complexity.best,
      algo.complexity.average,
      algo.complexity.worst,
      ...algo.keywords,
    ]
      .join(' ')
      .toLowerCase();

    return tokens.every((token) => haystack.includes(token));
  });
}

import { useEffect, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { DATA_STRUCTURES, searchAlgorithms } from '../data/catalog';
import type {
  AlgorithmCategory,
  AlgorithmDefinition,
  DataStructureType,
} from '../engine/types';

interface AlgorithmSearchBarProps {
  selectedId: string;
  onSelectAlgorithm: (algorithm: AlgorithmDefinition) => void;
  searchInputRef: React.RefObject<HTMLInputElement | null>;
}

export function AlgorithmSearchBar({
  selectedId,
  onSelectAlgorithm,
  searchInputRef,
}: AlgorithmSearchBarProps) {
  const [query, setQuery] = useState('');
  const [structureFilter, setStructureFilter] = useState<DataStructureType | 'All'>('All');
  const [categoryFilter, setCategoryFilter] = useState<AlgorithmCategory | 'all'>('all');
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIdx, setHighlightedIdx] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const results = searchAlgorithms(query, structureFilter, categoryFilter);

  useEffect(() => {
    setHighlightedIdx(0);
  }, [query, structureFilter, categoryFilter]);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleChoose = (algo: AlgorithmDefinition, clearQuery = false) => {
    onSelectAlgorithm(algo);
    setIsOpen(false);
    if (clearQuery) {
      setQuery('');
    }
  };

  const handleSelectStructure = (ds: DataStructureType | 'All') => {
    setStructureFilter(ds);
    if (query.trim() && searchAlgorithms(query, ds, categoryFilter).length === 0) {
      setQuery('');
    }
  };

  const handleResetFilters = () => {
    setQuery('');
    setStructureFilter('All');
    setCategoryFilter('all');
    searchInputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setIsOpen(true);
      setHighlightedIdx((prev) =>
        results.length > 0 ? (prev + 1) % results.length : 0
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setIsOpen(true);
      setHighlightedIdx((prev) =>
        results.length > 0 ? (prev - 1 + results.length) % results.length : 0
      );
    } else if (e.key === 'Enter' && results.length > 0) {
      e.preventDefault();
      handleChoose(results[Math.min(highlightedIdx, results.length - 1)], true);
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  return (
    <section
      aria-label="Algorithm search and data structure filter"
      className="bg-white border-b border-slate-200"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-5 flex flex-col gap-4">
        <div className="flex flex-col lg:flex-row lg:items-center gap-3">
          <div ref={containerRef} className="relative flex-1">
            <label htmlFor="algorithm-search-input" className="sr-only">
              Search algorithms or data structures
            </label>
            <div className="relative flex items-center">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                id="algorithm-search-input"
                type="search"
                value={query}
                onFocus={() => setIsOpen(true)}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setIsOpen(true);
                }}
                onKeyDown={handleKeyDown}
                placeholder="Search algorithms or data structures (e.g., Binary Search, Graph, Quick Sort, Hash Table, Heap)..."
                aria-autocomplete="list"
                aria-expanded={isOpen}
                aria-controls="algorithm-search-results"
                className="w-full h-11 pl-10 pr-10 text-sm text-slate-900 placeholder:text-slate-400 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-blue-600 focus:outline-none transition-colors"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    searchInputRef.current?.focus();
                  }}
                  aria-label="Clear search query"
                  className="absolute right-2.5 p-1.5 text-slate-400 hover:text-slate-700 rounded cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {isOpen && (
              <div
                id="algorithm-search-results"
                role="listbox"
                aria-label="Matching algorithms"
                className="absolute left-0 right-0 top-[calc(100%+6px)] z-40 bg-white border border-slate-200 rounded-xl shadow-lg max-h-[340px] overflow-y-auto divide-y divide-slate-100"
              >
                {results.length === 0 ? (
                  <div className="px-4 py-6 text-center">
                    <p className="text-sm font-medium text-slate-800">
                      No matching algorithms found for &ldquo;{query}&rdquo;
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      Try searching by data structure (Array, Tree, Graph, Linked List, Hash Table, Heap) or algorithm name.
                    </p>
                    <button
                      type="button"
                      onClick={handleResetFilters}
                      className="mt-3 px-3.5 py-1.5 text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-md transition-colors cursor-pointer"
                    >
                      Reset search and filters
                    </button>
                  </div>
                ) : (
                  results.map((algo, idx) => {
                    const isSelected = algo.id === selectedId;
                    const isHighlighted = idx === highlightedIdx;
                    return (
                      <button
                        key={algo.id}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => handleChoose(algo, true)}
                        onMouseEnter={() => setHighlightedIdx(idx)}
                        className={`w-full text-left px-4 py-3 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                          isHighlighted ? 'bg-slate-50' : 'bg-white'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-slate-900 truncate">
                            {algo.name}
                          </div>
                          <div className="text-xs text-slate-500 flex items-center gap-1.5 mt-0.5">
                            <span>{algo.category === 'search' ? 'Search' : 'Sort'}</span>
                            <span aria-hidden="true">·</span>
                            <span>{algo.dataStructure}</span>
                            <span aria-hidden="true">·</span>
                            <span>{algo.paradigm}</span>
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="font-mono text-xs font-medium text-blue-700 tabular-nums">
                            {algo.complexity.average}
                          </span>
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            )}
          </div>

          <div
            role="group"
            aria-label="Filter by algorithm category"
            className="inline-flex items-center p-1 bg-slate-100 rounded-lg shrink-0 self-start lg:self-auto"
          >
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'search', label: 'Search' },
                { id: 'sort', label: 'Sorting' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategoryFilter(tab.id)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  categoryFilter === tab.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div
            role="group"
            aria-label="Filter by data structure"
            className="flex items-center gap-1.5 overflow-x-auto pb-0.5"
          >
            {(['All', ...DATA_STRUCTURES] as const).map((ds) => {
              const active = structureFilter === ds;
              return (
                <button
                  key={ds}
                  type="button"
                  onClick={() => handleSelectStructure(ds)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {ds}
                </button>
              );
            })}
          </div>

          <span className="text-xs text-slate-500 font-mono tabular-nums shrink-0">
            {results.length} algorithm{results.length === 1 ? '' : 's'} shown
          </span>
        </div>

        <div
          aria-label="Filtered algorithm catalog"
          className="flex items-center gap-2 overflow-x-auto pt-1 pb-1 border-t border-slate-100"
        >
          {results.length === 0 ? (
            <div className="flex items-center gap-3 text-xs text-slate-500 py-1">
              <span>No algorithms match your current filters.</span>
              <button
                type="button"
                onClick={handleResetFilters}
                className="font-semibold text-blue-700 hover:underline cursor-pointer"
              >
                Clear filters
              </button>
            </div>
          ) : (
            results.map((algo) => {
              const isSelected = algo.id === selectedId;
              return (
                <button
                  key={algo.id}
                  type="button"
                  onClick={() => handleChoose(algo)}
                  aria-current={isSelected ? 'true' : undefined}
                  className={`px-3 py-1.5 text-xs rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-blue-50 border-blue-600 text-blue-900 font-semibold'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {algo.shortName}
                </button>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}

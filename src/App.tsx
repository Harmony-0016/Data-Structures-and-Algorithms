import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Pause,
  Play,
  RotateCcw,
  Shuffle,
  SkipBack,
  SkipForward,
} from 'lucide-react';
import { ALGORITHMS } from './data/catalog';
import {
  DEFAULT_GRAPH_NODES,
  DEFAULT_LIST_VALUES,
  DEFAULT_SORTED_ARRAY,
  DEFAULT_SORT_ARRAY,
  DEFAULT_UNSORTED_ARRAY,
  generateArrayData,
  generateSteps,
} from './engine/stepGenerators';
import type { AlgorithmDefinition, ArrayPreset } from './engine/types';
import { AlgorithmSearchBar } from './components/AlgorithmSearchBar';
import { CodeImplementationPanel } from './components/CodeImplementationPanel';
import { ComplexityAnalysisPanel } from './components/ComplexityAnalysisPanel';
import { Header } from './components/Header';
import { PseudocodePanel } from './components/PseudocodePanel';
import { VisualizerStage } from './components/visualizers/VisualizerStage';

function getInitialArrayForAlgorithm(algo: AlgorithmDefinition, size: number): number[] {
  if (algo.id === 'binary-search' || algo.id === 'jump-search' || algo.id === 'interpolation-search') {
    return size === 12 ? DEFAULT_SORTED_ARRAY : generateArrayData(size, 'sorted', 0);
  }
  if (algo.id === 'linear-search') {
    return size === 10 ? DEFAULT_UNSORTED_ARRAY : generateArrayData(size, 'random', 2);
  }
  if (algo.visualKind === 'linked-list') {
    return DEFAULT_LIST_VALUES;
  }
  return size === 10 ? DEFAULT_SORT_ARRAY : generateArrayData(size, 'random', 1);
}

export default function App() {
  const [selectedAlgo, setSelectedAlgo] = useState<AlgorithmDefinition>(ALGORITHMS[0]);
  const [arraySize, setArraySize] = useState<number>(12);
  const [arrayPreset, setArrayPreset] = useState<ArrayPreset>('random');
  const [seedCounter, setSeedCounter] = useState<number>(1);
  const [dataset, setDataset] = useState<number[]>(DEFAULT_SORTED_ARRAY);
  const [numericTarget, setNumericTarget] = useState<number>(72);
  const [targetInput, setTargetInput] = useState<string>('72');
  const [graphTarget, setGraphTarget] = useState<string>('G');
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [speedMultiplier, setSpeedMultiplier] = useState<number>(1);

  const searchInputRef = useRef<HTMLInputElement>(null);

  const steps = useMemo(() => {
    const target =
      selectedAlgo.visualKind === 'graph' ? graphTarget : numericTarget;
    return generateSteps(selectedAlgo.id, { array: dataset, target });
  }, [selectedAlgo, dataset, numericTarget, graphTarget]);

  const safeStepIdx = Math.min(stepIdx, Math.max(0, steps.length - 1));
  const currentStep = steps[safeStepIdx] ?? steps[0];

  useEffect(() => {
    if (!isPlaying) return;
    if (safeStepIdx >= steps.length - 1) {
      setIsPlaying(false);
      return;
    }
    const delayMs = Math.max(180, Math.round(850 / speedMultiplier));
    const timer = window.setTimeout(() => {
      setStepIdx((prev) => Math.min(prev + 1, steps.length - 1));
    }, delayMs);
    return () => window.clearTimeout(timer);
  }, [isPlaying, safeStepIdx, steps.length, speedMultiplier]);

  const handleSelectAlgorithm = (algo: AlgorithmDefinition) => {
    setSelectedAlgo(algo);
    setIsPlaying(false);
    setStepIdx(0);

    const nextSize = algo.category === 'sort' ? 10 : algo.visualKind === 'array' && algo.id !== 'linear-search' ? 12 : 10;
    setArraySize(nextSize);
    const nextData = getInitialArrayForAlgorithm(algo, nextSize);
    setDataset(nextData);

    if (algo.visualKind === 'graph') {
      const defTarget = typeof algo.defaultTarget === 'string' ? algo.defaultTarget : 'G';
      setGraphTarget(defTarget);
    } else if (algo.category === 'search') {
      const defTarget =
        typeof algo.defaultTarget === 'number'
          ? algo.defaultTarget
          : nextData[Math.floor(nextData.length / 2)];
      setNumericTarget(defTarget);
      setTargetInput(String(defTarget));
    }
  };

  const handleRandomize = () => {
    const nextSeed = seedCounter + 1;
    setSeedCounter(nextSeed);
    setIsPlaying(false);
    setStepIdx(0);

    if (
      selectedAlgo.id === 'binary-search' ||
      selectedAlgo.id === 'jump-search' ||
      selectedAlgo.id === 'interpolation-search'
    ) {
      const next = generateArrayData(arraySize, 'sorted', nextSeed);
      setDataset(next);
      const chosen = next[Math.floor(next.length * 0.6)];
      setNumericTarget(chosen);
      setTargetInput(String(chosen));
    } else if (selectedAlgo.visualKind === 'linked-list') {
      const next = generateArrayData(7, 'random', nextSeed);
      setDataset(next);
      if (selectedAlgo.category === 'search') {
        setNumericTarget(next[3]);
        setTargetInput(String(next[3]));
      }
    } else {
      const next = generateArrayData(arraySize, arrayPreset, nextSeed);
      setDataset(next);
      if (selectedAlgo.category === 'search') {
        const chosen = next[Math.floor(next.length * 0.6)];
        setNumericTarget(chosen);
        setTargetInput(String(chosen));
      }
    }
  };

  const handlePresetChange = (preset: ArrayPreset) => {
    setArrayPreset(preset);
    setIsPlaying(false);
    setStepIdx(0);
    setDataset(generateArrayData(arraySize, preset, seedCounter));
  };

  const handleSizeChange = (newSize: number) => {
    setArraySize(newSize);
    setIsPlaying(false);
    setStepIdx(0);
    const isSortedSearch =
      selectedAlgo.id === 'binary-search' ||
      selectedAlgo.id === 'jump-search' ||
      selectedAlgo.id === 'interpolation-search';
    const next = generateArrayData(
      newSize,
      isSortedSearch ? 'sorted' : arrayPreset,
      seedCounter
    );
    setDataset(next);
    if (selectedAlgo.category === 'search') {
      const chosen = next[Math.floor(next.length * 0.5)];
      setNumericTarget(chosen);
      setTargetInput(String(chosen));
    }
  };

  const handleApplyNumericTarget = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = Number(targetInput);
    if (!Number.isNaN(parsed)) {
      setNumericTarget(parsed);
      setIsPlaying(false);
      setStepIdx(0);
    }
  };

  const handleSelectNumericTarget = (value: number) => {
    setNumericTarget(value);
    setTargetInput(String(value));
    setIsPlaying(false);
    setStepIdx(0);
  };

  const handleSelectGraphTarget = (nodeId: string) => {
    setGraphTarget(nodeId);
    setIsPlaying(false);
    setStepIdx(0);
  };

  const handlePlayToggle = () => {
    if (isPlaying) {
      setIsPlaying(false);
    } else {
      if (safeStepIdx >= steps.length - 1) {
        setStepIdx(0);
      }
      setIsPlaying(true);
    }
  };

  const handleFocusSearch = () => {
    searchInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    searchInputRef.current?.focus();
  };

  const outcome = currentStep.visual.outcome;
  const outcomeLabel =
    outcome === 'found'
      ? '✓ Target Found'
      : outcome === 'not-found'
      ? '× Not Found'
      : outcome === 'sorted'
      ? '✓ Sorted'
      : '● Running';

  const outcomeTone =
    outcome === 'found' || outcome === 'sorted'
      ? 'text-emerald-700'
      : outcome === 'not-found'
      ? 'text-amber-700'
      : 'text-blue-700';

  const supportsArrayDatasetControls =
    selectedAlgo.visualKind === 'array' ||
    selectedAlgo.visualKind === 'heap' ||
    selectedAlgo.visualKind === 'linked-list';

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Header onFocusSearch={handleFocusSearch} />

      <AlgorithmSearchBar
        selectedId={selectedAlgo.id}
        onSelectAlgorithm={handleSelectAlgorithm}
        searchInputRef={searchInputRef}
      />

      <main className="flex-1 max-w-[1320px] w-full mx-auto px-4 sm:px-6 py-8 flex flex-col gap-8">
        <section
          id="visualizer"
          aria-label="Interactive algorithm visualizer"
          className="scroll-mt-20"
        >
          <div className="mb-5 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-medium text-slate-500 flex items-center gap-2">
                <span>{selectedAlgo.category === 'search' ? 'Search Algorithm' : 'Sorting Algorithm'}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedAlgo.dataStructure}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedAlgo.paradigm}</span>
              </div>
              <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                {selectedAlgo.name}
              </h1>
              <p className="mt-1.5 text-sm text-slate-600 max-w-3xl leading-relaxed">
                {selectedAlgo.summary}
              </p>
            </div>

            <div className="flex items-center gap-5 shrink-0 font-mono text-xs tabular-nums text-slate-600">
              <div>
                <span className="text-slate-400">Avg: </span>
                <strong className="font-semibold text-blue-700">
                  {selectedAlgo.complexity.average}
                </strong>
              </div>
              <div>
                <span className="text-slate-400">Worst: </span>
                <strong className="font-semibold text-slate-900">
                  {selectedAlgo.complexity.worst}
                </strong>
              </div>
              <div>
                <span className="text-slate-400">Space: </span>
                <strong className="font-semibold text-slate-900">
                  {selectedAlgo.complexity.space}
                </strong>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl flex flex-col">
              <div className="px-5 py-3.5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1">
                    <span className="font-mono text-blue-600 font-bold">◆</span> Comparing
                  </span>
                  {selectedAlgo.category === 'sort' ? (
                    <>
                      <span className="inline-flex items-center gap-1">
                        <span className="font-mono text-amber-600 font-bold">⇄</span> Swapping
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span className="font-mono text-indigo-600 font-bold">▲</span> Pivot / Key
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span className="font-mono text-emerald-600 font-bold">✓</span> Sorted
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="inline-flex items-center gap-1">
                        <span className="font-mono text-amber-600 font-bold">◇</span> Frontier
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span className="font-mono text-emerald-600 font-bold">✓</span> Found
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span className="font-mono text-slate-400 font-bold">×</span> Eliminated
                      </span>
                    </>
                  )}
                </div>

                <span
                  data-testid="step-outcome"
                  className={`font-mono text-xs font-semibold ${outcomeTone}`}
                >
                  {outcomeLabel}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-center min-h-[300px]">
                <VisualizerStage
                  algorithm={selectedAlgo}
                  step={currentStep}
                  onSelectNumericTarget={handleSelectNumericTarget}
                  onSelectGraphTarget={handleSelectGraphTarget}
                />
              </div>

              <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p
                  data-testid="step-explanation"
                  className="text-sm text-slate-800 leading-snug"
                >
                  {currentStep.explanation}
                </p>
                <div className="flex items-center gap-4 shrink-0 font-mono text-xs tabular-nums text-slate-600">
                  <span>
                    Comparisons:{' '}
                    <strong className="text-slate-900">
                      {currentStep.metrics.comparisons}
                    </strong>
                  </span>
                  <span>
                    {currentStep.metrics.operationLabel}:{' '}
                    <strong className="text-slate-900">
                      {currentStep.metrics.operations}
                    </strong>
                  </span>
                </div>
              </div>

              <div className="px-5 py-4 border-t border-slate-200 flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePlayToggle}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                    >
                      {isPlaying ? (
                        <>
                          <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Pause</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Play</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setIsPlaying(false);
                        setStepIdx((prev) => Math.max(0, prev - 1));
                      }}
                      disabled={safeStepIdx === 0}
                      aria-label="Step back"
                      className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                    >
                      <SkipBack className="w-3.5 h-3.5" aria-hidden="true" />
                      <span className="hidden sm:inline">Back</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setIsPlaying(false);
                        setStepIdx((prev) => Math.min(steps.length - 1, prev + 1));
                      }}
                      disabled={safeStepIdx >= steps.length - 1}
                      aria-label="Step forward"
                      className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                    >
                      <span className="hidden sm:inline">Step Forward</span>
                      <SkipForward className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setIsPlaying(false);
                        setStepIdx(0);
                      }}
                      aria-label="Reset visualization"
                      className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span className="hidden sm:inline">Reset</span>
                    </button>
                  </div>

                  <div className="flex items-center gap-4 flex-wrap">
                    <div className="flex items-center gap-2 text-xs">
                      <label htmlFor="speed-slider" className="text-slate-600 font-medium">
                        Speed:
                      </label>
                      <input
                        id="speed-slider"
                        type="range"
                        min={0.5}
                        max={3}
                        step={0.5}
                        value={speedMultiplier}
                        onChange={(e) => setSpeedMultiplier(Number(e.target.value))}
                        className="w-20 accent-blue-600 cursor-pointer"
                      />
                      <span className="font-mono text-slate-700 w-9 tabular-nums">
                        {speedMultiplier.toFixed(1)}×
                      </span>
                    </div>

                    <span
                      data-testid="step-counter"
                      className="font-mono text-xs font-medium text-slate-600 tabular-nums"
                    >
                      Step {safeStepIdx + 1} / {steps.length}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <label htmlFor="step-scrubber" className="sr-only">
                    Timeline step scrubber
                  </label>
                  <input
                    id="step-scrubber"
                    type="range"
                    min={0}
                    max={Math.max(0, steps.length - 1)}
                    value={safeStepIdx}
                    onChange={(e) => {
                      setIsPlaying(false);
                      setStepIdx(Number(e.target.value));
                    }}
                    className="w-full accent-blue-600 cursor-pointer"
                  />
                </div>

                <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  {selectedAlgo.category === 'search' ? (
                    selectedAlgo.visualKind === 'graph' ? (
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-medium text-slate-600">Target Vertex:</span>
                        {DEFAULT_GRAPH_NODES.filter((n) => n.id !== 'A').map((node) => (
                          <button
                            key={node.id}
                            type="button"
                            onClick={() => handleSelectGraphTarget(node.id)}
                            className={`px-2.5 py-1 font-mono font-semibold rounded border transition-colors cursor-pointer ${
                              graphTarget === node.id
                                ? 'bg-blue-600 border-blue-600 text-white'
                                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            {node.label}
                          </button>
                        ))}
                        <button
                          type="button"
                          onClick={() => handleSelectGraphTarget('Z')}
                          className={`px-2.5 py-1 font-mono font-medium rounded border transition-colors cursor-pointer ${
                            graphTarget === 'Z'
                              ? 'bg-amber-600 border-amber-600 text-white'
                              : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          Z (Missing)
                        </button>
                      </div>
                    ) : (
                      <form
                        onSubmit={handleApplyNumericTarget}
                        className="flex flex-wrap items-center gap-2 text-xs"
                      >
                        <label htmlFor="target-input" className="font-medium text-slate-600">
                          Search Target:
                        </label>
                        <input
                          id="target-input"
                          type="number"
                          value={targetInput}
                          onChange={(e) => setTargetInput(e.target.value)}
                          className="w-20 h-8 px-2.5 font-mono text-xs text-slate-900 bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:border-blue-600 focus:outline-none tabular-nums"
                        />
                        <button
                          type="submit"
                          className="px-3 py-1.5 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors cursor-pointer"
                        >
                          Apply Target
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSelectNumericTarget(99)}
                          className="px-3 py-1.5 text-xs font-medium text-slate-600 border border-slate-200 hover:bg-slate-50 rounded-md transition-colors cursor-pointer"
                        >
                          Test Missing (99)
                        </button>
                      </form>
                    )
                  ) : (
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-medium text-slate-600">Input Order:</span>
                      {(
                        [
                          { id: 'random', label: 'Random' },
                          { id: 'nearly-sorted', label: 'Nearly Sorted' },
                          { id: 'reversed', label: 'Reversed' },
                        ] as const
                      ).map((preset) => (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => handlePresetChange(preset.id)}
                          className={`px-2.5 py-1 font-medium rounded border transition-colors cursor-pointer ${
                            arrayPreset === preset.id
                              ? 'bg-slate-900 border-slate-900 text-white'
                              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  )}

                  {supportsArrayDatasetControls && (
                    <div className="flex items-center gap-3 flex-wrap">
                      {selectedAlgo.visualKind !== 'linked-list' && (
                        <div className="flex items-center gap-2 text-xs">
                          <label htmlFor="size-slider" className="text-slate-600 font-medium">
                            Items:
                          </label>
                          <input
                            id="size-slider"
                            type="range"
                            min={6}
                            max={12}
                            step={1}
                            value={arraySize}
                            onChange={(e) => handleSizeChange(Number(e.target.value))}
                            className="w-20 accent-blue-600 cursor-pointer"
                          />
                          <span className="font-mono text-slate-700 w-5 tabular-nums">
                            {arraySize}
                          </span>
                        </div>
                      )}
                      <button
                        type="button"
                        onClick={handleRandomize}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-md hover:bg-slate-50 transition-colors cursor-pointer"
                      >
                        <Shuffle className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                        <span>Randomize</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <PseudocodePanel
                lines={selectedAlgo.pseudocode}
                activeLine={currentStep.pseudocodeLine}
                algorithmName={selectedAlgo.name}
              />
            </div>
          </div>
        </section>

        <CodeImplementationPanel algorithm={selectedAlgo} />

        <ComplexityAnalysisPanel algorithm={selectedAlgo} />
      </main>

      <footer className="border-t border-slate-200 bg-white mt-8">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span>AlgoAtlas — Interactive Data Structure &amp; Algorithm Reference</span>
          <span>16 Algorithms · 6 Data Structures · Java, Python &amp; C</span>
        </div>
      </footer>
    </div>
  );
}

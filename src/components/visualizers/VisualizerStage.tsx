import type { AlgorithmDefinition, VisualStep } from '../../engine/types';
import { ArrayVisualizer } from './ArrayVisualizer';
import { GraphVisualizer } from './GraphVisualizer';
import { HashTableVisualizer } from './HashTableVisualizer';
import { HeapVisualizer } from './HeapVisualizer';
import { LinkedListVisualizer } from './LinkedListVisualizer';
import { TreeVisualizer } from './TreeVisualizer';

interface VisualizerStageProps {
  algorithm: AlgorithmDefinition;
  step: VisualStep;
  onSelectNumericTarget?: (value: number) => void;
  onSelectGraphTarget?: (nodeId: string) => void;
}

export function VisualizerStage({
  algorithm,
  step,
  onSelectNumericTarget,
  onSelectGraphTarget,
}: VisualizerStageProps) {
  const { visual } = step;

  switch (visual.kind) {
    case 'array':
      return (
        <ArrayVisualizer
          visual={visual}
          isSearch={algorithm.category === 'search'}
          onSelectTarget={onSelectNumericTarget}
        />
      );
    case 'tree':
      return (
        <TreeVisualizer visual={visual} onSelectTarget={onSelectNumericTarget} />
      );
    case 'graph':
      return (
        <GraphVisualizer visual={visual} onSelectTarget={onSelectGraphTarget} />
      );
    case 'linked-list':
      return (
        <LinkedListVisualizer
          visual={visual}
          isSearch={algorithm.category === 'search'}
          onSelectTarget={onSelectNumericTarget}
        />
      );
    case 'hash-table':
      return (
        <HashTableVisualizer
          visual={visual}
          onSelectTarget={onSelectNumericTarget}
        />
      );
    case 'heap':
      return <HeapVisualizer visual={visual} />;
  }
}

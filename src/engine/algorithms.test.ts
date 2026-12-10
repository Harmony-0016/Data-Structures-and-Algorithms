import test from 'node:test';
import assert from 'node:assert/strict';
import { ALGORITHMS, getAlgorithmById, searchAlgorithms } from '../data/catalog';
import {
  DEFAULT_BST_NODES,
  DEFAULT_HASH_KEYS,
  DEFAULT_LIST_VALUES,
  DEFAULT_SORTED_ARRAY,
  DEFAULT_SORT_ARRAY,
  DEFAULT_UNSORTED_ARRAY,
  generateArrayData,
  generateSteps,
} from './stepGenerators';
import { evaluateComplexity, formatOperationEstimate } from './complexityMath';

test('catalog contains all 16 algorithms with java, python, and c implementations', () => {
  assert.equal(ALGORITHMS.length, 16);
  for (const algo of ALGORITHMS) {
    assert.ok(algo.pseudocode.length >= 4, `${algo.id} pseudocode should have lines`);
    assert.ok(algo.code.java.length > 40, `${algo.id} Java implementation missing`);
    assert.ok(algo.code.python.length > 40, `${algo.id} Python implementation missing`);
    assert.ok(algo.code.c.length > 40, `${algo.id} C implementation missing`);
    assert.ok(algo.complexity.best.length > 0);
    assert.ok(algo.complexity.average.length > 0);
    assert.ok(algo.complexity.worst.length > 0);
    assert.ok(algo.complexity.space.length > 0);
  }
});

test('searchAlgorithms filters accurately by name, data structure, and category', () => {
  const graphResults = searchAlgorithms('graph');
  assert.deepEqual(
    graphResults.map((a) => a.id).sort(),
    ['bfs-graph', 'dfs-graph', 'dijkstra-search']
  );

  const heapResults = searchAlgorithms('', 'Heap', 'all');
  assert.deepEqual(
    heapResults.map((a) => a.id),
    ['heap-sort']
  );

  const linkedListSorts = searchAlgorithms('', 'Linked List', 'sort');
  assert.deepEqual(
    linkedListSorts.map((a) => a.id),
    ['linked-list-merge-sort']
  );

  const multiToken = searchAlgorithms('sorted array log');
  assert.ok(multiToken.some((a) => a.id === 'binary-search'));

  const empty = searchAlgorithms('zzz_nonexistent_algo');
  assert.equal(empty.length, 0);
});

test('every sorting algorithm produces a strictly sorted final sequence preserving all items', () => {
  const sortIds = [
    'quick-sort',
    'merge-sort',
    'heap-sort',
    'insertion-sort',
    'bubble-sort',
    'linked-list-merge-sort',
  ];

  const input = [42, 17, 88, 5, 63, 29, 42, 11];
  const expected = [...input].sort((a, b) => a - b);

  for (const id of sortIds) {
    const algo = getAlgorithmById(id)!;
    const steps = generateSteps(id, { array: input });
    assert.ok(steps.length >= 2, `${id} should produce multiple steps`);

    for (const step of steps) {
      assert.ok(
        step.pseudocodeLine >= 1 && step.pseudocodeLine <= algo.pseudocode.length,
        `${id} pseudocodeLine ${step.pseudocodeLine} out of range (1..${algo.pseudocode.length})`
      );
    }

    const last = steps[steps.length - 1];
    assert.equal(last.visual.outcome, 'sorted', `${id} final step must have sorted outcome`);

    if (last.visual.kind === 'array' || last.visual.kind === 'heap') {
      assert.deepEqual(last.visual.values, expected, `${id} final values must be sorted`);
    } else if (last.visual.kind === 'linked-list') {
      assert.deepEqual(
        last.visual.nodes.map((n) => n.value),
        expected,
        `${id} final linked list values must be sorted`
      );
    }
  }
});

test('every search algorithm finds existing targets and handles missing targets cleanly', () => {
  const cases: Array<{
    id: string;
    array?: number[];
    presentTarget: number | string;
    absentTarget: number | string;
  }> = [
    { id: 'binary-search', array: DEFAULT_SORTED_ARRAY, presentTarget: 47, absentTarget: 999 },
    { id: 'linear-search', array: DEFAULT_UNSORTED_ARRAY, presentTarget: 42, absentTarget: 999 },
    { id: 'jump-search', array: DEFAULT_SORTED_ARRAY, presentTarget: 58, absentTarget: 999 },
    {
      id: 'interpolation-search',
      array: DEFAULT_SORTED_ARRAY,
      presentTarget: 64,
      absentTarget: 999,
    },
    {
      id: 'bst-search',
      presentTarget: DEFAULT_BST_NODES[5].value,
      absentTarget: 999,
    },
    { id: 'bfs-graph', presentTarget: 'G', absentTarget: 'Z' },
    { id: 'dfs-graph', presentTarget: 'H', absentTarget: 'Z' },
    { id: 'dijkstra-search', presentTarget: 'H', absentTarget: 'Z' },
    {
      id: 'linked-list-search',
      array: DEFAULT_LIST_VALUES,
      presentTarget: 39,
      absentTarget: 999,
    },
    {
      id: 'hash-table-lookup',
      presentTarget: DEFAULT_HASH_KEYS[2],
      absentTarget: 999,
    },
  ];

  for (const tc of cases) {
    const algo = getAlgorithmById(tc.id)!;
    const foundSteps = generateSteps(tc.id, { array: tc.array, target: tc.presentTarget });
    assert.ok(foundSteps.length >= 2, `${tc.id} should emit steps`);
    assert.equal(
      foundSteps[foundSteps.length - 1].visual.outcome,
      'found',
      `${tc.id} should find target ${tc.presentTarget}`
    );

    const missSteps = generateSteps(tc.id, { array: tc.array, target: tc.absentTarget });
    assert.equal(
      missSteps[missSteps.length - 1].visual.outcome,
      'not-found',
      `${tc.id} should report not-found for ${tc.absentTarget}`
    );

    for (const step of [...foundSteps, ...missSteps]) {
      assert.ok(
        step.pseudocodeLine >= 1 && step.pseudocodeLine <= algo.pseudocode.length,
        `${tc.id} pseudocodeLine ${step.pseudocodeLine} out of range`
      );
    }
  }
});

test('array preset generator and complexity math behave predictably', () => {
  const sorted = generateArrayData(10, 'sorted', 1);
  assert.equal(sorted.length, 10);
  for (let i = 1; i < sorted.length; i++) {
    assert.ok(sorted[i] > sorted[i - 1]);
  }

  const reversed = generateArrayData(8, 'reversed');
  assert.equal(reversed.length, 8);
  for (let i = 1; i < reversed.length; i++) {
    assert.ok(reversed[i] <= reversed[i - 1]);
  }

  assert.equal(evaluateComplexity('O(1)', 1000), 1);
  assert.ok(evaluateComplexity('O(log n)', 1024) === 10);
  assert.equal(evaluateComplexity('O(n^2)', 100), 10000);
  assert.equal(formatOperationEstimate(1_500_000), '1.5M');
  assert.equal(formatOperationEstimate(DEFAULT_SORT_ARRAY.length), '10');
});

import type { AlgorithmDefinition } from '../engine/types';

export const SEARCH_ALGORITHMS: AlgorithmDefinition[] = [
  {
    id: 'binary-search',
    name: 'Binary Search',
    shortName: 'Binary Search',
    category: 'search',
    dataStructure: 'Array',
    visualKind: 'array',
    paradigm: 'Divide & Conquer',
    summary:
      'Repeatedly halves a sorted array by comparing the target key to the middle element, discarding half the search space each iteration.',
    keywords: [
      'binary search',
      'sorted array',
      'array',
      'logarithmic',
      'divide and conquer',
      'half interval',
      'o(log n)',
    ],
    defaultTarget: 72,
    pseudocode: [
      'function BINARY_SEARCH(arr, target):',
      '    low ← 0, high ← length(arr) - 1',
      '    while low ≤ high:',
      '        mid ← floor((low + high) / 2)',
      '        if arr[mid] == target: return mid',
      '        else if arr[mid] < target: low ← mid + 1',
      '        else: high ← mid - 1',
      '    return -1',
    ],
    code: {
      java: `public class BinarySearch {
    public static int search(int[] arr, int target) {
        int low = 0;
        int high = arr.length - 1;

        while (low <= high) {
            int mid = low + (high - low) / 2;

            if (arr[mid] == target) {
                return mid;
            } else if (arr[mid] < target) {
                low = mid + 1;
            } else {
                high = mid - 1;
            }
        }
        return -1;
    }
}`,
      python: `def binary_search(arr: list[int], target: int) -> int:
    low, high = 0, len(arr) - 1

    while low <= high:
        mid = low + (high - low) // 2

        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            low = mid + 1
        else:
            high = mid - 1

    return -1`,
      c: `#include <stddef.h>

int binary_search(const int *arr, size_t n, int target) {
    int low = 0;
    int high = (int)n - 1;

    while (low <= high) {
        int mid = low + (high - low) / 2;

        if (arr[mid] == target) {
            return mid;
        } else if (arr[mid] < target) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    return -1;
}`,
    },
    complexity: {
      best: 'O(1)',
      average: 'O(log n)',
      worst: 'O(log n)',
      space: 'O(1)',
      bestClass: 'O(1)',
      averageClass: 'O(log n)',
      worstClass: 'O(log n)',
      bestExplanation: 'The target sits directly at the initial midpoint index on the first probe.',
      averageExplanation: 'Each comparison eliminates half of the remaining elements, taking ~log₂(n) steps.',
      worstExplanation: 'The target is at an interval endpoint or absent, narrowing down to a single index.',
      spaceExplanation: 'Iterative pointer tracking uses only three scalar index variables (low, mid, high).',
      properties: {
        inPlace: true,
        prerequisite: 'Array must be sorted in ascending order with O(1) random access',
      },
    },
  },
  {
    id: 'linear-search',
    name: 'Linear Search',
    shortName: 'Linear Search',
    category: 'search',
    dataStructure: 'Array',
    visualKind: 'array',
    paradigm: 'Sequential Scan',
    summary:
      'Inspects each element of an array sequentially from index 0 until the target key matches or the end of the collection is reached.',
    keywords: [
      'linear search',
      'sequential search',
      'unsorted array',
      'array',
      'brute force',
      'o(n)',
    ],
    defaultTarget: 42,
    pseudocode: [
      'function LINEAR_SEARCH(arr, target):',
      '    for i ← 0 to length(arr) - 1:',
      '        if arr[i] == target:',
      '            return i',
      '    return -1',
    ],
    code: {
      java: `public class LinearSearch {
    public static int search(int[] arr, int target) {
        for (int i = 0; i < arr.length; i++) {
            if (arr[i] == target) {
                return i;
            }
        }
        return -1;
    }
}`,
      python: `def linear_search(arr: list[int], target: int) -> int:
    for i, value in enumerate(arr):
        if value == target:
            return i
    return -1`,
      c: `#include <stddef.h>

int linear_search(const int *arr, size_t n, int target) {
    for (size_t i = 0; i < n; i++) {
        if (arr[i] == target) {
            return (int)i;
        }
    }
    return -1;
}`,
    },
    complexity: {
      best: 'O(1)',
      average: 'O(n)',
      worst: 'O(n)',
      space: 'O(1)',
      bestClass: 'O(1)',
      averageClass: 'O(n)',
      worstClass: 'O(n)',
      bestExplanation: 'The target is located at index 0, terminating after a single comparison.',
      averageExplanation: 'For uniformly distributed keys, roughly n / 2 comparisons are needed.',
      worstExplanation: 'The target is at the final index or absent, requiring all n elements to be checked.',
      spaceExplanation: 'Only a loop index variable is allocated beyond the input array.',
      properties: {
        inPlace: true,
        prerequisite: 'None — works on unsorted arrays and streams',
      },
    },
  },
  {
    id: 'jump-search',
    name: 'Jump Search',
    shortName: 'Jump Search',
    category: 'search',
    dataStructure: 'Array',
    visualKind: 'array',
    paradigm: 'Block Skipping',
    summary:
      'Advances across a sorted array in fixed blocks of size √n until overshooting the target, then performs a short linear scan inside that block.',
    keywords: [
      'jump search',
      'block search',
      'sorted array',
      'array',
      'sqrt',
      'square root',
    ],
    defaultTarget: 58,
    pseudocode: [
      'function JUMP_SEARCH(arr, target):',
      '    n ← length(arr), step ← floor(sqrt(n)), prev ← 0',
      '    while arr[min(step, n) - 1] < target:',
      '        prev ← step, step ← step + floor(sqrt(n))',
      '        if prev ≥ n: return -1',
      '    while arr[prev] < target:',
      '        prev ← prev + 1',
      '        if prev == min(step, n): return -1',
      '    if arr[prev] == target: return prev else return -1',
    ],
    code: {
      java: `public class JumpSearch {
    public static int search(int[] arr, int target) {
        int n = arr.length;
        int jump = (int) Math.floor(Math.sqrt(n));
        int prev = 0;
        int step = jump;

        while (arr[Math.min(step, n) - 1] < target) {
            prev = step;
            step += jump;
            if (prev >= n) return -1;
        }

        while (arr[prev] < target) {
            prev++;
            if (prev == Math.min(step, n)) return -1;
        }

        return arr[prev] == target ? prev : -1;
    }
}`,
      python: `import math

def jump_search(arr: list[int], target: int) -> int:
    n = len(arr)
    jump = int(math.sqrt(n))
    prev, step = 0, jump

    while arr[min(step, n) - 1] < target:
        prev = step
        step += jump
        if prev >= n:
            return -1

    while arr[prev] < target:
        prev += 1
        if prev == min(step, n):
            return -1

    return prev if arr[prev] == target else -1`,
      c: `#include <math.h>
#include <stddef.h>

int jump_search(const int *arr, size_t n, int target) {
    size_t jump = (size_t)sqrt((double)n);
    size_t prev = 0;
    size_t step = jump;

    while (arr[(step < n ? step : n) - 1] < target) {
        prev = step;
        step += jump;
        if (prev >= n) return -1;
    }

    size_t limit = step < n ? step : n;
    while (arr[prev] < target) {
        prev++;
        if (prev == limit) return -1;
    }

    return arr[prev] == target ? (int)prev : -1;
}`,
    },
    complexity: {
      best: 'O(1)',
      average: 'O(√n)',
      worst: 'O(√n)',
      space: 'O(1)',
      bestClass: 'O(1)',
      averageClass: 'O(sqrt n)',
      worstClass: 'O(sqrt n)',
      bestExplanation: 'Target is located at index 0 inside the very first block.',
      averageExplanation: 'Optimal block stride √n balances jump hops and backward linear scanning.',
      worstExplanation: 'At most n/√n jumps plus √n linear steps are executed (≤ 2√n checks).',
      spaceExplanation: 'Uses constant scalar indices with zero auxiliary memory.',
      properties: {
        inPlace: true,
        prerequisite: 'Sorted array; useful when jumping backward is costly (e.g. tape/skip lists)',
      },
    },
  },
  {
    id: 'interpolation-search',
    name: 'Interpolation Search',
    shortName: 'Interpolation Search',
    category: 'search',
    dataStructure: 'Array',
    visualKind: 'array',
    paradigm: 'Proportional Probing',
    summary:
      'Estimates the target index linearly from the boundary values, like opening a dictionary near the letter you expect rather than the exact middle.',
    keywords: [
      'interpolation search',
      'sorted array',
      'array',
      'uniform',
      'probe',
      'log log n',
    ],
    defaultTarget: 64,
    pseudocode: [
      'function INTERPOLATION_SEARCH(arr, target):',
      '    low ← 0, high ← length(arr) - 1',
      '    while low ≤ high and target ≥ arr[low] and target ≤ arr[high]:',
      '        pos ← low + floor(((target - arr[low]) * (high - low)) / (arr[high] - arr[low]))',
      '        if arr[pos] == target: return pos',
      '        else if arr[pos] < target: low ← pos + 1',
      '        else: high ← pos - 1',
      '    return -1',
    ],
    code: {
      java: `public class InterpolationSearch {
    public static int search(int[] arr, int target) {
        int low = 0, high = arr.length - 1;

        while (low <= high && target >= arr[low] && target <= arr[high]) {
            if (arr[low] == arr[high]) {
                return arr[low] == target ? low : -1;
            }
            int pos = low + (int) (((long) (target - arr[low]) * (high - low))
                    / (arr[high] - arr[low]));

            if (arr[pos] == target) return pos;
            if (arr[pos] < target) low = pos + 1;
            else high = pos - 1;
        }
        return -1;
    }
}`,
      python: `def interpolation_search(arr: list[int], target: int) -> int:
    low, high = 0, len(arr) - 1

    while low <= high and arr[low] <= target <= arr[high]:
        if arr[low] == arr[high]:
            return low if arr[low] == target else -1

        pos = low + ((target - arr[low]) * (high - low)) // (arr[high] - arr[low])

        if arr[pos] == target:
            return pos
        elif arr[pos] < target:
            low = pos + 1
        else:
            high = pos - 1

    return -1`,
      c: `#include <stddef.h>

int interpolation_search(const int *arr, size_t n, int target) {
    int low = 0, high = (int)n - 1;

    while (low <= high && target >= arr[low] && target <= arr[high]) {
        if (arr[low] == arr[high]) {
            return arr[low] == target ? low : -1;
        }
        long long offset = (long long)(target - arr[low]) * (high - low);
        int pos = low + (int)(offset / (arr[high] - arr[low]));

        if (arr[pos] == target) return pos;
        if (arr[pos] < target) low = pos + 1;
        else high = pos - 1;
    }
    return -1;
}`,
    },
    complexity: {
      best: 'O(1)',
      average: 'O(log log n)',
      worst: 'O(n)',
      space: 'O(1)',
      bestClass: 'O(1)',
      averageClass: 'O(log log n)',
      worstClass: 'O(n)',
      bestExplanation: 'The proportional formula predicts the exact target index on the first probe.',
      averageExplanation: 'On uniformly distributed sorted keys, the interval shrinks doubly logarithmically.',
      worstExplanation: 'Exponentially skewed key distributions cause probes to advance by only one index per step.',
      spaceExplanation: 'Maintains only constant index bounds and the computed probe index.',
      properties: {
        inPlace: true,
        prerequisite: 'Sorted array with roughly uniform numerical key distribution',
      },
    },
  },
  {
    id: 'bst-search',
    name: 'Binary Search Tree Search',
    shortName: 'BST Search',
    category: 'search',
    dataStructure: 'Tree',
    visualKind: 'tree',
    paradigm: 'Tree Descent',
    summary:
      'Navigates a Binary Search Tree from the root, branching left when the target is smaller than the current node and right when larger.',
    keywords: [
      'bst',
      'binary search tree',
      'tree',
      'tree search',
      'binary tree',
      'nodes',
    ],
    defaultTarget: 65,
    pseudocode: [
      'function BST_SEARCH(node, target):',
      '    curr ← node',
      '    while curr ≠ null:',
      '        if target == curr.value: return curr',
      '        else if target < curr.value: curr ← curr.left',
      '        else: curr ← curr.right',
      '    return null',
    ],
    code: {
      java: `class TreeNode {
    int val;
    TreeNode left, right;
    TreeNode(int val) { this.val = val; }
}

public class BSTSearch {
    public static TreeNode search(TreeNode root, int target) {
        TreeNode curr = root;
        while (curr != null) {
            if (target == curr.val) return curr;
            curr = (target < curr.val) ? curr.left : curr.right;
        }
        return null;
    }
}`,
      python: `from dataclasses import dataclass
from typing import Optional

@dataclass
class TreeNode:
    val: int
    left: Optional["TreeNode"] = None
    right: Optional["TreeNode"] = None

def bst_search(root: Optional[TreeNode], target: int) -> Optional[TreeNode]:
    curr = root
    while curr is not None:
        if target == curr.val:
            return curr
        curr = curr.left if target < curr.val else curr.right
    return None`,
      c: `#include <stddef.h>

typedef struct TreeNode {
    int val;
    struct TreeNode *left;
    struct TreeNode *right;
} TreeNode;

TreeNode *bst_search(TreeNode *root, int target) {
    TreeNode *curr = root;
    while (curr != NULL) {
        if (target == curr->val) return curr;
        curr = (target < curr->val) ? curr->left : curr->right;
    }
    return NULL;
}`,
    },
    complexity: {
      best: 'O(1)',
      average: 'O(log n)',
      worst: 'O(n)',
      space: 'O(1)',
      bestClass: 'O(1)',
      averageClass: 'O(log n)',
      worstClass: 'O(n)',
      bestExplanation: 'The target matches the root node immediately without descending.',
      averageExplanation: 'In a balanced tree of height h ≈ log₂(n), each step eliminates an entire subtree.',
      worstExplanation: 'In a degenerate skewed tree (essentially a linked list), height reaches n.',
      spaceExplanation: 'Iterative traversal uses O(1) auxiliary space (recursive version uses O(h) call stack).',
      properties: {
        inPlace: true,
        prerequisite: 'BST invariant: left subtree keys < node key < right subtree keys',
      },
    },
  },
  {
    id: 'bfs-graph',
    name: 'Breadth-First Search (BFS)',
    shortName: 'BFS (Graph)',
    category: 'search',
    dataStructure: 'Graph',
    visualKind: 'graph',
    paradigm: 'Level-Order Traversal',
    summary:
      'Explores a graph layer by layer from the source vertex using a FIFO queue, guaranteeing the fewest-hops path in unweighted graphs.',
    keywords: [
      'bfs',
      'breadth first search',
      'graph',
      'queue',
      'shortest path',
      'unweighted graph',
      'level order',
    ],
    defaultTarget: 'G',
    pseudocode: [
      'function BFS(graph, start, target):',
      '    queue ← [start], visited ← {start}',
      '    while queue is not empty:',
      '        node ← dequeue(queue)',
      '        if node == target: return reconstruct_path(node)',
      '        for neighbor in graph.neighbors(node):',
      '            if neighbor not in visited:',
      '                visited.add(neighbor), enqueue(queue, neighbor)',
      '    return not_found',
    ],
    code: {
      java: `import java.util.*;

public class BreadthFirstSearch {
    public static boolean search(Map<String, List<String>> graph, String start, String target) {
        Queue<String> queue = new ArrayDeque<>();
        Set<String> visited = new HashSet<>();
        queue.offer(start);
        visited.add(start);

        while (!queue.isEmpty()) {
            String node = queue.poll();
            if (node.equals(target)) return true;

            for (String neighbor : graph.getOrDefault(node, List.of())) {
                if (visited.add(neighbor)) {
                    queue.offer(neighbor);
                }
            }
        }
        return false;
    }
}`,
      python: `from collections import deque

def bfs(graph: dict[str, list[str]], start: str, target: str) -> bool:
    queue = deque([start])
    visited = {start}

    while queue:
        node = queue.popleft()
        if node == target:
            return True

        for neighbor in graph.get(node, []):
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(neighbor)

    return False`,
      c: `#include <stdbool.h>

#define MAX_V 64

bool bfs(int adj[MAX_V][MAX_V], int n, int start, int target) {
    bool visited[MAX_V] = {false};
    int queue[MAX_V];
    int head = 0, tail = 0;

    visited[start] = true;
    queue[tail++] = start;

    while (head < tail) {
        int node = queue[head++];
        if (node == target) return true;

        for (int v = 0; v < n; v++) {
            if (adj[node][v] && !visited[v]) {
                visited[v] = true;
                queue[tail++] = v;
            }
        }
    }
    return false;
}`,
    },
    complexity: {
      best: 'O(1)',
      average: 'O(V + E)',
      worst: 'O(V + E)',
      space: 'O(V)',
      bestClass: 'O(1)',
      averageClass: 'O(n)',
      worstClass: 'O(n)',
      bestExplanation: 'The start vertex itself is the target vertex.',
      averageExplanation: 'Visits vertices and incident adjacency list edges proportionally to reachable V + E.',
      worstExplanation: 'Every vertex and edge in the connected component is inspected before terminating.',
      spaceExplanation: 'Stores the visited set and a FIFO queue holding up to O(V) frontier vertices.',
      properties: {
        inPlace: false,
        prerequisite: 'Graph represented as adjacency list (or adjacency matrix for O(V²))',
      },
    },
  },
  {
    id: 'dfs-graph',
    name: 'Depth-First Search (DFS)',
    shortName: 'DFS (Graph)',
    category: 'search',
    dataStructure: 'Graph',
    visualKind: 'graph',
    paradigm: 'Backtracking Traversal',
    summary:
      'Explores as far down each branch as possible using a LIFO stack before backtracking to unexplored neighbors.',
    keywords: [
      'dfs',
      'depth first search',
      'graph',
      'stack',
      'recursion',
      'backtracking',
    ],
    defaultTarget: 'G',
    pseudocode: [
      'function DFS(graph, start, target):',
      '    stack ← [start], visited ← {}',
      '    while stack is not empty:',
      '        node ← pop(stack)',
      '        if node in visited: continue',
      '        visited.add(node)',
      '        if node == target: return found',
      '        for neighbor in reversed(graph.neighbors(node)):',
      '            if neighbor not in visited: push(stack, neighbor)',
    ],
    code: {
      java: `import java.util.*;

public class DepthFirstSearch {
    public static boolean search(Map<String, List<String>> graph, String start, String target) {
        Deque<String> stack = new ArrayDeque<>();
        Set<String> visited = new HashSet<>();
        stack.push(start);

        while (!stack.isEmpty()) {
            String node = stack.pop();
            if (!visited.add(node)) continue;
            if (node.equals(target)) return true;

            List<String> neighbors = graph.getOrDefault(node, List.of());
            for (int i = neighbors.size() - 1; i >= 0; i--) {
                String next = neighbors.get(i);
                if (!visited.contains(next)) stack.push(next);
            }
        }
        return false;
    }
}`,
      python: `def dfs(graph: dict[str, list[str]], start: str, target: str) -> bool:
    stack = [start]
    visited: set[str] = set()

    while stack:
        node = stack.pop()
        if node in visited:
            continue
        visited.add(node)
        if node == target:
            return True

        for neighbor in reversed(graph.get(node, [])):
            if neighbor not in visited:
                stack.append(neighbor)

    return False`,
      c: `#include <stdbool.h>

#define MAX_V 64

bool dfs_visit(int adj[MAX_V][MAX_V], int n, int u, int target, bool visited[MAX_V]) {
    visited[u] = true;
    if (u == target) return true;

    for (int v = 0; v < n; v++) {
        if (adj[u][v] && !visited[v]) {
            if (dfs_visit(adj, n, v, target, visited)) return true;
        }
    }
    return false;
}`,
    },
    complexity: {
      best: 'O(1)',
      average: 'O(V + E)',
      worst: 'O(V + E)',
      space: 'O(V)',
      bestClass: 'O(1)',
      averageClass: 'O(n)',
      worstClass: 'O(n)',
      bestExplanation: 'The start vertex immediately matches the target.',
      averageExplanation: 'Each vertex is visited at most once and each adjacency edge is traversed once.',
      worstExplanation: 'Explores the entire connected component of V vertices and E edges.',
      spaceExplanation: 'Stack or recursion depth can reach O(V) on deep path graphs.',
      properties: {
        inPlace: false,
        prerequisite: 'Graph with cycle detection via a visited set',
      },
    },
  },
  {
    id: 'dijkstra-search',
    name: "Dijkstra's Shortest Path",
    shortName: "Dijkstra's Search",
    category: 'search',
    dataStructure: 'Graph',
    visualKind: 'graph',
    paradigm: 'Greedy Priority Search',
    summary:
      'Greedily extracts the lowest-distance unvisited vertex from a min-priority queue and relaxes outgoing weighted edges until reaching the target.',
    keywords: [
      'dijkstra',
      'shortest path',
      'weighted graph',
      'graph',
      'priority queue',
      'greedy',
      'pathfinding',
    ],
    defaultTarget: 'G',
    pseudocode: [
      'function DIJKSTRA(graph, start, target):',
      '    dist[all] ← ∞, dist[start] ← 0, pq ← [(0, start)]',
      '    while pq is not empty:',
      '        (d, u) ← pop_min(pq)',
      '        if u == target: return reconstruct_path(target)',
      '        for (v, weight) in graph.neighbors(u):',
      '            if d + weight < dist[v]:',
      '                dist[v] ← d + weight, prev[v] ← u',
      '                push(pq, (dist[v], v))',
    ],
    code: {
      java: `import java.util.*;

public class DijkstraSearch {
    record Edge(String to, int weight) {}
    record State(String node, int dist) {}

    public static int shortestPath(Map<String, List<Edge>> graph, String start, String target) {
        Map<String, Integer> dist = new HashMap<>();
        PriorityQueue<State> pq = new PriorityQueue<>(Comparator.comparingInt(State::dist));
        dist.put(start, 0);
        pq.offer(new State(start, 0));

        while (!pq.isEmpty()) {
            State curr = pq.poll();
            if (curr.dist() > dist.getOrDefault(curr.node(), Integer.MAX_VALUE)) continue;
            if (curr.node().equals(target)) return curr.dist();

            for (Edge e : graph.getOrDefault(curr.node(), List.of())) {
                int nextDist = curr.dist() + e.weight();
                if (nextDist < dist.getOrDefault(e.to(), Integer.MAX_VALUE)) {
                    dist.put(e.to(), nextDist);
                    pq.offer(new State(e.to(), nextDist));
                }
            }
        }
        return -1;
    }
}`,
      python: `import heapq

def dijkstra(graph: dict[str, list[tuple[str, int]]], start: str, target: str) -> int:
    dist = {start: 0}
    pq: list[tuple[int, str]] = [(0, start)]

    while pq:
        d, u = heapq.heappop(pq)
        if d > dist.get(u, float("inf")):
            continue
        if u == target:
            return d

        for v, weight in graph.get(u, []):
            candidate = d + weight
            if candidate < dist.get(v, float("inf")):
                dist[v] = candidate
                heapq.heappush(pq, (candidate, v))

    return -1`,
      c: `#include <limits.h>
#include <stdbool.h>

#define MAX_V 64

int dijkstra(int weight[MAX_V][MAX_V], int n, int start, int target) {
    int dist[MAX_V];
    bool settled[MAX_V] = {false};
    for (int i = 0; i < n; i++) dist[i] = INT_MAX;
    dist[start] = 0;

    for (int iter = 0; iter < n; iter++) {
        int u = -1;
        for (int i = 0; i < n; i++) {
            if (!settled[i] && (u == -1 || dist[i] < dist[u])) u = i;
        }
        if (u == -1 || dist[u] == INT_MAX) break;
        if (u == target) return dist[u];
        settled[u] = true;

        for (int v = 0; v < n; v++) {
            if (weight[u][v] > 0 && dist[u] + weight[u][v] < dist[v]) {
                dist[v] = dist[u] + weight[u][v];
            }
        }
    }
    return -1;
}`,
    },
    complexity: {
      best: 'O((V + E) log V)',
      average: 'O((V + E) log V)',
      worst: 'O((V + E) log V)',
      space: 'O(V + E)',
      bestClass: 'O(n log n)',
      averageClass: 'O(n log n)',
      worstClass: 'O(n log n)',
      bestExplanation: 'Binary min-heap extracts vertices in O(log V) and relaxes edges as they are discovered.',
      averageExplanation: 'Each vertex is settled once and each edge causes at most one heap insertion.',
      worstExplanation: 'Dense graphs relax up to E edges with O(log V) heap adjustments per relaxation.',
      spaceExplanation: 'Stores distance table, predecessor map, and priority queue entries.',
      properties: {
        inPlace: false,
        prerequisite: 'Weighted graph with non-negative edge weights',
      },
    },
  },
  {
    id: 'linked-list-search',
    name: 'Linked List Traversal Search',
    shortName: 'Linked List Search',
    category: 'search',
    dataStructure: 'Linked List',
    visualKind: 'linked-list',
    paradigm: 'Pointer Traversal',
    summary:
      'Follows next-node pointers sequentially from the head node to locate a target value, since linked lists lack O(1) random indexing.',
    keywords: [
      'linked list',
      'singly linked list',
      'pointer traversal',
      'list search',
      'head',
      'next pointer',
    ],
    defaultTarget: 39,
    pseudocode: [
      'function LIST_SEARCH(head, target):',
      '    curr ← head, index ← 0',
      '    while curr ≠ null:',
      '        if curr.value == target: return index',
      '        curr ← curr.next, index ← index + 1',
      '    return -1',
    ],
    code: {
      java: `class ListNode {
    int val;
    ListNode next;
    ListNode(int val) { this.val = val; }
}

public class LinkedListSearch {
    public static int search(ListNode head, int target) {
        ListNode curr = head;
        int index = 0;
        while (curr != null) {
            if (curr.val == target) return index;
            curr = curr.next;
            index++;
        }
        return -1;
    }
}`,
      python: `from dataclasses import dataclass
from typing import Optional

@dataclass
class ListNode:
    val: int
    next: Optional["ListNode"] = None

def linked_list_search(head: Optional[ListNode], target: int) -> int:
    curr = head
    index = 0
    while curr is not None:
        if curr.val == target:
            return index
        curr = curr.next
        index += 1
    return -1`,
      c: `#include <stddef.h>

typedef struct ListNode {
    int val;
    struct ListNode *next;
} ListNode;

int linked_list_search(const ListNode *head, int target) {
    const ListNode *curr = head;
    int index = 0;
    while (curr != NULL) {
        if (curr->val == target) return index;
        curr = curr->next;
        index++;
    }
    return -1;
}`,
    },
    complexity: {
      best: 'O(1)',
      average: 'O(n)',
      worst: 'O(n)',
      space: 'O(1)',
      bestClass: 'O(1)',
      averageClass: 'O(n)',
      worstClass: 'O(n)',
      bestExplanation: 'The target resides in the head node and is found on the first dereference.',
      averageExplanation: 'Pointer chasing visits n / 2 nodes on average without direct index arithmetic.',
      worstExplanation: 'Target is at the tail node or absent, requiring traversal through all n links.',
      spaceExplanation: 'Uses a single traversal pointer and integer position counter.',
      properties: {
        inPlace: true,
        prerequisite: 'Singly or doubly linked list with head reference',
      },
    },
  },
  {
    id: 'hash-table-lookup',
    name: 'Hash Table Lookup (Chaining)',
    shortName: 'Hash Table Lookup',
    category: 'search',
    dataStructure: 'Hash Table',
    visualKind: 'hash-table',
    paradigm: 'Direct Hashing',
    summary:
      'Applies a hash function h(k) = k mod m to jump directly to a bucket index, then scans only that bucket’s collision chain.',
    keywords: [
      'hash table',
      'hash map',
      'hashing',
      'chaining',
      'bucket',
      'lookup',
      'o(1)',
    ],
    defaultTarget: 37,
    pseudocode: [
      'function HASH_LOOKUP(table, key):',
      '    bucket ← key mod table.size',
      '    node ← table.buckets[bucket]',
      '    while node ≠ null:',
      '        if node.key == key: return node',
      '        node ← node.next',
      '    return null',
    ],
    code: {
      java: `import java.util.*;

public class HashTableLookup {
    private final List<LinkedList<Integer>> buckets;

    public HashTableLookup(int size) {
        buckets = new ArrayList<>(size);
        for (int i = 0; i < size; i++) buckets.add(new LinkedList<>());
    }

    public boolean contains(int key) {
        int index = Math.floorMod(key, buckets.size());
        for (int entry : buckets.get(index)) {
            if (entry == key) return true;
        }
        return false;
    }
}`,
      python: `class HashTable:
    def __init__(self, size: int = 7) -> None:
        self.buckets: list[list[int]] = [[] for _ in range(size)]

    def lookup(self, key: int) -> bool:
        index = key % len(self.buckets)
        for entry in self.buckets[index]:
            if entry == key:
                return True
        return False`,
      c: `#include <stdbool.h>
#include <stddef.h>

typedef struct Entry {
    int key;
    struct Entry *next;
} Entry;

bool hash_lookup(Entry **buckets, size_t size, int key) {
    size_t idx = (size_t)key % size;
    Entry *curr = buckets[idx];
    while (curr != NULL) {
        if (curr->key == key) return true;
        curr = curr->next;
    }
    return false;
}`,
    },
    complexity: {
      best: 'O(1)',
      average: 'O(1)',
      worst: 'O(n)',
      space: 'O(n)',
      bestClass: 'O(1)',
      averageClass: 'O(1)',
      worstClass: 'O(n)',
      bestExplanation: 'Key hashes to a bucket where it is the first entry (zero collisions).',
      averageExplanation: 'With load factor α = n / m kept bounded, expected chain length is O(1 + α).',
      worstExplanation: 'Adversarial or poor hashing places all n keys into the same bucket chain.',
      spaceExplanation: 'Allocates bucket slots plus one chain node per stored key.',
      properties: {
        inPlace: false,
        prerequisite: 'Uniform hash function and load factor resizing for O(1) expected time',
      },
    },
  },
];

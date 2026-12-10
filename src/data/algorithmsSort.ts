import type { AlgorithmDefinition } from '../engine/types';

export const SORT_ALGORITHMS: AlgorithmDefinition[] = [
  {
    id: 'quick-sort',
    name: 'Quick Sort',
    shortName: 'Quick Sort',
    category: 'sort',
    dataStructure: 'Array',
    visualKind: 'array',
    paradigm: 'Divide & Conquer',
    summary:
      'Selects a pivot element, partitions the array so smaller values sit to its left and larger to its right, then recursively sorts both partitions.',
    keywords: [
      'quick sort',
      'quicksort',
      'partition',
      'pivot',
      'array',
      'sort',
      'divide and conquer',
      'n log n',
    ],
    pseudocode: [
      'function QUICK_SORT(arr, low, high):',
      '    if low < high:',
      '        p ← PARTITION(arr, low, high)',
      '        QUICK_SORT(arr, low, p - 1)',
      '        QUICK_SORT(arr, p + 1, high)',
      'function PARTITION(arr, low, high):',
      '    pivot ← arr[high], i ← low - 1',
      '    for j ← low to high - 1:',
      '        if arr[j] ≤ pivot: i ← i + 1; swap arr[i], arr[j]',
      '    swap arr[i + 1], arr[high]; return i + 1',
    ],
    code: {
      java: `public class QuickSort {
    public static void sort(int[] arr, int low, int high) {
        if (low < high) {
            int p = partition(arr, low, high);
            sort(arr, low, p - 1);
            sort(arr, p + 1, high);
        }
    }

    private static int partition(int[] arr, int low, int high) {
        int pivot = arr[high];
        int i = low - 1;
        for (int j = low; j < high; j++) {
            if (arr[j] <= pivot) {
                i++;
                int tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
            }
        }
        int tmp = arr[i + 1]; arr[i + 1] = arr[high]; arr[high] = tmp;
        return i + 1;
    }
}`,
      python: `def quick_sort(arr: list[int], low: int = 0, high: int | None = None) -> None:
    if high is None:
        high = len(arr) - 1
    if low < high:
        p = partition(arr, low, high)
        quick_sort(arr, low, p - 1)
        quick_sort(arr, p + 1, high)

def partition(arr: list[int], low: int, high: int) -> int:
    pivot = arr[high]
    i = low - 1
    for j in range(low, high):
        if arr[j] <= pivot:
            i += 1
            arr[i], arr[j] = arr[j], arr[i]
    arr[i + 1], arr[high] = arr[high], arr[i + 1]
    return i + 1`,
      c: `static void swap(int *a, int *b) {
    int tmp = *a; *a = *b; *b = tmp;
}

static int partition(int *arr, int low, int high) {
    int pivot = arr[high];
    int i = low - 1;
    for (int j = low; j < high; j++) {
        if (arr[j] <= pivot) {
            swap(&arr[++i], &arr[j]);
        }
    }
    swap(&arr[i + 1], &arr[high]);
    return i + 1;
}

void quick_sort(int *arr, int low, int high) {
    if (low < high) {
        int p = partition(arr, low, high);
        quick_sort(arr, low, p - 1);
        quick_sort(arr, p + 1, high);
    }
}`,
    },
    complexity: {
      best: 'O(n log n)',
      average: 'O(n log n)',
      worst: 'O(n²)',
      space: 'O(log n)',
      bestClass: 'O(n log n)',
      averageClass: 'O(n log n)',
      worstClass: 'O(n^2)',
      bestExplanation: 'Balanced partitions split the array near the median on every recursion level.',
      averageExplanation: 'Random or median-of-three pivot choice yields logarithmic recursion depth with linear partition scans.',
      worstExplanation: 'Consistently picking the smallest or largest element creates unbalanced n − 1 partitions.',
      spaceExplanation: 'In-place partitioning uses O(log n) recursion stack frames on average (O(n) worst case).',
      properties: {
        inPlace: true,
        stable: false,
        prerequisite: 'Mutable array with O(1) indexed swaps',
      },
    },
  },
  {
    id: 'merge-sort',
    name: 'Merge Sort',
    shortName: 'Merge Sort',
    category: 'sort',
    dataStructure: 'Array',
    visualKind: 'array',
    paradigm: 'Divide & Conquer',
    summary:
      'Recursively divides the array into halves until single elements remain, then merges sorted halves back together in linear time.',
    keywords: [
      'merge sort',
      'mergesort',
      'stable sort',
      'array',
      'sort',
      'divide and conquer',
      'n log n',
    ],
    pseudocode: [
      'function MERGE_SORT(arr, left, right):',
      '    if left ≥ right: return',
      '    mid ← floor((left + right) / 2)',
      '    MERGE_SORT(arr, left, mid)',
      '    MERGE_SORT(arr, mid + 1, right)',
      '    MERGE(arr, left, mid, right)',
      'function MERGE(arr, left, mid, right):',
      '    copy left and right halves into temp buffers',
      '    repeatedly write smaller front element back into arr[k]',
      '    copy any remaining elements from either half',
    ],
    code: {
      java: `import java.util.Arrays;

public class MergeSort {
    public static void sort(int[] arr, int left, int right) {
        if (left >= right) return;
        int mid = left + (right - left) / 2;
        sort(arr, left, mid);
        sort(arr, mid + 1, right);
        merge(arr, left, mid, right);
    }

    private static void merge(int[] arr, int left, int mid, int right) {
        int[] L = Arrays.copyOfRange(arr, left, mid + 1);
        int[] R = Arrays.copyOfRange(arr, mid + 1, right + 1);
        int i = 0, j = 0, k = left;

        while (i < L.length && j < R.length) {
            arr[k++] = (L[i] <= R[j]) ? L[i++] : R[j++];
        }
        while (i < L.length) arr[k++] = L[i++];
        while (j < R.length) arr[k++] = R[j++];
    }
}`,
      python: `def merge_sort(arr: list[int]) -> list[int]:
    if len(arr) <= 1:
        return arr

    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    return merge(left, right)

def merge(left: list[int], right: list[int]) -> list[int]:
    result: list[int] = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i]); i += 1
        else:
            result.append(right[j]); j += 1
    result.extend(left[i:])
    result.extend(right[j:])
    return result`,
      c: `#include <stdlib.h>

static void merge(int *arr, int l, int m, int r) {
    int n1 = m - l + 1, n2 = r - m;
    int *L = malloc((size_t)n1 * sizeof(int));
    int *R = malloc((size_t)n2 * sizeof(int));
    for (int i = 0; i < n1; i++) L[i] = arr[l + i];
    for (int j = 0; j < n2; j++) R[j] = arr[m + 1 + j];

    int i = 0, j = 0, k = l;
    while (i < n1 && j < n2) arr[k++] = (L[i] <= R[j]) ? L[i++] : R[j++];
    while (i < n1) arr[k++] = L[i++];
    while (j < n2) arr[k++] = R[j++];
    free(L); free(R);
}

void merge_sort(int *arr, int l, int r) {
    if (l >= r) return;
    int m = l + (r - l) / 2;
    merge_sort(arr, l, m);
    merge_sort(arr, m + 1, r);
    merge(arr, l, m, r);
}`,
    },
    complexity: {
      best: 'O(n log n)',
      average: 'O(n log n)',
      worst: 'O(n log n)',
      space: 'O(n)',
      bestClass: 'O(n log n)',
      averageClass: 'O(n log n)',
      worstClass: 'O(n log n)',
      bestExplanation: 'Always splits into log₂(n) levels and performs linear merges regardless of input order.',
      averageExplanation: 'Guaranteed O(n log n) comparisons with no adversarial worst-case input distribution.',
      worstExplanation: 'Even reversed or duplicate-heavy arrays stay strictly bounded by n log₂(n).',
      spaceExplanation: 'Requires O(n) temporary buffer space to merge array slices stably.',
      properties: {
        inPlace: false,
        stable: true,
        prerequisite: 'Comparable elements; ideal for external sorting and stable ordering',
      },
    },
  },
  {
    id: 'heap-sort',
    name: 'Heap Sort',
    shortName: 'Heap Sort',
    category: 'sort',
    dataStructure: 'Heap',
    visualKind: 'heap',
    paradigm: 'Priority Extraction',
    summary:
      'Constructs a binary max-heap inside the array, then repeatedly swaps the maximum root into the sorted suffix and restores the heap property via sift-down.',
    keywords: [
      'heap sort',
      'heapsort',
      'binary heap',
      'max heap',
      'heap',
      'priority queue',
      'sort',
      'sift down',
    ],
    pseudocode: [
      'function HEAP_SORT(arr):',
      '    n ← length(arr)',
      '    for i ← floor(n / 2) - 1 down to 0:',
      '        HEAPIFY(arr, n, i)',
      '    for end ← n - 1 down to 1:',
      '        swap arr[0], arr[end]',
      '        HEAPIFY(arr, end, 0)',
      'function HEAPIFY(arr, size, root):',
      '    find largest among root, left (2*root+1), right (2*root+2)',
      '    if largest ≠ root: swap arr[root], arr[largest]; HEAPIFY(arr, size, largest)',
    ],
    code: {
      java: `public class HeapSort {
    public static void sort(int[] arr) {
        int n = arr.length;
        for (int i = n / 2 - 1; i >= 0; i--) {
            heapify(arr, n, i);
        }
        for (int end = n - 1; end > 0; end--) {
            int tmp = arr[0]; arr[0] = arr[end]; arr[end] = tmp;
            heapify(arr, end, 0);
        }
    }

    private static void heapify(int[] arr, int size, int root) {
        int largest = root;
        int left = 2 * root + 1, right = 2 * root + 2;
        if (left < size && arr[left] > arr[largest]) largest = left;
        if (right < size && arr[right] > arr[largest]) largest = right;
        if (largest != root) {
            int tmp = arr[root]; arr[root] = arr[largest]; arr[largest] = tmp;
            heapify(arr, size, largest);
        }
    }
}`,
      python: `def heap_sort(arr: list[int]) -> None:
    n = len(arr)
    for i in range(n // 2 - 1, -1, -1):
        heapify(arr, n, i)

    for end in range(n - 1, 0, -1):
        arr[0], arr[end] = arr[end], arr[0]
        heapify(arr, end, 0)

def heapify(arr: list[int], size: int, root: int) -> None:
    largest = root
    left, right = 2 * root + 1, 2 * root + 2
    if left < size and arr[left] > arr[largest]:
        largest = left
    if right < size and arr[right] > arr[largest]:
        largest = right
    if largest != root:
        arr[root], arr[largest] = arr[largest], arr[root]
        heapify(arr, size, largest)`,
      c: `static void swap(int *a, int *b) {
    int tmp = *a; *a = *b; *b = tmp;
}

static void heapify(int *arr, int size, int root) {
    int largest = root;
    int left = 2 * root + 1, right = 2 * root + 2;
    if (left < size && arr[left] > arr[largest]) largest = left;
    if (right < size && arr[right] > arr[largest]) largest = right;
    if (largest != root) {
        swap(&arr[root], &arr[largest]);
        heapify(arr, size, largest);
    }
}

void heap_sort(int *arr, int n) {
    for (int i = n / 2 - 1; i >= 0; i--) heapify(arr, n, i);
    for (int end = n - 1; end > 0; end--) {
        swap(&arr[0], &arr[end]);
        heapify(arr, end, 0);
    }
}`,
    },
    complexity: {
      best: 'O(n log n)',
      average: 'O(n log n)',
      worst: 'O(n log n)',
      space: 'O(1)',
      bestClass: 'O(n log n)',
      averageClass: 'O(n log n)',
      worstClass: 'O(n log n)',
      bestExplanation: 'Even on sorted inputs, building the heap takes O(n) and extracting all n roots takes O(n log n).',
      averageExplanation: 'Bottom-up heap construction is O(n), followed by n − 1 sift-downs of height ≤ log₂(n).',
      worstExplanation: 'Strict O(n log n) upper bound with zero quadratic degradation.',
      spaceExplanation: 'Operates completely in-place inside the input array using implicit binary tree index math.',
      properties: {
        inPlace: true,
        stable: false,
        prerequisite: 'Contiguous array representing a complete binary heap',
      },
    },
  },
  {
    id: 'insertion-sort',
    name: 'Insertion Sort',
    shortName: 'Insertion Sort',
    category: 'sort',
    dataStructure: 'Array',
    visualKind: 'array',
    paradigm: 'Incremental Insertion',
    summary:
      'Builds the final sorted array one item at a time, shifting larger elements in the sorted prefix rightward to insert each new key.',
    keywords: [
      'insertion sort',
      'array',
      'sort',
      'adaptive',
      'nearly sorted',
      'stable',
    ],
    pseudocode: [
      'function INSERTION_SORT(arr):',
      '    for i ← 1 to length(arr) - 1:',
      '        key ← arr[i], j ← i - 1',
      '        while j ≥ 0 and arr[j] > key:',
      '            arr[j + 1] ← arr[j]',
      '            j ← j - 1',
      '        arr[j + 1] ← key',
    ],
    code: {
      java: `public class InsertionSort {
    public static void sort(int[] arr) {
        for (int i = 1; i < arr.length; i++) {
            int key = arr[i];
            int j = i - 1;
            while (j >= 0 && arr[j] > key) {
                arr[j + 1] = arr[j];
                j--;
            }
            arr[j + 1] = key;
        }
    }
}`,
      python: `def insertion_sort(arr: list[int]) -> None:
    for i in range(1, len(arr)):
        key = arr[i]
        j = i - 1
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1
        arr[j + 1] = key`,
      c: `#include <stddef.h>

void insertion_sort(int *arr, size_t n) {
    for (size_t i = 1; i < n; i++) {
        int key = arr[i];
        int j = (int)i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}`,
    },
    complexity: {
      best: 'O(n)',
      average: 'O(n²)',
      worst: 'O(n²)',
      space: 'O(1)',
      bestClass: 'O(n)',
      averageClass: 'O(n^2)',
      worstClass: 'O(n^2)',
      bestExplanation: 'Already-sorted data requires just one comparison per element with zero shifts.',
      averageExplanation: 'Each key shifts past roughly half of the sorted prefix on random input.',
      worstExplanation: 'Reverse-sorted arrays force every new element to shift all the way to index 0.',
      spaceExplanation: 'Sorts in-place using only a single temporary key variable.',
      properties: {
        inPlace: true,
        stable: true,
        prerequisite: 'Excels on small arrays (n < 32) or nearly sorted streams',
      },
    },
  },
  {
    id: 'bubble-sort',
    name: 'Bubble Sort',
    shortName: 'Bubble Sort',
    category: 'sort',
    dataStructure: 'Array',
    visualKind: 'array',
    paradigm: 'Adjacent Exchange',
    summary:
      'Repeatedly steps through the array, swapping adjacent out-of-order pairs so the largest unsorted value bubbles to the end on each pass.',
    keywords: [
      'bubble sort',
      'exchange sort',
      'array',
      'sort',
      'adjacent swap',
      'stable',
    ],
    pseudocode: [
      'function BUBBLE_SORT(arr):',
      '    n ← length(arr)',
      '    for i ← 0 to n - 2:',
      '        swapped ← false',
      '        for j ← 0 to n - 2 - i:',
      '            if arr[j] > arr[j + 1]:',
      '                swap arr[j], arr[j + 1]; swapped ← true',
      '        if not swapped: break',
    ],
    code: {
      java: `public class BubbleSort {
    public static void sort(int[] arr) {
        int n = arr.length;
        for (int i = 0; i < n - 1; i++) {
            boolean swapped = false;
            for (int j = 0; j < n - 1 - i; j++) {
                if (arr[j] > arr[j + 1]) {
                    int tmp = arr[j]; arr[j] = arr[j + 1]; arr[j + 1] = tmp;
                    swapped = true;
                }
            }
            if (!swapped) break;
        }
    }
}`,
      python: `def bubble_sort(arr: list[int]) -> None:
    n = len(arr)
    for i in range(n - 1):
        swapped = False
        for j in range(n - 1 - i):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                swapped = True
        if not swapped:
            break`,
      c: `#include <stdbool.h>
#include <stddef.h>

void bubble_sort(int *arr, size_t n) {
    for (size_t i = 0; i + 1 < n; i++) {
        bool swapped = false;
        for (size_t j = 0; j + 1 < n - i; j++) {
            if (arr[j] > arr[j + 1]) {
                int tmp = arr[j]; arr[j] = arr[j + 1]; arr[j + 1] = tmp;
                swapped = true;
            }
        }
        if (!swapped) break;
    }
}`,
    },
    complexity: {
      best: 'O(n)',
      average: 'O(n²)',
      worst: 'O(n²)',
      space: 'O(1)',
      bestClass: 'O(n)',
      averageClass: 'O(n^2)',
      worstClass: 'O(n^2)',
      bestExplanation: 'With the early-exit flag, a single pass detects zero swaps on sorted input.',
      averageExplanation: 'Performs ~n² / 4 adjacent swaps and ~n² / 2 comparisons on random arrays.',
      worstExplanation: 'Reverse-sorted input requires n(n − 1) / 2 comparisons and swaps.',
      spaceExplanation: 'Performs all swaps in-place with O(1) auxiliary variables.',
      properties: {
        inPlace: true,
        stable: true,
        prerequisite: 'Simple educational baseline; rarely used for large datasets',
      },
    },
  },
  {
    id: 'linked-list-merge-sort',
    name: 'Linked List Merge Sort',
    shortName: 'List Merge Sort',
    category: 'sort',
    dataStructure: 'Linked List',
    visualKind: 'linked-list',
    paradigm: 'Divide & Conquer (Pointers)',
    summary:
      'Finds the list midpoint with fast/slow pointers, splits the chain into two sublists, and re-links nodes in sorted order without allocating an auxiliary array.',
    keywords: [
      'linked list sort',
      'linked list merge sort',
      'linked list',
      'fast slow pointer',
      'sort',
      'merge',
    ],
    pseudocode: [
      'function LIST_MERGE_SORT(head):',
      '    if head == null or head.next == null: return head',
      '    mid ← FIND_MIDDLE(head)  // fast & slow pointers',
      '    right ← mid.next; mid.next ← null',
      '    left_sorted ← LIST_MERGE_SORT(head)',
      '    right_sorted ← LIST_MERGE_SORT(right)',
      '    return MERGE_LISTS(left_sorted, right_sorted)',
    ],
    code: {
      java: `public class LinkedListMergeSort {
    public static ListNode sort(ListNode head) {
        if (head == null || head.next == null) return head;
        ListNode slow = head, fast = head.next;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        ListNode right = slow.next;
        slow.next = null;
        return merge(sort(head), sort(right));
    }

    private static ListNode merge(ListNode a, ListNode b) {
        ListNode dummy = new ListNode(0), tail = dummy;
        while (a != null && b != null) {
            if (a.val <= b.val) { tail.next = a; a = a.next; }
            else { tail.next = b; b = b.next; }
            tail = tail.next;
        }
        tail.next = (a != null) ? a : b;
        return dummy.next;
    }
}`,
      python: `def sort_list(head: Optional[ListNode]) -> Optional[ListNode]:
    if head is None or head.next is None:
        return head
    slow, fast = head, head.next
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    right = slow.next
    slow.next = None
    return merge_lists(sort_list(head), sort_list(right))

def merge_lists(a: Optional[ListNode], b: Optional[ListNode]) -> Optional[ListNode]:
    dummy = tail = ListNode(0)
    while a and b:
        if a.val <= b.val:
            tail.next, a = a, a.next
        else:
            tail.next, b = b, b.next
        tail = tail.next
    tail.next = a or b
    return dummy.next`,
      c: `static ListNode *merge_lists(ListNode *a, ListNode *b) {
    ListNode dummy = {0, NULL}, *tail = &dummy;
    while (a && b) {
        if (a->val <= b->val) { tail->next = a; a = a->next; }
        else { tail->next = b; b = b->next; }
        tail = tail->next;
    }
    tail->next = a ? a : b;
    return dummy.next;
}

ListNode *sort_list(ListNode *head) {
    if (!head || !head->next) return head;
    ListNode *slow = head, *fast = head->next;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
    }
    ListNode *right = slow->next;
    slow->next = NULL;
    return merge_lists(sort_list(head), sort_list(right));
}`,
    },
    complexity: {
      best: 'O(n log n)',
      average: 'O(n log n)',
      worst: 'O(n log n)',
      space: 'O(log n)',
      bestClass: 'O(n log n)',
      averageClass: 'O(n log n)',
      worstClass: 'O(n log n)',
      bestExplanation: 'Splits list into log₂(n) levels using tortoise-and-hare pointers and re-links nodes.',
      averageExplanation: 'Merge sort is the preferred O(n log n) algorithm for singly linked lists since it needs no random access.',
      worstExplanation: 'Consistent O(n log n) runtime across all input permutations.',
      spaceExplanation: 'Only O(log n) recursion stack space; nodes are merged by updating next pointers in-place.',
      properties: {
        inPlace: false,
        stable: true,
        prerequisite: 'Singly linked list; merges nodes directly by re-wiring pointers',
      },
    },
  },
];

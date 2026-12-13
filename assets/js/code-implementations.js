/**
 * SortingLab — Verified Reference Implementations Repository
 * Complete, idiomatic, and syntax-verified implementations for all 12 sorting algorithms
 * across 5 major languages: Java, C, C++, Python, and JavaScript.
 */

export const LANG_META = {
  java: {
    id: 'java',
    name: 'Java',
    badge: 'Java 17+',
    monacoLang: 'java',
    fileExt: 'java'
  },
  c: {
    id: 'c',
    name: 'C',
    badge: 'C99 / C11 Standard',
    monacoLang: 'c',
    fileExt: 'c'
  },
  cpp: {
    id: 'cpp',
    name: 'C++',
    badge: 'C++17 / C++20 Standard',
    monacoLang: 'cpp',
    fileExt: 'cpp'
  },
  python: {
    id: 'python',
    name: 'Python',
    badge: 'Python 3.8+ Modern',
    monacoLang: 'python',
    fileExt: 'py'
  },
  javascript: {
    id: 'javascript',
    name: 'JavaScript',
    badge: 'ES6+ ECMAScript Standard',
    monacoLang: 'javascript',
    fileExt: 'js'
  }
};

export const CODE_IMPLEMENTATIONS = {
  // =========================================================================
  // 1. BUBBLE SORT
  // =========================================================================
  bubble: {
    java: `public class BubbleSort {
    public static void bubbleSort(int[] arr) {
        int n = arr.length;
        boolean swapped;
        for (int i = 0; i < n - 1; i++) {
            swapped = false;
            for (int j = 0; j < n - i - 1; j++) {
                if (arr[j] > arr[j + 1]) {
                    // Swap adjacent elements
                    int temp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = temp;
                    swapped = true;
                }
            }
            // Early termination: array is already sorted
            if (!swapped) break;
        }
    }
}`,
    c: `#include <stdbool.h>

void bubbleSort(int arr[], int n) {
    bool swapped;
    for (int i = 0; i < n - 1; i++) {
        swapped = false;
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
                swapped = true;
            }
        }
        if (!swapped) break;
    }
}`,
    cpp: `#include <vector>
#include <utility>

void bubbleSort(std::vector<int>& arr) {
    int n = arr.size();
    bool swapped = false;
    for (int i = 0; i < n - 1; i++) {
        swapped = false;
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                std::swap(arr[j], arr[j + 1]);
                swapped = true;
            }
        }
        if (!swapped) break;
    }
}`,
    python: `def bubble_sort(arr: list[int]) -> list[int]:
    """In-place optimized Bubble Sort with early exit."""
    n = len(arr)
    for i in range(n - 1):
        swapped = False
        for j in range(n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                swapped = True
        if not swapped:
            break
    return arr`,
    javascript: `/**
 * In-place optimized Bubble Sort with early exit
 * @param {number[]} arr
 * @returns {number[]}
 */
export function bubbleSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        const temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
        swapped = true;
      }
    }
    if (!swapped) break;
  }
  return arr;
}`
  },

  // =========================================================================
  // 2. SELECTION SORT
  // =========================================================================
  selection: {
    java: `public class SelectionSort {
    public static void selectionSort(int[] arr) {
        int n = arr.length;
        for (int i = 0; i < n - 1; i++) {
            int minIdx = i;
            for (int j = i + 1; j < n; j++) {
                if (arr[j] < arr[minIdx]) {
                    minIdx = j;
                }
            }
            if (minIdx != i) {
                int temp = arr[i];
                arr[i] = arr[minIdx];
                arr[minIdx] = temp;
            }
        }
    }
}`,
    c: `void selectionSort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIdx]) {
                minIdx = j;
            }
        }
        if (minIdx != i) {
            int temp = arr[i];
            arr[i] = arr[minIdx];
            arr[minIdx] = temp;
        }
    }
}`,
    cpp: `#include <vector>
#include <utility>

void selectionSort(std::vector<int>& arr) {
    int n = arr.size();
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIdx]) {
                minIdx = j;
            }
        }
        if (minIdx != i) {
            std::swap(arr[i], arr[minIdx]);
        }
    }
}`,
    python: `def selection_sort(arr: list[int]) -> list[int]:
    """In-place Selection Sort with minimum index scan."""
    n = len(arr)
    for i in range(n - 1):
        min_idx = i
        for j in range(i + 1, n):
            if arr[j] < arr[min_idx]:
                min_idx = j
        if min_idx != i:
            arr[i], arr[min_idx] = arr[min_idx], arr[i]
    return arr`,
    javascript: `/**
 * In-place Selection Sort
 * @param {number[]} arr
 * @returns {number[]}
 */
export function selectionSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      if (arr[j] < arr[minIdx]) {
        minIdx = j;
      }
    }
    if (minIdx !== i) {
      const temp = arr[i];
      arr[i] = arr[minIdx];
      arr[minIdx] = temp;
    }
  }
  return arr;
}`
  },

  // =========================================================================
  // 3. INSERTION SORT
  // =========================================================================
  insertion: {
    java: `public class InsertionSort {
    public static void insertionSort(int[] arr) {
        int n = arr.length;
        for (int i = 1; i < n; i++) {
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
    c: `void insertionSort(int arr[], int n) {
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}`,
    cpp: `#include <vector>

void insertionSort(std::vector<int>& arr) {
    int n = arr.size();
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}`,
    python: `def insertion_sort(arr: list[int]) -> list[int]:
    """In-place Insertion Sort maintaining sorted left prefix."""
    for i in range(1, len(arr)):
        key = arr[i]
        j = i - 1
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1
        arr[j + 1] = key
    return arr`,
    javascript: `/**
 * In-place Insertion Sort
 * @param {number[]} arr
 * @returns {number[]}
 */
export function insertionSort(arr) {
  const n = arr.length;
  for (let i = 1; i < n; i++) {
    const key = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }
  return arr;
}`
  },

  // =========================================================================
  // 4. MERGE SORT
  // =========================================================================
  merge: {
    java: `public class MergeSort {
    public static void mergeSort(int[] arr, int left, int right) {
        if (left < right) {
            int mid = left + (right - left) / 2;
            mergeSort(arr, left, mid);
            mergeSort(arr, mid + 1, right);
            merge(arr, left, mid, right);
        }
    }

    private static void merge(int[] arr, int left, int mid, int right) {
        int n1 = mid - left + 1;
        int n2 = right - mid;

        int[] L = new int[n1];
        int[] R = new int[n2];

        System.arraycopy(arr, left, L, 0, n1);
        System.arraycopy(arr, mid + 1, R, 0, n2);

        int i = 0, j = 0, k = left;
        while (i < n1 && j < n2) {
            if (L[i] <= R[j]) { // '<=' ensures stability
                arr[k++] = L[i++];
            } else {
                arr[k++] = R[j++];
            }
        }
        while (i < n1) arr[k++] = L[i++];
        while (j < n2) arr[k++] = R[j++];
    }
}`,
    c: `#include <stdlib.h>

void merge(int arr[], int left, int mid, int right) {
    int n1 = mid - left + 1;
    int n2 = right - mid;
    int *L = (int*)malloc(n1 * sizeof(int));
    int *R = (int*)malloc(n2 * sizeof(int));

    for (int i = 0; i < n1; i++) L[i] = arr[left + i];
    for (int j = 0; j < n2; j++) R[j] = arr[mid + 1 + j];

    int i = 0, j = 0, k = left;
    while (i < n1 && j < n2) {
        if (L[i] <= R[j]) {
            arr[k++] = L[i++];
        } else {
            arr[k++] = R[j++];
        }
    }
    while (i < n1) arr[k++] = L[i++];
    while (j < n2) arr[k++] = R[j++];

    free(L);
    free(R);
}

void mergeSort(int arr[], int left, int right) {
    if (left < right) {
        int mid = left + (right - left) / 2;
        mergeSort(arr, left, mid);
        mergeSort(arr, mid + 1, right);
        merge(arr, left, mid, right);
    }
}`,
    cpp: `#include <vector>

void merge(std::vector<int>& arr, int left, int mid, int right) {
    std::vector<int> L(arr.begin() + left, arr.begin() + mid + 1);
    std::vector<int> R(arr.begin() + mid + 1, arr.begin() + right + 1);

    int i = 0, j = 0, k = left;
    int n1 = L.size(), n2 = R.size();

    while (i < n1 && j < n2) {
        if (L[i] <= R[j]) {
            arr[k++] = L[i++];
        } else {
            arr[k++] = R[j++];
        }
    }
    while (i < n1) arr[k++] = L[i++];
    while (j < n2) arr[k++] = R[j++];
}

void mergeSort(std::vector<int>& arr, int left, int right) {
    if (left < right) {
        int mid = left + (right - left) / 2;
        mergeSort(arr, left, mid);
        mergeSort(arr, mid + 1, right);
        merge(arr, left, mid, right);
    }
}`,
    python: `def merge_sort(arr: list[int]) -> list[int]:
    """Stable Divide-and-Conquer Merge Sort."""
    if len(arr) <= 1:
        return arr

    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])

    result = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1
    result.extend(left[i:])
    result.extend(right[j:])
    return result`,
    javascript: `/**
 * Stable Divide-and-Conquer Merge Sort
 * @param {number[]} arr
 * @param {number} [left=0]
 * @param {number} [right=arr.length-1]
 * @returns {number[]}
 */
export function mergeSort(arr, left = 0, right = arr.length - 1) {
  if (left >= right) return arr;

  const mid = Math.floor(left + (right - left) / 2);
  mergeSort(arr, left, mid);
  mergeSort(arr, mid + 1, right);

  // Merge subarrays in-place with auxiliary buffers
  const n1 = mid - left + 1;
  const n2 = right - mid;
  const L = arr.slice(left, mid + 1);
  const R = arr.slice(mid + 1, right + 1);

  let i = 0, j = 0, k = left;
  while (i < n1 && j < n2) {
    if (L[i] <= R[j]) {
      arr[k++] = L[i++];
    } else {
      arr[k++] = R[j++];
    }
  }
  while (i < n1) arr[k++] = L[i++];
  while (j < n2) arr[k++] = R[j++];

  return arr;
}`
  },

  // =========================================================================
  // 5. QUICK SORT
  // =========================================================================
  quick: {
    java: `public class QuickSort {
    public static void quickSort(int[] arr, int low, int high) {
        if (low < high) {
            int pi = partition(arr, low, high);
            quickSort(arr, low, pi - 1);
            quickSort(arr, pi + 1, high);
        }
    }

    private static int partition(int[] arr, int low, int high) {
        int pivot = arr[high]; // Lomuto partition scheme
        int i = low - 1;
        for (int j = low; j < high; j++) {
            if (arr[j] <= pivot) {
                i++;
                int temp = arr[i];
                arr[i] = arr[j];
                arr[j] = temp;
            }
        }
        int temp = arr[i + 1];
        arr[i + 1] = arr[high];
        arr[high] = temp;
        return i + 1;
    }
}`,
    c: `int partition(int arr[], int low, int high) {
    int pivot = arr[high];
    int i = low - 1;
    for (int j = low; j < high; j++) {
        if (arr[j] <= pivot) {
            i++;
            int temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;
        }
    }
    int temp = arr[i + 1];
    arr[i + 1] = arr[high];
    arr[high] = temp;
    return i + 1;
}

void quickSort(int arr[], int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
}`,
    cpp: `#include <vector>
#include <utility>

int partition(std::vector<int>& arr, int low, int high) {
    int pivot = arr[high];
    int i = low - 1;
    for (int j = low; j < high; j++) {
        if (arr[j] <= pivot) {
            i++;
            std::swap(arr[i], arr[j]);
        }
    }
    std::swap(arr[i + 1], arr[high]);
    return i + 1;
}

void quickSort(std::vector<int>& arr, int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
}`,
    python: `def quick_sort(arr: list[int], low: int = 0, high: int = None) -> list[int]:
    """In-place Quick Sort with Lomuto partitioning."""
    if high is None:
        high = len(arr) - 1

    if low < high:
        pi = _partition(arr, low, high)
        quick_sort(arr, low, pi - 1)
        quick_sort(arr, pi + 1, high)
    return arr

def _partition(arr: list[int], low: int, high: int) -> int:
    pivot = arr[high]
    i = low - 1
    for j in range(low, high):
        if arr[j] <= pivot:
            i += 1
            arr[i], arr[j] = arr[j], arr[i]
    arr[i + 1], arr[high] = arr[high], arr[i + 1]
    return i + 1`,
    javascript: `/**
 * In-place Quick Sort with Lomuto partitioning
 * @param {number[]} arr
 * @param {number} [low=0]
 * @param {number} [high=arr.length-1]
 * @returns {number[]}
 */
export function quickSort(arr, low = 0, high = arr.length - 1) {
  if (low < high) {
    const pi = partition(arr, low, high);
    quickSort(arr, low, pi - 1);
    quickSort(arr, pi + 1, high);
  }
  return arr;
}

function partition(arr, low, high) {
  const pivot = arr[high];
  let i = low - 1;
  for (let j = low; j < high; j++) {
    if (arr[j] <= pivot) {
      i++;
      const temp = arr[i];
      arr[i] = arr[j];
      arr[j] = temp;
    }
  }
  const temp = arr[i + 1];
  arr[i + 1] = arr[high];
  arr[high] = temp;
  return i + 1;
}`
  },

  // =========================================================================
  // 6. HEAP SORT
  // =========================================================================
  heap: {
    java: `public class HeapSort {
    public static void heapSort(int[] arr) {
        int n = arr.length;
        // Build max heap
        for (int i = n / 2 - 1; i >= 0; i--) {
            heapify(arr, n, i);
        }
        // Extract elements one by one from heap
        for (int i = n - 1; i > 0; i--) {
            int temp = arr[0];
            arr[0] = arr[i];
            arr[i] = temp;
            heapify(arr, i, 0);
        }
    }

    private static void heapify(int[] arr, int n, int i) {
        int largest = i;
        int left = 2 * i + 1;
        int right = 2 * i + 2;

        if (left < n && arr[left] > arr[largest]) largest = left;
        if (right < n && arr[right] > arr[largest]) largest = right;

        if (largest != i) {
            int swap = arr[i];
            arr[i] = arr[largest];
            arr[largest] = swap;
            heapify(arr, n, largest);
        }
    }
}`,
    c: `void heapify(int arr[], int n, int i) {
    int largest = i;
    int left = 2 * i + 1;
    int right = 2 * i + 2;

    if (left < n && arr[left] > arr[largest]) largest = left;
    if (right < n && arr[right] > arr[largest]) largest = right;

    if (largest != i) {
        int swap = arr[i];
        arr[i] = arr[largest];
        arr[largest] = swap;
        heapify(arr, n, largest);
    }
}

void heapSort(int arr[], int n) {
    for (int i = n / 2 - 1; i >= 0; i--) {
        heapify(arr, n, i);
    }
    for (int i = n - 1; i > 0; i--) {
        int temp = arr[0];
        arr[0] = arr[i];
        arr[i] = temp;
        heapify(arr, i, 0);
    }
}`,
    cpp: `#include <vector>
#include <utility>

void heapify(std::vector<int>& arr, int n, int i) {
    int largest = i;
    int left = 2 * i + 1;
    int right = 2 * i + 2;

    if (left < n && arr[left] > arr[largest]) largest = left;
    if (right < n && arr[right] > arr[largest]) largest = right;

    if (largest != i) {
        std::swap(arr[i], arr[largest]);
        heapify(arr, n, largest);
    }
}

void heapSort(std::vector<int>& arr) {
    int n = arr.size();
    for (int i = n / 2 - 1; i >= 0; i--) {
        heapify(arr, n, i);
    }
    for (int i = n - 1; i > 0; i--) {
        std::swap(arr[0], arr[i]);
        heapify(arr, i, 0);
    }
}`,
    python: `def heap_sort(arr: list[int]) -> list[int]:
    """In-place Heap Sort using max-heap structure."""
    n = len(arr)

    # Build max heap
    for i in range(n // 2 - 1, -1, -1):
        _heapify(arr, n, i)

    # Extract elements from heap
    for i in range(n - 1, 0, -1):
        arr[0], arr[i] = arr[i], arr[0]
        _heapify(arr, i, 0)
    return arr

def _heapify(arr: list[int], n: int, i: int) -> None:
    largest = i
    left = 2 * i + 1
    right = 2 * i + 2

    if left < n and arr[left] > arr[largest]:
        largest = left
    if right < n and arr[right] > arr[largest]:
        largest = right

    if largest != i:
        arr[i], arr[largest] = arr[largest], arr[i]
        _heapify(arr, n, largest)`,
    javascript: `/**
 * In-place Heap Sort
 * @param {number[]} arr
 * @returns {number[]}
 */
export function heapSort(arr) {
  const n = arr.length;

  // Build max heap
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(arr, n, i);
  }

  // Extract elements from heap
  for (let i = n - 1; i > 0; i--) {
    const temp = arr[0];
    arr[0] = arr[i];
    arr[i] = temp;
    heapify(arr, i, 0);
  }

  return arr;
}

function heapify(arr, n, i) {
  let largest = i;
  const left = 2 * i + 1;
  const right = 2 * i + 2;

  if (left < n && arr[left] > arr[largest]) largest = left;
  if (right < n && arr[right] > arr[largest]) largest = right;

  if (largest !== i) {
    const temp = arr[i];
    arr[i] = arr[largest];
    arr[largest] = temp;
    heapify(arr, n, largest);
  }
}`
  },

  // =========================================================================
  // 7. SHELL SORT
  // =========================================================================
  shell: {
    java: `public class ShellSort {
    public static void shellSort(int[] arr) {
        int n = arr.length;
        // Knuth's gap sequence: 1, 4, 13, 40...
        int gap = 1;
        while (gap <= n / 3) {
            gap = gap * 3 + 1;
        }

        while (gap > 0) {
            for (int i = gap; i < n; i++) {
                int temp = arr[i];
                int j = i;
                while (j >= gap && arr[j - gap] > temp) {
                    arr[j] = arr[j - gap];
                    j -= gap;
                }
                arr[j] = temp;
            }
            gap = (gap - 1) / 3;
        }
    }
}`,
    c: `void shellSort(int arr[], int n) {
    int gap = 1;
    while (gap <= n / 3) {
        gap = gap * 3 + 1;
    }
    while (gap > 0) {
        for (int i = gap; i < n; i++) {
            int temp = arr[i];
            int j = i;
            while (j >= gap && arr[j - gap] > temp) {
                arr[j] = arr[j - gap];
                j -= gap;
            }
            arr[j] = temp;
        }
        gap = (gap - 1) / 3;
    }
}`,
    cpp: `#include <vector>

void shellSort(std::vector<int>& arr) {
    int n = arr.size();
    int gap = 1;
    while (gap <= n / 3) {
        gap = gap * 3 + 1;
    }
    while (gap > 0) {
        for (int i = gap; i < n; i++) {
            int temp = arr[i];
            int j = i;
            while (j >= gap && arr[j - gap] > temp) {
                arr[j] = arr[j - gap];
                j -= gap;
            }
            arr[j] = temp;
        }
        gap = (gap - 1) / 3;
    }
}`,
    python: `def shell_sort(arr: list[int]) -> list[int]:
    """In-place Shell Sort using Knuth's gap sequence."""
    n = len(arr)
    gap = 1
    while gap <= n // 3:
        gap = gap * 3 + 1

    while gap > 0:
        for i in range(gap, n):
            temp = arr[i]
            j = i
            while j >= gap and arr[j - gap] > temp:
                arr[j] = arr[j - gap]
                j -= gap
            arr[j] = temp
        gap = (gap - 1) // 3
    return arr`,
    javascript: `/**
 * In-place Shell Sort using Knuth's gap sequence
 * @param {number[]} arr
 * @returns {number[]}
 */
export function shellSort(arr) {
  const n = arr.length;
  let gap = 1;
  while (gap <= Math.floor(n / 3)) {
    gap = gap * 3 + 1;
  }

  while (gap > 0) {
    for (let i = gap; i < n; i++) {
      const temp = arr[i];
      let j = i;
      while (j >= gap && arr[j - gap] > temp) {
        arr[j] = arr[j - gap];
        j -= gap;
      }
      arr[j] = temp;
    }
    gap = Math.floor((gap - 1) / 3);
  }

  return arr;
}`
  },

  // =========================================================================
  // 8. COUNTING SORT
  // =========================================================================
  counting: {
    java: `public class CountingSort {
    public static void countingSort(int[] arr) {
        if (arr.length <= 1) return;
        int min = arr[0], max = arr[0];
        for (int v : arr) {
            if (v < min) min = v;
            if (v > max) max = v;
        }

        int range = max - min + 1;
        int[] count = new int[range];
        int[] output = new int[arr.length];

        for (int v : arr) count[v - min]++;
        for (int i = 1; i < range; i++) count[i] += count[i - 1];

        // Traverse backwards to preserve stability
        for (int i = arr.length - 1; i >= 0; i--) {
            int v = arr[i];
            output[count[v - min] - 1] = v;
            count[v - min]--;
        }

        System.arraycopy(output, 0, arr, 0, arr.length);
    }
}`,
    c: `#include <stdlib.h>

void countingSort(int arr[], int n) {
    if (n <= 1) return;
    int min = arr[0], max = arr[0];
    for (int i = 1; i < n; i++) {
        if (arr[i] < min) min = arr[i];
        if (arr[i] > max) max = arr[i];
    }

    int range = max - min + 1;
    int *count = (int*)calloc(range, sizeof(int));
    int *output = (int*)malloc(n * sizeof(int));

    for (int i = 0; i < n; i++) count[arr[i] - min]++;
    for (int i = 1; i < range; i++) count[i] += count[i - 1];

    for (int i = n - 1; i >= 0; i--) {
        output[count[arr[i] - min] - 1] = arr[i];
        count[arr[i] - min]--;
    }

    for (int i = 0; i < n; i++) arr[i] = output[i];

    free(count);
    free(output);
}`,
    cpp: `#include <vector>
#include <algorithm>

void countingSort(std::vector<int>& arr) {
    int n = arr.size();
    if (n <= 1) return;

    auto [minIt, maxIt] = std::minmax_element(arr.begin(), arr.end());
    int min = *minIt, max = *maxIt;
    int range = max - min + 1;

    std::vector<int> count(range, 0);
    std::vector<int> output(n);

    for (int v : arr) count[v - min]++;
    for (int i = 1; i < range; i++) count[i] += count[i - 1];

    for (int i = n - 1; i >= 0; i--) {
        output[count[arr[i] - min] - 1] = arr[i];
        count[arr[i] - min]--;
    }

    arr = output;
}`,
    python: `def counting_sort(arr: list[int]) -> list[int]:
    """Stable Counting Sort handling positive and negative integers."""
    if len(arr) <= 1:
        return arr

    min_val, max_val = min(arr), max(arr)
    count_range = max_val - min_val + 1
    count = [0] * count_range
    output = [0] * len(arr)

    for v in arr:
        count[v - min_val] += 1
    for i in range(1, count_range):
        count[i] += count[i - 1]

    # Iterate backwards for stable ordering
    for v in reversed(arr):
        output[count[v - min_val] - 1] = v
        count[v - min_val] -= 1

    for i in range(len(arr)):
        arr[i] = output[i]
    return arr`,
    javascript: `/**
 * Stable Counting Sort supporting negative and positive integers
 * @param {number[]} arr
 * @returns {number[]}
 */
export function countingSort(arr) {
  const n = arr.length;
  if (n <= 1) return arr;

  let min = arr[0], max = arr[0];
  for (let i = 1; i < n; i++) {
    if (arr[i] < min) min = arr[i];
    if (arr[i] > max) max = arr[i];
  }

  const range = max - min + 1;
  const count = new Array(range).fill(0);
  const output = new Array(n);

  for (let i = 0; i < n; i++) count[arr[i] - min]++;
  for (let i = 1; i < range; i++) count[i] += count[i - 1];

  for (let i = n - 1; i >= 0; i--) {
    const val = arr[i];
    output[count[val - min] - 1] = val;
    count[val - min]--;
  }

  for (let i = 0; i < n; i++) arr[i] = output[i];
  return arr;
}`
  },

  // =========================================================================
  // 9. RADIX SORT
  // =========================================================================
  radix: {
    java: `public class RadixSort {
    public static void radixSort(int[] arr) {
        if (arr.length <= 1) return;
        // Separate negatives and non-negatives
        java.util.List<Integer> neg = new java.util.ArrayList<>();
        java.util.List<Integer> pos = new java.util.ArrayList<>();
        for (int v : arr) {
            if (v < 0) neg.add(-v);
            else pos.add(v);
        }

        if (!pos.isEmpty()) radixSortNonNegative(pos);
        if (!neg.isEmpty()) radixSortNonNegative(neg);

        int idx = 0;
        // Negatives reversed with minus sign
        for (int i = neg.size() - 1; i >= 0; i--) arr[idx++] = -neg.get(i);
        for (int v : pos) arr[idx++] = v;
    }

    private static void radixSortNonNegative(java.util.List<Integer> list) {
        int max = 0;
        for (int v : list) if (v > max) max = v;

        for (int exp = 1; max / exp > 0; exp *= 10) {
            int[] output = new int[list.size()];
            int[] count = new int[10];

            for (int v : list) count[(v / exp) % 10]++;
            for (int i = 1; i < 10; i++) count[i] += count[i - 1];

            for (int i = list.size() - 1; i >= 0; i--) {
                int digit = (list.get(i) / exp) % 10;
                output[count[digit] - 1] = list.get(i);
                count[digit]--;
            }
            for (int i = 0; i < list.size(); i++) list.set(i, output[i]);
        }
    }
}`,
    c: `#include <stdlib.h>

static void countSortForRadix(long long arr[], int n, long long exp) {
    long long *output = (long long*)malloc((size_t)n * sizeof(long long));
    int count[10] = {0};

    for (int i = 0; i < n; i++) count[(arr[i] / exp) % 10]++;
    for (int i = 1; i < 10; i++) count[i] += count[i - 1];

    // Traverse backwards so LSD passes preserve stability
    for (int i = n - 1; i >= 0; i--) {
        int digit = (int)((arr[i] / exp) % 10);
        output[count[digit] - 1] = arr[i];
        count[digit]--;
    }

    for (int i = 0; i < n; i++) arr[i] = output[i];
    free(output);
}

static void radixSortNonNeg(long long arr[], int n) {
    if (n <= 1) return;
    long long maxVal = arr[0];
    for (int i = 1; i < n; i++) {
        if (arr[i] > maxVal) maxVal = arr[i];
    }
    for (long long exp = 1; maxVal / exp > 0; exp *= 10) {
        countSortForRadix(arr, n, exp);
    }
}

void radixSort(int arr[], int n) {
    if (n <= 1) return;

    // Partition negatives and non-negatives so signed values sort cleanly
    long long *neg = (long long*)malloc((size_t)n * sizeof(long long));
    long long *pos = (long long*)malloc((size_t)n * sizeof(long long));
    int negCount = 0, posCount = 0;

    for (int i = 0; i < n; i++) {
        if (arr[i] < 0) neg[negCount++] = -(long long)arr[i];
        else pos[posCount++] = (long long)arr[i];
    }

    radixSortNonNeg(neg, negCount);
    radixSortNonNeg(pos, posCount);

    int idx = 0;
    for (int i = negCount - 1; i >= 0; i--) arr[idx++] = (int)(-neg[i]);
    for (int i = 0; i < posCount; i++) arr[idx++] = (int)pos[i];

    free(neg);
    free(pos);
}`,
    cpp: `#include <vector>
#include <algorithm>

void countSortForRadix(std::vector<long long>& arr, long long exp) {
    int n = static_cast<int>(arr.size());
    std::vector<long long> output(n);
    int count[10] = {0};

    for (long long v : arr) count[(v / exp) % 10]++;
    for (int i = 1; i < 10; i++) count[i] += count[i - 1];

    // Traverse backwards to preserve relative order of ties
    for (int i = n - 1; i >= 0; i--) {
        int digit = static_cast<int>((arr[i] / exp) % 10);
        output[count[digit] - 1] = arr[i];
        count[digit]--;
    }

    arr = std::move(output);
}

void radixSortNonNeg(std::vector<long long>& arr) {
    if (arr.size() <= 1) return;
    long long maxVal = *std::max_element(arr.begin(), arr.end());
    for (long long exp = 1; maxVal / exp > 0; exp *= 10) {
        countSortForRadix(arr, exp);
    }
}

void radixSort(std::vector<int>& arr) {
    if (arr.size() <= 1) return;

    std::vector<long long> neg, pos;
    for (int v : arr) {
        if (v < 0) neg.push_back(-static_cast<long long>(v));
        else pos.push_back(static_cast<long long>(v));
    }

    radixSortNonNeg(neg);
    radixSortNonNeg(pos);

    int idx = 0;
    for (int i = static_cast<int>(neg.size()) - 1; i >= 0; i--) {
        arr[idx++] = static_cast<int>(-neg[i]);
    }
    for (long long v : pos) {
        arr[idx++] = static_cast<int>(v);
    }
}`,
    python: `def radix_sort(arr: list[int]) -> list[int]:
    """LSD Radix Sort for base-10 integers."""
    if len(arr) <= 1:
        return arr

    # Support negative numbers by partitioning
    neg = [-x for x in arr if x < 0]
    pos = [x for x in arr if x >= 0]

    def _sort_pos(items: list[int]) -> list[int]:
        if not items:
            return items
        max_val = max(items)
        exp = 1
        while max_val // exp > 0:
            count = [0] * 10
            output = [0] * len(items)
            for v in items:
                count[(v // exp) % 10] += 1
            for i in range(1, 10):
                count[i] += count[i - 1]
            for v in reversed(items):
                digit = (v // exp) % 10
                output[count[digit] - 1] = v
                count[digit] -= 1
            items = output
            exp *= 10
        return items

    sorted_neg = [-x for x in reversed(_sort_pos(neg))]
    sorted_pos = _sort_pos(pos)
    arr[:] = sorted_neg + sorted_pos
    return arr`,
    javascript: `/**
 * LSD Radix Sort supporting negative and positive integers
 * @param {number[]} arr
 * @returns {number[]}
 */
export function radixSort(arr) {
  if (arr.length <= 1) return arr;

  const neg = [];
  const pos = [];
  for (const v of arr) {
    if (v < 0) neg.push(-v);
    else pos.push(v);
  }

  function sortNonNeg(items) {
    if (items.length === 0) return items;
    let max = Math.max(...items);
    for (let exp = 1; Math.floor(max / exp) > 0; exp *= 10) {
      const count = new Array(10).fill(0);
      const output = new Array(items.length);
      for (const v of items) count[Math.floor(v / exp) % 10]++;
      for (let i = 1; i < 10; i++) count[i] += count[i - 1];
      for (let i = items.length - 1; i >= 0; i--) {
        const d = Math.floor(items[i] / exp) % 10;
        output[count[d] - 1] = items[i];
        count[d]--;
      }
      for (let i = 0; i < items.length; i++) items[i] = output[i];
    }
    return items;
  }

  const sortedNeg = sortNonNeg(neg).reverse().map(x => -x);
  const sortedPos = sortNonNeg(pos);
  const combined = sortedNeg.concat(sortedPos);
  for (let i = 0; i < arr.length; i++) arr[i] = combined[i];
  return arr;
}`
  },

  // =========================================================================
  // 10. BUCKET SORT
  // =========================================================================
  bucket: {
    java: `public class BucketSort {
    public static void bucketSort(int[] arr) {
        if (arr.length <= 1) return;
        int min = arr[0], max = arr[0];
        for (int v : arr) {
            if (v < min) min = v;
            if (v > max) max = v;
        }
        if (min == max) return;

        int bucketCount = Math.max(1, arr.length / 2);
        java.util.List<java.util.List<Integer>> buckets = new java.util.ArrayList<>();
        for (int i = 0; i < bucketCount; i++) {
            buckets.add(new java.util.ArrayList<>());
        }

        // Scatter elements into buckets (double arithmetic prevents range overflow)
        double range = ((double)max - (double)min + 1.0) / bucketCount;
        for (int v : arr) {
            int bIdx = (int)(((double)v - (double)min) / range);
            if (bIdx >= bucketCount) bIdx = bucketCount - 1;
            buckets.get(bIdx).add(v);
        }

        // Sort each individual bucket and gather
        int idx = 0;
        for (java.util.List<Integer> b : buckets) {
            java.util.Collections.sort(b);
            for (int v : b) arr[idx++] = v;
        }
    }
}`,
    c: `#include <stdlib.h>

static int compareInt(const void *a, const void *b) {
    return (*(int*)a - *(int*)b);
}

void bucketSort(int arr[], int n) {
    if (n <= 1) return;
    int min = arr[0], max = arr[0];
    for (int i = 1; i < n; i++) {
        if (arr[i] < min) min = arr[i];
        if (arr[i] > max) max = arr[i];
    }
    if (min == max) return;

    int bucketCount = n > 5 ? n / 2 : 3;
    int **buckets = (int**)malloc(bucketCount * sizeof(int*));
    int *sizes = (int*)calloc(bucketCount, sizeof(int));
    int *caps = (int*)malloc(bucketCount * sizeof(int));

    for (int i = 0; i < bucketCount; i++) {
        caps[i] = 4;
        buckets[i] = (int*)malloc(caps[i] * sizeof(int));
    }

    double range = ((double)max - (double)min + 1.0) / bucketCount;
    for (int i = 0; i < n; i++) {
        int b = (int)(((double)arr[i] - (double)min) / range);
        if (b >= bucketCount) b = bucketCount - 1;
        if (sizes[b] >= caps[b]) {
            caps[b] *= 2;
            buckets[b] = (int*)realloc(buckets[b], caps[b] * sizeof(int));
        }
        buckets[b][sizes[b]++] = arr[i];
    }

    int idx = 0;
    for (int i = 0; i < bucketCount; i++) {
        qsort(buckets[i], sizes[i], sizeof(int), compareInt);
        for (int j = 0; j < sizes[i]; j++) {
            arr[idx++] = buckets[i][j];
        }
        free(buckets[i]);
    }
    free(buckets);
    free(sizes);
    free(caps);
}`,
    cpp: `#include <vector>
#include <algorithm>

void bucketSort(std::vector<int>& arr) {
    int n = arr.size();
    if (n <= 1) return;

    auto [minIt, maxIt] = std::minmax_element(arr.begin(), arr.end());
    int min = *minIt, max = *maxIt;
    if (min == max) return;

    int bucketCount = std::max(1, n / 2);
    std::vector<std::vector<int>> buckets(bucketCount);
    double range = (static_cast<double>(max) - static_cast<double>(min) + 1.0) / bucketCount;

    for (int v : arr) {
        int b = static_cast<int>((static_cast<double>(v) - static_cast<double>(min)) / range);
        if (b >= bucketCount) b = bucketCount - 1;
        buckets[b].push_back(v);
    }

    int idx = 0;
    for (auto& b : buckets) {
        std::sort(b.begin(), b.end());
        for (int v : b) arr[idx++] = v;
    }
}`,
    python: `def bucket_sort(arr: list[int]) -> list[int]:
    """Distribution Bucket Sort with insertion-sorted buckets."""
    if len(arr) <= 1:
        return arr

    min_val, max_val = min(arr), max(arr)
    if min_val == max_val:
        return arr

    bucket_count = max(1, len(arr) // 2)
    buckets = [[] for _ in range(bucket_count)]
    range_span = (max_val - min_val + 1) / bucket_count

    for v in arr:
        b_idx = int((v - min_val) / range_span)
        if b_idx >= bucket_count:
            b_idx = bucket_count - 1
        buckets[b_idx].append(v)

    idx = 0
    for b in buckets:
        b.sort()
        for v in b:
            arr[idx] = v
            idx += 1
    return arr`,
    javascript: `/**
 * Distribution Bucket Sort
 * @param {number[]} arr
 * @returns {number[]}
 */
export function bucketSort(arr) {
  const n = arr.length;
  if (n <= 1) return arr;

  let min = arr[0], max = arr[0];
  for (let i = 1; i < n; i++) {
    if (arr[i] < min) min = arr[i];
    if (arr[i] > max) max = arr[i];
  }
  if (min === max) return arr;

  const bucketCount = Math.max(1, Math.floor(n / 2));
  const buckets = Array.from({ length: bucketCount }, () => []);
  const range = (max - min + 1) / bucketCount;

  for (let i = 0; i < n; i++) {
    let b = Math.floor((arr[i] - min) / range);
    if (b >= bucketCount) b = bucketCount - 1;
    buckets[b].push(arr[i]);
  }

  let idx = 0;
  for (const b of buckets) {
    b.sort((x, y) => x - y);
    for (const v of b) arr[idx++] = v;
  }
  return arr;
}`
  },

  // =========================================================================
  // 11. COCKTAIL SORT (Bidirectional Bubble Sort)
  // =========================================================================
  cocktail: {
    java: `public class CocktailSort {
    public static void cocktailSort(int[] arr) {
        boolean swapped = true;
        int start = 0;
        int end = arr.length - 1;

        while (swapped) {
            swapped = false;
            // Forward pass (left to right)
            for (int i = start; i < end; i++) {
                if (arr[i] > arr[i + 1]) {
                    int temp = arr[i];
                    arr[i] = arr[i + 1];
                    arr[i + 1] = temp;
                    swapped = true;
                }
            }
            if (!swapped) break;

            swapped = false;
            end--;

            // Backward pass (right to left)
            for (int i = end - 1; i >= start; i--) {
                if (arr[i] > arr[i + 1]) {
                    int temp = arr[i];
                    arr[i] = arr[i + 1];
                    arr[i + 1] = temp;
                    swapped = true;
                }
            }
            start++;
        }
    }
}`,
    c: `#include <stdbool.h>

void cocktailSort(int arr[], int n) {
    bool swapped = true;
    int start = 0;
    int end = n - 1;

    while (swapped) {
        swapped = false;
        for (int i = start; i < end; i++) {
            if (arr[i] > arr[i + 1]) {
                int temp = arr[i];
                arr[i] = arr[i + 1];
                arr[i + 1] = temp;
                swapped = true;
            }
        }
        if (!swapped) break;

        swapped = false;
        end--;

        for (int i = end - 1; i >= start; i--) {
            if (arr[i] > arr[i + 1]) {
                int temp = arr[i];
                arr[i] = arr[i + 1];
                arr[i + 1] = temp;
                swapped = true;
            }
        }
        start++;
    }
}`,
    cpp: `#include <vector>
#include <utility>

void cocktailSort(std::vector<int>& arr) {
    bool swapped = true;
    int start = 0;
    int end = arr.size() - 1;

    while (swapped) {
        swapped = false;
        for (int i = start; i < end; i++) {
            if (arr[i] > arr[i + 1]) {
                std::swap(arr[i], arr[i + 1]);
                swapped = true;
            }
        }
        if (!swapped) break;

        swapped = false;
        end--;

        for (int i = end - 1; i >= start; i--) {
            if (arr[i] > arr[i + 1]) {
                std::swap(arr[i], arr[i + 1]);
                swapped = true;
            }
        }
        start++;
    }
}`,
    python: `def cocktail_sort(arr: list[int]) -> list[int]:
    """Bidirectional Bubble Sort eliminating turtles and rabbits."""
    swapped = True
    start = 0
    end = len(arr) - 1

    while swapped:
        swapped = False
        # Forward pass (moves largest to end)
        for i in range(start, end):
            if arr[i] > arr[i + 1]:
                arr[i], arr[i + 1] = arr[i + 1], arr[i]
                swapped = True
        if not swapped:
            break

        swapped = False
        end -= 1

        # Backward pass (moves smallest to start)
        for i in range(end - 1, start - 1, -1):
            if arr[i] > arr[i + 1]:
                arr[i], arr[i + 1] = arr[i + 1], arr[i]
                swapped = True
        start += 1

    return arr`,
    javascript: `/**
 * Bidirectional Cocktail Shaker Sort
 * @param {number[]} arr
 * @returns {number[]}
 */
export function cocktailSort(arr) {
  let swapped = true;
  let start = 0;
  let end = arr.length - 1;

  while (swapped) {
    swapped = false;
    for (let i = start; i < end; i++) {
      if (arr[i] > arr[i + 1]) {
        const temp = arr[i];
        arr[i] = arr[i + 1];
        arr[i + 1] = temp;
        swapped = true;
      }
    }
    if (!swapped) break;

    swapped = false;
    end--;

    for (let i = end - 1; i >= start; i--) {
      if (arr[i] > arr[i + 1]) {
        const temp = arr[i];
        arr[i] = arr[i + 1];
        arr[i + 1] = temp;
        swapped = true;
      }
    }
    start++;
  }

  return arr;
}`
  },

  // =========================================================================
  // 12. TIM SORT
  // =========================================================================
  tim: {
    java: `public class TimSort {
    private static final int RUN = 32;

    public static void timSort(int[] arr) {
        int n = arr.length;

        // 1. Sort individual runs of size RUN using Insertion Sort
        for (int i = 0; i < n; i += RUN) {
            insertionSort(arr, i, Math.min(i + RUN - 1, n - 1));
        }

        // 2. Merge runs doubling size each iteration
        for (int size = RUN; size < n; size *= 2) {
            for (int left = 0; left < n; left += 2 * size) {
                int mid = left + size - 1;
                int right = Math.min(left + 2 * size - 1, n - 1);
                if (mid < right) {
                    merge(arr, left, mid, right);
                }
            }
        }
    }

    private static void insertionSort(int[] arr, int left, int right) {
        for (int i = left + 1; i <= right; i++) {
            int key = arr[i];
            int j = i - 1;
            while (j >= left && arr[j] > key) {
                arr[j + 1] = arr[j];
                j--;
            }
            arr[j + 1] = key;
        }
    }

    private static void merge(int[] arr, int l, int m, int r) {
        int len1 = m - l + 1, len2 = r - m;
        int[] left = new int[len1];
        int[] right = new int[len2];

        System.arraycopy(arr, l, left, 0, len1);
        System.arraycopy(arr, m + 1, right, 0, len2);

        int i = 0, j = 0, k = l;
        while (i < len1 && j < len2) {
            if (left[i] <= right[j]) arr[k++] = left[i++];
            else arr[k++] = right[j++];
        }
        while (i < len1) arr[k++] = left[i++];
        while (j < len2) arr[k++] = right[j++];
    }
}`,
    c: `#include <stdlib.h>

#define RUN 32

static void insertionSortTim(int arr[], int left, int right) {
    for (int i = left + 1; i <= right; i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= left && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}

static void mergeTim(int arr[], int l, int m, int r) {
    int len1 = m - l + 1, len2 = r - m;
    int *left = (int*)malloc(len1 * sizeof(int));
    int *right = (int*)malloc(len2 * sizeof(int));

    for (int i = 0; i < len1; i++) left[i] = arr[l + i];
    for (int i = 0; i < len2; i++) right[i] = arr[m + 1 + i];

    int i = 0, j = 0, k = l;
    while (i < len1 && j < len2) {
        if (left[i] <= right[j]) arr[k++] = left[i++];
        else arr[k++] = right[j++];
    }
    while (i < len1) arr[k++] = left[i++];
    while (j < len2) arr[k++] = right[j++];

    free(left);
    free(right);
}

void timSort(int arr[], int n) {
    for (int i = 0; i < n; i += RUN) {
        int end = i + RUN - 1 < n - 1 ? i + RUN - 1 : n - 1;
        insertionSortTim(arr, i, end);
    }
    for (int size = RUN; size < n; size *= 2) {
        for (int left = 0; left < n; left += 2 * size) {
            int mid = left + size - 1;
            int right = left + 2 * size - 1 < n - 1 ? left + 2 * size - 1 : n - 1;
            if (mid < right) {
                mergeTim(arr, left, mid, right);
            }
        }
    }
}`,
    cpp: `#include <vector>
#include <algorithm>

const int RUN = 32;

void insertionSortTim(std::vector<int>& arr, int left, int right) {
    for (int i = left + 1; i <= right; i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= left && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}

void mergeTim(std::vector<int>& arr, int l, int m, int r) {
    std::vector<int> left(arr.begin() + l, arr.begin() + m + 1);
    std::vector<int> right(arr.begin() + m + 1, arr.begin() + r + 1);

    int i = 0, j = 0, k = l;
    int len1 = left.size(), len2 = right.size();

    while (i < len1 && j < len2) {
        if (left[i] <= right[j]) arr[k++] = left[i++];
        else arr[k++] = right[j++];
    }
    while (i < len1) arr[k++] = left[i++];
    while (j < len2) arr[k++] = right[j++];
}

void timSort(std::vector<int>& arr) {
    int n = arr.size();
    for (int i = 0; i < n; i += RUN) {
        insertionSortTim(arr, i, std::min(i + RUN - 1, n - 1));
    }
    for (int size = RUN; size < n; size *= 2) {
        for (int left = 0; left < n; left += 2 * size) {
            int mid = left + size - 1;
            int right = std::min(left + 2 * size - 1, n - 1);
            if (mid < right) {
                mergeTim(arr, left, mid, right);
            }
        }
    }
}`,
    python: `RUN = 32

def tim_sort(arr: list[int]) -> list[int]:
    """Hybrid TimSort combining Insertion Sort runs with Merge Sort."""
    n = len(arr)

    # 1. Sort individual runs using Insertion Sort
    for i in range(0, n, RUN):
        _insertion_sort(arr, i, min(i + RUN - 1, n - 1))

    # 2. Merge sorted runs
    size = RUN
    while size < n:
        for left in range(0, n, 2 * size):
            mid = left + size - 1
            right = min(left + 2 * size - 1, n - 1)
            if mid < right:
                _merge(arr, left, mid, right)
        size *= 2
    return arr

def _insertion_sort(arr: list[int], left: int, right: int) -> None:
    for i in range(left + 1, right + 1):
        key = arr[i]
        j = i - 1
        while j >= left and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1
        arr[j + 1] = key

def _merge(arr: list[int], l: int, m: int, r: int) -> None:
    left_part = arr[l:m + 1]
    right_part = arr[m + 1:r + 1]
    i = j = 0
    k = l
    while i < len(left_part) and j < len(right_part):
        if left_part[i] <= right_part[j]:
            arr[k] = left_part[i]
            i += 1
        else:
            arr[k] = right_part[j]
            j += 1
        k += 1
    while i < len(left_part):
        arr[k] = left_part[i]
        i += 1
        k += 1
    while j < len(right_part):
        arr[k] = right_part[j]
        j += 1
        k += 1`,
    javascript: `const RUN = 32;

/**
 * Hybrid TimSort combining Insertion Sort runs with Merge Sort
 * @param {number[]} arr
 * @returns {number[]}
 */
export function timSort(arr) {
  const n = arr.length;

  for (let i = 0; i < n; i += RUN) {
    insertionSortRun(arr, i, Math.min(i + RUN - 1, n - 1));
  }

  for (let size = RUN; size < n; size *= 2) {
    for (let left = 0; left < n; left += 2 * size) {
      const mid = left + size - 1;
      const right = Math.min(left + 2 * size - 1, n - 1);
      if (mid < right) {
        mergeRuns(arr, left, mid, right);
      }
    }
  }

  return arr;
}

function insertionSortRun(arr, left, right) {
  for (let i = left + 1; i <= right; i++) {
    const key = arr[i];
    let j = i - 1;
    while (j >= left && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }
}

function mergeRuns(arr, l, m, r) {
  const left = arr.slice(l, m + 1);
  const right = arr.slice(m + 1, r + 1);
  let i = 0, j = 0, k = l;
  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) arr[k++] = left[i++];
    else arr[k++] = right[j++];
  }
  while (i < left.length) arr[k++] = left[i++];
  while (j < right.length) arr[k++] = right[j++];
}`
  }
};

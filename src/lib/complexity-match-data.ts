
export type ComplexityCategory = "O(1)" | "O(log n)" | "O(n)" | "O(n log n)" | "O(n^2)";

export type ComplexityItem = {
  id: number;
  name: string;
  category: ComplexityCategory;
};

export const complexityItems: ComplexityItem[] = [
  // O(1)
  { id: 1, name: "Accessing an element in an array by index", category: "O(1)" },
  { id: 2, name: "Push/Pop on a Stack (Array-based)", category: "O(1)" },
  { id: 3, name: "Enqueue/Dequeue on a Queue (Linked List-based)", category: "O(1)" },
  { id: 4, name: "Hash table insertion/lookup (average case)", category: "O(1)" },

  // O(log n)
  { id: 5, name: "Binary Search on a sorted array", category: "O(log n)" },
  { id: 6, name: "Finding an element in a balanced BST", category: "O(log n)" },
  { id: 7, name: "Heap insertion/deletion", category: "O(log n)" },
  
  // O(n)
  { id: 8, name: "Linear Search on an unsorted array", category: "O(n)" },
  { id: 9, name: "Traversing a linked list", category: "O(n)" },
  { id: 10, name: "Finding the max/min element in an unsorted array", category: "O(n)" },
  { id: 11, name: "Hash table insertion/lookup (worst case)", category: "O(n)" },

  // O(n log n)
  { id: 12, name: "Merge Sort", category: "O(n log n)" },
  { id: 13, name: "Heap Sort", category: "O(n log n)" },
  { id: 14, name: "Quick Sort (average case)", category: "O(n log n)" },

  // O(n^2)
  { id: 15, name: "Bubble Sort", category: "O(n^2)" },
  { id: 16, name: "Selection Sort", category: "O(n^2)" },
  { id: 17, name: "Insertion Sort (worst case)", category: "O(n^2)" },
  { id: 18, name: "Quick Sort (worst case)", category: "O(n^2)" },
];

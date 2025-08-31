
export type Scenario = {
  id: number;
  scenario: string;
  options: string[];
  correct: string;
};

export const algoRaceScenarios: Scenario[] = [
  {
    id: 1,
    scenario: "You need to sort a nearly sorted array of 1 million integers.",
    options: ["Quick Sort", "Bubble Sort", "Insertion Sort", "Merge Sort"],
    correct: "Insertion Sort"
  },
  {
    id: 2,
    scenario: "Find a specific username in a database of 1 billion sorted usernames.",
    options: ["Linear Search", "Binary Search", "Depth-First Search", "Hashing"],
    correct: "Binary Search"
  },
  {
    id: 3,
    scenario: "You need to find the shortest path from your home to every other house in your city on a map.",
    options: ["Dijkstra's Algorithm", "Floyd-Warshall Algorithm", "Kruskal's Algorithm", "Prim's Algorithm"],
    correct: "Dijkstra's Algorithm"
  },
  {
    id: 4,
    scenario: "A social network needs to recommend friends to a user by finding friends of friends.",
    options: ["Breadth-First Search (BFS)", "Depth-First Search (DFS)", "Topological Sort", "Binary Search"],
    correct: "Breadth-First Search (BFS)"
  },
  {
    id: 5,
    scenario: "You are sorting a small array of 10-15 elements. Simplicity of implementation is key.",
    options: ["Heap Sort", "Quick Sort", "Selection Sort", "Radix Sort"],
    correct: "Selection Sort"
  },
  {
    id: 6,
    scenario: "You need to guarantee a worst-case sorting time complexity of O(n log n) for a large dataset.",
    options: ["Quick Sort", "Merge Sort", "Bubble Sort", "Insertion Sort"],
    correct: "Merge Sort"
  },
  {
    id: 7,
    scenario: "You're writing a function to check if a Sudoku board is valid.",
    options: ["Backtracking", "Dynamic Programming", "Greedy Algorithm", "Divide and Conquer"],
    correct: "Backtracking"
  },
  {
    id: 8,
    scenario: "You need to find the shortest path between all pairs of cities in a small country.",
    options: ["Dijkstra's Algorithm", "Floyd-Warshall Algorithm", "A* Search Algorithm", "BFS"],
    correct: "Floyd-Warshall Algorithm"
  }
];

export type Category = "Array" | "Stack" | "Queue";

export type GameItem = {
  id: number;
  name: string;
  category: Category;
};

export const gameItems: GameItem[] = [
  { id: 1, name: "Accessing element by index (e.g., arr[5])", category: "Array" },
  { id: 2, name: "Function call execution context", category: "Stack" },
  { id: 3, name: "A line of customers at a ticket counter", category: "Queue" },
  { id: 4, name: "Undo/Redo functionality in a text editor", category: "Stack" },
  { id: 5, name: "A playlist in a music app (playing in order)", category: "Queue" },
  { id: 6, name: "Storing a fixed-size collection of elements", category: "Array" },
  { id: 7, name: "Browser history (Back button)", category: "Stack" },
  { id: 8, name: "Print job processing", category: "Queue" },
  { id: 9, name: "A grid in a spreadsheet", category: "Array" },
  { id: 10, name: "Reversing a string", category: "Stack" },
  { id: 11, name: "Breadth-First Search (BFS) in a graph", category: "Queue" },
  { id: 12, name: "A pixel buffer for an image", category: "Array" },
  { id: 13, name: "Checking for balanced parentheses", category: "Stack" },
  { id: 14, "name": "CPU task scheduling (Round Robin)", "category": "Queue"},
  { id: 15, "name": "A deck of cards (LIFO for dealing)", "category": "Stack"},
];

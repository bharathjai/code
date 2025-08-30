export type TreeNode = {
  value: number | null;
  id: string; // Unique ID for each node slot
  isLocked: boolean;
  children: [string | null, string | null]; // [left child id, right child id]
};

export type TreeLevel = string[]; // Array of node IDs in that level

export type TreeGameData = {
  nodes: Record<string, TreeNode>;
  levels: TreeLevel[];
  rootId: string;
  solution: Record<string, number>;
  options: number[];
};

export const treeGameData: TreeGameData = {
  rootId: "node-1",
  nodes: {
    // Level 0
    "node-1": { id: "node-1", value: 50, isLocked: true, children: ["node-2", "node-3"] },
    // Level 1
    "node-2": { id: "node-2", value: 25, isLocked: true, children: ["node-4", "node-5"] },
    "node-3": { id: "node-3", value: 75, isLocked: true, children: ["node-6", "node-7"] },
    // Level 2 - Some are now locked and parents
    "node-4": { id: "node-4", value: 15, isLocked: true, children: ["node-8", "node-9"] },
    "node-5": { id: "node-5", value: 35, isLocked: true, children: ["node-10", "node-11"] },
    "node-6": { id: "node-6", value: 65, isLocked: true, children: ["node-12", "node-13"] },
    "node-7": { id: "node-7", value: 85, isLocked: true, children: ["node-14", "node-15"] },
    // Level 3 - All are empty slots for the user to fill
    "node-8": { id: "node-8", value: null, isLocked: false, children: [null, null] },
    "node-9": { id: "node-9", value: null, isLocked: false, children: [null, null] },
    "node-10": { id: "node-10", value: null, isLocked: false, children: [null, null] },
    "node-11": { id: "node-11", value: null, isLocked: false, children: [null, null] },
    "node-12": { id: "node-12", value: null, isLocked: false, children: [null, null] },
    "node-13": { id: "node-13", value: null, isLocked: false, children: [null, null] },
    "node-14": { id: "node-14", value: null, isLocked: false, children: [null, null] },
    "node-15": { id: "node-15", value: null, isLocked: false, children: [null, null] },
  },
  levels: [
    ["node-1"],
    ["node-2", "node-3"],
    ["node-4", "node-5", "node-6", "node-7"],
    ["node-8", "node-9", "node-10", "node-11", "node-12", "node-13", "node-14", "node-15"],
  ],
  solution: {
    "node-8": 10,
    "node-9": 20,
    "node-10": 30,
    "node-11": 40,
    "node-12": 60,
    "node-13": 70,
    "node-14": 80,
    "node-15": 90,
  },
  options: [80, 20, 60, 40, 90, 10, 70, 30], // These will be draggable and need to be shuffled
};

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
    "node-1": { id: "node-1", value: 50, isLocked: true, children: ["node-2", "node-3"] },
    "node-2": { id: "node-2", value: 25, isLocked: true, children: ["node-4", "node-5"] },
    "node-3": { id: "node-3", value: 75, isLocked: true, children: ["node-6", "node-7"] },
    "node-4": { id: "node-4", value: null, isLocked: false, children: [null, null] },
    "node-5": { id: "node-5", value: null, isLocked: false, children: [null, null] },
    "node-6": { id: "node-6", value: null, isLocked: false, children: [null, null] },
    "node-7": { id: "node-7", value: null, isLocked: false, children: [null, null] },
  },
  levels: [
    ["node-1"],
    ["node-2", "node-3"],
    ["node-4", "node-5", "node-6", "node-7"],
  ],
  solution: {
    "node-4": 10,
    "node-5": 30,
    "node-6": 60,
    "node-7": 90,
  },
  options: [90, 10, 60, 30], // These will be draggable
};

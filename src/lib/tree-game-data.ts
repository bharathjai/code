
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

const challenge1: TreeGameData = {
    rootId: "c1-node-1",
    nodes: {
        "c1-node-1": { id: "c1-node-1", value: 20, isLocked: true, children: ["c1-node-2", "c1-node-3"] },
        "c1-node-2": { id: "c1-node-2", value: null, isLocked: false, children: [null, null] },
        "c1-node-3": { id: "c1-node-3", value: null, isLocked: false, children: [null, null] },
    },
    levels: [
        ["c1-node-1"],
        ["c1-node-2", "c1-node-3"],
    ],
    solution: {
        "c1-node-2": 10,
        "c1-node-3": 30,
    },
    options: [30, 10],
};

const challenge2: TreeGameData = {
    rootId: "c2-node-1",
    nodes: {
        "c2-node-1": { id: "c2-node-1", value: 100, isLocked: true, children: ["c2-node-2", "c2-node-3"] },
        "c2-node-2": { id: "c2-node-2", value: 50, isLocked: true, children: [null, "c2-node-4"] },
        "c2-node-3": { id: "c2-node-3", value: null, isLocked: false, children: [null, null] },
        "c2-node-4": { id: "c2-node-4", value: null, isLocked: false, children: [null, null] },
    },
    levels: [
        ["c2-node-1"],
        ["c2-node-2", "c2-node-3"],
        ["c2-node-4"],
    ],
    solution: {
        "c2-node-3": 150,
        "c2-node-4": 75,
    },
    options: [75, 150],
};

const challenge3: TreeGameData = {
    rootId: "c3-node-1",
    nodes: {
        "c3-node-1": { id: "c3-node-1", value: 70, isLocked: true, children: ["c3-node-2", "c3-node-3"] },
        "c3-node-2": { id: "c3-node-2", value: null, isLocked: false, children: ["c3-node-4", null] },
        "c3-node-3": { id: "c3-node-3", value: null, isLocked: false, children: [null, "c3-node-5"] },
        "c3-node-4": { id: "c3-node-4", value: null, isLocked: false, children: [null, null] },
        "c3-node-5": { id: "c3-node-5", value: null, isLocked: false, children: [null, null] },
    },
    levels: [
        ["c3-node-1"],
        ["c3-node-2", "c3-node-3"],
        ["c3-node-4", "c3-node-5"],
    ],
    solution: {
        "c3-node-2": 50,
        "c3-node-3": 90,
        "c3-node-4": 40,
        "c3-node-5": 110,
    },
    options: [110, 40, 90, 50],
};


export const treeGameChallenges: TreeGameData[] = [
  challenge1,
  challenge2,
  challenge3,
];

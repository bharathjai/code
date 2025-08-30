

export type TreeNode = {
  value: number | null;
  id: string; // Unique ID for each node slot
  isLocked: boolean;
  children: (string | null)[]; // Array of child node IDs
};

export type TreeLevel = string[]; // Array of node IDs in that level

export type TreeGameData = {
  type: 'BST' | 'MIN_HEAP' | 'MAX_HEAP';
  instructions: string;
  nodes: Record<string, TreeNode>;
  levels: TreeLevel[];
  rootId: string;
  solution: Record<string, number>;
  options: number[];
};

const bstChallenge: TreeGameData = {
    type: 'BST',
    instructions: 'Place the numbers to form a valid Binary Search Tree (BST).',
    rootId: "c1-node-1",
    nodes: {
        "c1-node-1": { id: "c1-node-1", value: 50, isLocked: true, children: ["c1-node-2", "c1-node-3"] },
        "c1-node-2": { id: "c1-node-2", value: null, isLocked: false, children: ["c1-node-4", null] },
        "c1-node-3": { id: "c1-node-3", value: null, isLocked: false, children: [null, "c1-node-5"] },
        "c1-node-4": { id: "c1-node-4", value: null, isLocked: false, children: [null, null] },
        "c1-node-5": { id: "c1-node-5", value: null, isLocked: false, children: [null, null] },
    },
    levels: [
        ["c1-node-1"],
        ["c1-node-2", "c1-node-3"],
        ["c1-node-4", "c1-node-5"],
    ],
    solution: {
        "c1-node-2": 30,
        "c1-node-3": 80,
        "c1-node-4": 20,
        "c1-node-5": 90,
    },
    options: [90, 20, 80, 30],
};

const minHeapChallenge: TreeGameData = {
    type: 'MIN_HEAP',
    instructions: 'Place the numbers to form a valid Min-Heap. The value of each node must be smaller than its children.',
    rootId: "c2-node-1",
    nodes: {
        "c2-node-1": { id: "c2-node-1", value: 10, isLocked: true, children: ["c2-node-2", "c2-node-3"] },
        "c2-node-2": { id: "c2-node-2", value: null, isLocked: false, children: ["c2-node-4", "c2-node-5"] },
        "c2-node-3": { id: "c2-node-3", value: null, isLocked: false, children: [null, null] },
        "c2-node-4": { id: "c2-node-4", value: null, isLocked: false, children: [null, null] },
        "c2-node-5": { id: "c2-node-5", value: null, isLocked: false, children: [null, null] },
    },
    levels: [
        ["c2-node-1"],
        ["c2-node-2", "c2-node-3"],
        ["c2-node-4", "c2-node-5"],
    ],
    solution: {
        "c2-node-2": 20,
        "c2-node-3": 15,
        "c2-node-4": 40,
        "c2-node-5": 30,
    },
    options: [30, 15, 40, 20],
};

const maxHeapChallenge: TreeGameData = {
    type: 'MAX_HEAP',
    instructions: 'Place the numbers to form a valid Max-Heap. The value of each node must be larger than its children.',
    rootId: "c3-node-1",
    nodes: {
        "c3-node-1": { id: "c3-node-1", value: 100, isLocked: true, children: ["c3-node-2", "c3-node-3"] },
        "c3-node-2": { id: "c3-node-2", value: null, isLocked: false, children: ["c3-node-4", null] },
        "c3-node-3": { id: "c3-node-3", value: null, isLocked: false, children: [null, null] },
        "c3-node-4": { id: "c3-node-4", value: null, isLocked: false, children: [null, null] },
    },
    levels: [
        ["c3-node-1"],
        ["c3-node-2", "c3-node-3"],
        ["c3-node-4"],
    ],
    solution: {
        "c3-node-2": 90,
        "c3-node-3": 80,
        "c3-node-4": 70,
    },
    options: [80, 70, 90],
};


export const treeGameChallenges: TreeGameData[] = [
  bstChallenge,
  minHeapChallenge,
  maxHeapChallenge,
];

    

export type TreeNode = {
  value: number | null;
  id: string; // Unique ID for each node slot
  isLocked: boolean;
  children: (string | null)[]; // Array of child node IDs
};

export type TreeLevel = string[]; // Array of node IDs in that level

export type TreeGameData = {
  id: string; // Unique ID for the challenge
  type: 'BST' | 'MIN_HEAP' | 'MAX_HEAP';
  instructions: string;
  nodes: Record<string, TreeNode>;
  levels: TreeLevel[];
  rootId: string;
  solution: Record<string, number>;
  options: number[];
  points: number;
};

// --- Storage Keys ---
const ROUND_3_COMPLETED_PUZZLES_KEY = "borderland-r3-completed";
const ROUND_3_START_TIME_KEY = "borderland-r3-startTime";
const ROUND_3_TOTAL_SCORE_KEY = "borderland-r3-totalScore";
export const ROUND_3_TIME_LIMIT_SECONDS = 1800; // 30 minutes

// --- Puzzle Definitions ---

const bstChallenge: TreeGameData = {
    id: 'bst-1',
    type: 'BST',
    instructions: 'Place the numbers to form a valid Binary Search Tree (BST).',
    rootId: "c1-node-1",
    nodes: {
        "c1-node-1": { id: "c1-node-1", value: 50, isLocked: true, children: ["c1-node-2", "c1-node-3"] },
        "c1-node-2": { id: "c1-node-2", value: null, isLocked: false, children: ["c1-node-4", "c1-node-6"] },
        "c1-node-3": { id: "c1-node-3", value: 80, isLocked: true, children: [null, "c1-node-5"] },
        "c1-node-4": { id: "c1-node-4", value: null, isLocked: false, children: [null, null] },
        "c1-node-5": { id: "c1-node-5", value: null, isLocked: false, children: [null, null] },
        "c1-node-6": { id: "c1-node-6", value: null, isLocked: false, children: [null, null] },
    },
    levels: [
        ["c1-node-1"],
        ["c1-node-2", "c1-node-3"],
        ["c1-node-4", "c1-node-6", "c1-node-5"],
    ],
    solution: {
        "c1-node-2": 30,
        "c1-node-4": 20,
        "c1-node-5": 90,
        "c1-node-6": 40,
    },
    options: [90, 20, 40, 30],
    points: 20,
};

const minHeapChallenge: TreeGameData = {
    id: 'min-heap-1',
    type: 'MIN_HEAP',
    instructions: 'The value of each node must be smaller than its children.',
    rootId: "c2-node-1",
     nodes: {
        "c2-node-1": { id: "c2-node-1", value: 10, isLocked: true, children: ["c2-node-2", "c2-node-3"] },
        "c2-node-2": { id: "c2-node-2", value: 20, isLocked: true, children: ["c2-node-4", "c2-node-5"] },
        "c2-node-3": { id: "c2-node-3", value: null, isLocked: false, children: ["c2-node-6", null] },
        "c2-node-4": { id: "c2-node-4", value: null, isLocked: false, children: [null, null] },
        "c2-node-5": { id: "c2-node-5", value: null, isLocked: false, children: [null, null] },
        "c2-node-6": { id: "c2-node-6", value: null, isLocked: false, children: [null, null] },
    },
    levels: [
        ["c2-node-1"],
        ["c2-node-2", "c2-node-3"],
        ["c2-node-4", "c2-node-5", "c2-node-6"],
    ],
    solution: {
        "c2-node-3": 15,
        "c2-node-4": 40,
        "c2-node-5": 30,
        "c2-node-6": 25,
    },
    options: [30, 15, 40, 25],
    points: 20,
};

const maxHeapChallenge: TreeGameData = {
    id: 'max-heap-1',
    type: 'MAX_HEAP',
    instructions: 'The value of each node must be larger than its children.',
    rootId: "c3-node-1",
    nodes: {
        "c3-node-1": { id: "c3-node-1", value: 100, isLocked: true, children: ["c3-node-2", "c3-node-3"] },
        "c3-node-2": { id: "c3-node-2", value: null, isLocked: false, children: ["c3-node-4", "c3-node-5"] },
        "c3-node-3": { id: "c3-node-3", value: null, isLocked: false, children: [null, "c3-node-6"] },
        "c3-node-4": { id: "c3-node-4", value: null, isLocked: false, children: [null, null] },
        "c3-node-5": { id: "c3-node-5", value: null, isLocked: false, children: [null, null] },
        "c3-node-6": { id: "c3-node-6", value: 85, isLocked: true, children: [null, null] },
    },
    levels: [
        ["c3-node-1"],
        ["c3-node-2", "c3-node-3"],
        ["c3-node-4", "c3-node-5", "c3-node-6"],
    ],
    solution: {
        "c3-node-2": 95,
        "c3-node-3": 90,
        "c3-node-4": 70,
        "c3-node-5": 60,
    },
    options: [90, 70, 60, 95],
    points: 15,
};

const bstChallenge2: TreeGameData = {
    id: 'bst-2',
    type: 'BST',
    instructions: 'Assemble the numbers into a valid Binary Search Tree.',
    rootId: "c4-node-1",
    nodes: {
        "c4-node-1": { id: "c4-node-1", value: 60, isLocked: true, children: ["c4-node-2", "c4-node-3"] },
        "c4-node-2": { id: "c4-node-2", value: 30, isLocked: true, children: ["c4-node-4", "c4-node-5"] },
        "c4-node-3": { id: "c4-node-3", value: null, isLocked: false, children: ["c4-node-6", "c4-node-7"] },
        "c4-node-4": { id: "c4-node-4", value: null, isLocked: false, children: [null, null] },
        "c4-node-5": { id: "c4-node-5", value: null, isLocked: false, children: [null, "c4-node-9"] },
        "c4-node-6": { id: "c4-node-6", value: 80, isLocked: true, children: ["c4-node-10", null] },
        "c4-node-7": { id: "c4-node-7", value: null, isLocked: false, children: [null, "c4-node-8"] },
        "c4-node-8": { id: "c4-node-8", value: null, isLocked: false, children: [null, null] },
        "c4-node-9": { id: "c4-node-9", value: 55, isLocked: true, children: [null, null] },
        "c4-node-10": { id: "c4-node-10", value: null, isLocked: false, children: [null, null] },

    },
    levels: [
        ["c4-node-1"],
        ["c4-node-2", "c4-node-3"],
        ["c4-node-4", "c4-node-5", "c4-node-6", "c4-node-7"],
        ["c4-node-9", "c4-node-10", "c4-node-8"]
    ],
    solution: {
        "c4-node-3": 90,
        "c4-node-4": 20,
        "c4-node-5": 40,
        "c4-node-7": 100,
        "c4-node-8": 110,
        "c4-node-10": 70,
    },
    options: [110, 40, 20, 100, 90, 70],
    points: 25,
};

const maxHeapChallenge2: TreeGameData = {
    id: 'max-heap-2',
    type: 'MAX_HEAP',
    instructions: 'Fill the missing nodes to create a valid Max-Heap.',
    rootId: "c5-node-1",
    nodes: {
        "c5-node-1": { id: "c5-node-1", value: 500, isLocked: true, children: ["c5-node-2", "c5-node-3"] },
        "c5-node-2": { id: "c5-node-2", value: null, isLocked: false, children: ["c5-node-4", "c5-node-5"] },
        "c5-node-3": { id: "c5-node-3", value: 250, isLocked: true, children: ["c5-node-6", "c5-node-7"] },
        "c5-node-4": { id: "c5-node-4", value: null, isLocked: false, children: [null, null] },
        "c5-node-5": { id: "c5-node-5", value: 300, isLocked: true, children: [null, null] },
        "c5-node-6": { id: "c5-node-6", value: null, isLocked: false, children: [null, null] },
        "c5-node-7": { id: "c5-node-7", value: null, isLocked: false, children: [null, null] },
    },
    levels: [
        ["c5-node-1"],
        ["c5-node-2", "c5-node-3"],
        ["c5-node-4", "c5-node-5", "c5-node-6", "c5-node-7"],
    ],
    solution: {
        "c5-node-2": 400,
        "c5-node-4": 350,
        "c5-node-6": 200,
        "c5-node-7": 150,
    },
    options: [200, 400, 350, 150],
    points: 20,
};

export const treeGameChallenges: TreeGameData[] = [
  bstChallenge,
  minHeapChallenge,
  maxHeapChallenge,
  bstChallenge2,
  maxHeapChallenge2
];


// --- Helper Functions for State Management ---

type CompletedPuzzles = {
    [teamName: string]: string[]; // array of completed puzzle IDs
};

function getTeamKey(teamName: string, key: string) {
    return `${key}-${teamName}`;
}

// --- Puzzle Completion ---

export function getCompletedPuzzles(teamName: string): string[] {
    if (typeof window === 'undefined') return [];
    const stored = sessionStorage.getItem(getTeamKey(teamName, ROUND_3_COMPLETED_PUZZLES_KEY));
    return stored ? JSON.parse(stored) : [];
}

export function markPuzzleAsCompleted(teamName: string, puzzleId: string) {
    if (typeof window === 'undefined') return;
    const completed = getCompletedPuzzles(teamName);
    if (!completed.includes(puzzleId)) {
        completed.push(puzzleId);
        sessionStorage.setItem(getTeamKey(teamName, ROUND_3_COMPLETED_PUZZLES_KEY), JSON.stringify(completed));
    }
}

export function isRound3Finished(teamName: string): boolean {
    const completed = getCompletedPuzzles(teamName);
    return completed.length >= treeGameChallenges.length;
}


// --- Timer Management ---

export function startRound3Timer(teamName: string) {
    if (typeof window === 'undefined') return;
    const key = getTeamKey(teamName, ROUND_3_START_TIME_KEY);
    if (!sessionStorage.getItem(key)) {
        sessionStorage.setItem(key, Date.now().toString());
    }
}

export function getRound3TimeLeft(teamName: string): number {
    if (typeof window === 'undefined') return ROUND_3_TIME_LIMIT_SECONDS;
    const key = getTeamKey(teamName, ROUND_3_START_TIME_KEY);
    const startTime = sessionStorage.getItem(key);

    if (!startTime) {
        return ROUND_3_TIME_LIMIT_SECONDS;
    }
    const elapsed = (Date.now() - parseInt(startTime, 10)) / 1000;
    return Math.max(0, ROUND_3_TIME_LIMIT_SECONDS - elapsed);
}

// --- Score Management ---

export function getRound3TotalScore(teamName: string): number {
    if (typeof window === 'undefined') return 0;
    const key = getTeamKey(teamName, ROUND_3_TOTAL_SCORE_KEY);
    const score = sessionStorage.getItem(key);
    return score ? parseInt(score, 10) : 0;
}

export function addRound3Score(teamName: string, points: number) {
    if (typeof window === 'undefined') return;
    const currentScore = getRound3TotalScore(teamName);
    const newScore = currentScore + points;
    sessionStorage.setItem(getTeamKey(teamName, ROUND_3_TOTAL_SCORE_KEY), newScore.toString());
}

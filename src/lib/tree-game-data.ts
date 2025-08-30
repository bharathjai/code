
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
  instructions: 'Place the numbers to form a valid Binary Search Tree (BST). Left child < Parent < Right child.',
  rootId: "n1",
  nodes: {
    "n1": { id: "n1", value: 100, isLocked: true, children: ["n2", "n3"] },
    "n2": { id: "n2", value: 50, isLocked: true, children: ["n4", "n5"] },
    "n3": { id: "n3", value: 150, isLocked: true, children: ["n6", "n7"] },
    "n4": { id: "n4", value: null, isLocked: false, children: ["n8", "n9"] },
    "n5": { id: "n5", value: null, isLocked: false, children: ["n10", "n11"] },
    "n6": { id: "n6", value: null, isLocked: false, children: ["n12", "n13"] },
    "n7": { id: "n7", value: null, isLocked: false, children: ["n14", "n15"] },
    "n8": { id: "n8", value: 10, isLocked: true, children: [null, "n16"] },
    "n9": { id: "n9", value: null, isLocked: false, children: ["n17", null] },
    "n10": { id: "n10", value: 60, isLocked: true, children: [null, "n18"] },
    "n11": { id: "n11", value: null, isLocked: false, children: ["n19", "n20"] },
    "n12": { id: "n12", value: 110, isLocked: true, children: [null, "n21"] },
    "n13": { id: "n13", value: null, isLocked: false, children: ["n22", null] },
    "n14": { id: "n14", value: 160, isLocked: true, children: ["n23", "n24"] },
    "n15": { id: "n15", value: null, isLocked: false, children: [null, "n25"] },
    "n16": { id: "n16", value: null, isLocked: false, children: [null, null] },
    "n17": { id: "n17", value: null, isLocked: false, children: [null, null] },
    "n18": { id: "n18", value: null, isLocked: false, children: [null, null] },
    "n19": { id: "n19", value: null, isLocked: false, children: [null, null] },
    "n20": { id: "n20", value: null, isLocked: false, children: [null, null] },
    "n21": { id: "n21", value: null, isLocked: false, children: [null, null] },
    "n22": { id: "n22", value: null, isLocked: false, children: [null, null] },
    "n23": { id: "n23", value: null, isLocked: false, children: [null, null] },
    "n24": { id: "n24", value: null, isLocked: false, children: [null, null] },
    "n25": { id: "n25", value: null, isLocked: false, children: ["n26", "n27"] },
    "n26": { id: "n26", value: 185, isLocked: true, children: [null, null] },
    "n27": { id: "n27", value: 195, isLocked: true, children: [null, null] },
  },
  levels: [ ["n1"], ["n2", "n3"], ["n4", "n5", "n6", "n7"], ["n8", "n9", "n10", "n11", "n12", "n13", "n14", "n15"], ["n16", "n17", "n18", "n19", "n20", "n21", "n22", "n23", "n24", "n25"], ["n26", "n27"] ],
  solution: { "n4": 25, "n5": 75, "n6": 125, "n7": 175, "n9": 40, "n11": 90, "n13": 140, "n15": 190, "n16": 15, "n17": 30, "n18": 65, "n19": 80, "n20": 95, "n21": 120, "n22": 130, "n23": 155, "n24": 165 },
  options: [25, 75, 125, 175, 40, 90, 140, 190, 15, 30, 65, 80, 95, 120, 130, 155, 165],
  points: 40,
};

const minHeapChallenge: TreeGameData = {
  id: 'min-heap-1',
  type: 'MIN_HEAP',
  instructions: 'The value of each node must be smaller than or equal to its children.',
  rootId: "h1n1",
  nodes: {
    "h1n1": { id: "h1n1", value: 5, isLocked: true, children: ["h1n2", "h1n3"] },
    "h1n2": { id: "h1n2", value: 10, isLocked: true, children: ["h1n4", "h1n5"] },
    "h1n3": { id: "h1n3", value: null, isLocked: false, children: ["h1n6", "h1n7"] },
    "h1n4": { id: "h1n4", value: 20, isLocked: true, children: ["h1n8", "h1n9"] },
    "h1n5": { id: "h1n5", value: null, isLocked: false, children: ["h1n10", "h1n11"] },
    "h1n6": { id: "h1n6", value: null, isLocked: false, children: ["h1n12", "h1n13"] },
    "h1n7": { id: "h1n7", value: 30, isLocked: true, children: ["h1n14", "h1n15"] },
    "h1n8": { id: "h1n8", value: null, isLocked: false, children: [] },
    "h1n9": { id: "h1n9", value: null, isLocked: false, children: [] },
    "h1n10": { id: "h1n10", value: null, isLocked: false, children: [] },
    "h1n11": { id: "h1n11", value: null, isLocked: false, children: [] },
    "h1n12": { id: "h1n12", value: null, isLocked: false, children: [] },
    "h1n13": { id: "h1n13", value: null, isLocked: false, children: [] },
    "h1n14": { id: "h1n14", value: null, isLocked: false, children: [] },
    "h1n15": { id: "h1n15", value: 60, isLocked: true, children: ["h1n16", "h1n17"] },
    "h1n16": { id: "h1n16", value: null, isLocked: false, children: [] },
    "h1n17": { id: "h1n17", value: null, isLocked: false, children: [] },
  },
  levels: [ ["h1n1"], ["h1n2", "h1n3"], ["h1n4", "h1n5", "h1n6", "h1n7"], ["h1n8", "h1n9", "h1n10", "h1n11", "h1n12", "h1n13", "h1n14", "h1n15"], ["h1n16", "h1n17"] ],
  solution: { "h1n3": 12, "h1n5": 22, "h1n6": 25, "h1n8": 40, "h1n9": 50, "h1n10": 35, "h1n11": 28, "h1n12": 33, "h1n13": 45, "h1n14": 48, "h1n16": 70, "h1n17": 80 },
  options: [12, 22, 25, 40, 50, 35, 28, 33, 45, 48, 70, 80],
  points: 40,
};

const maxHeapChallenge: TreeGameData = {
  id: 'max-heap-1',
  type: 'MAX_HEAP',
  instructions: 'The value of each node must be larger than or equal to its children.',
  rootId: "h2n1",
  nodes: {
    "h2n1": { id: "h2n1", value: 500, isLocked: true, children: ["h2n2", "h2n3"] },
    "h2n2": { id: "h2n2", value: null, isLocked: false, children: ["h2n4", "h2n5"] },
    "h2n3": { id: "h2n3", value: 400, isLocked: true, children: ["h2n6", "h2n7"] },
    "h2n4": { id: "h2n4", value: null, isLocked: false, children: ["h2n8", "h2n9"] },
    "h2n5": { id: "h2n5" , value: 350, isLocked: true, children: ["h2n10", "h2n11"] },
    "h2n6": { id: "h2n6", value: null, isLocked: false, children: ["h2n12", "h2n13"] },
    "h2n7": { id: "h2n7", value: null, isLocked: false, children: ["h2n14", "h2n15"] },
    "h2n8": { id: "h2n8", value: null, isLocked: false, children: [] },
    "h2n9": { id: "h2n9", value: 200, isLocked: true, children: [] },
    "h2n10": { id: "h2n10", value: null, isLocked: false, children: [] },
    "h2n11": { id: "h2n11", value: null, isLocked: false, children: [] },
    "h2n12": { id: "h2n12", value: 150, isLocked: true, children: [] },
    "h2n13": { id: "h2n13", value: null, isLocked: false, children: [] },
    "h2n14": { id: "h2n14", value: null, isLocked: false, children: [] },
    "h2n15": { id: "h2n15", value: null, isLocked: false, children: [] },
  },
  levels: [ ["h2n1"], ["h2n2", "h2n3"], ["h2n4", "h2n5", "h2n6", "h2n7"], ["h2n8", "h2n9", "h2n10", "h2n11", "h2n12", "h2n13", "h2n14", "h2n15"] ],
  solution: { "h2n2": 450, "h2n4": 420, "h2n6": 380, "h2n7": 320, "h2n8": 250, "h2n10": 300, "h2n11": 280, "h2n13": 100, "h2n14": 180, "h2n15": 120 },
  options: [450, 420, 380, 320, 250, 300, 280, 100, 180, 120],
  points: 40,
};

const bstChallenge2: TreeGameData = {
  id: 'bst-2',
  type: 'BST',
  instructions: 'Assemble this complex Binary Search Tree. Remember the rules!',
  rootId: "b2n1",
  nodes: {
    "b2n1": { id: "b2n1", value: 500, isLocked: true, children: ["b2n2", "b2n3"] },
    "b2n2": { id: "b2n2", value: 250, isLocked: true, children: ["b2n4", "b2n5"] },
    "b2n3": { id: "b2n3", value: 750, isLocked: true, children: ["b2n6", "b2n7"] },
    "b2n4": { id: "b2n4", value: null, isLocked: false, children: ["b2n8", "b2n9"] },
    "b2n5": { id: "b2n5", value: null, isLocked: false, children: ["b2n10", "b2n11"] },
    "b2n6": { id: "b2n6", value: null, isLocked: false, children: ["b2n12", "b2n13"] },
    "b2n7": { id: "b2n7", value: null, isLocked: false, children: ["b2n14", "b2n15"] },
    "b2n8": { id: "b2n8", value: 50, isLocked: true, children: [null, "b2n16"] },
    "b2n9": { id: "b2n9", value: null, isLocked: false, children: ["b2n17", null] },
    "b2n10": { id: "b2n10", value: null, isLocked: false, children: [null, "b2n18"] },
    "b2n11": { id: "b2n11", value: 400, isLocked: true, children: ["b2n19", null] },
    "b2n12": { id: "b2n12", value: 600, isLocked: true, children: [null, "b2n20"] },
    "b2n13": { id: "b2n13", value: null, isLocked: false, children: ["b2n21", null] },
    "b2n14": { id: "b2n14", value: null, isLocked: false, children: [null, "b2n22"] },
    "b2n15": { id: "b2n15", value: 900, isLocked: true, children: ["b2n23", null] },
    "b2n16": { id: "b2n16", value: null, isLocked: false, children: [null, null] },
    "b2n17": { id: "b2n17", value: null, isLocked: false, children: [null, null] },
    "b2n18": { id: "b2n18", value: null, isLocked: false, children: [null, null] },
    "b2n19": { id: "b2n19", value: null, isLocked: false, children: [null, null] },
    "b2n20": { id: "b2n20", value: null, isLocked: false, children: [null, null] },
    "b2n21": { id: "b2n21", value: null, isLocked: false, children: [null, null] },
    "b2n22": { id: "b2n22", value: null, isLocked: false, children: [null, null] },
    "b2n23": { id: "b2n23", value: null, isLocked: false, children: [null, null] },
  },
  levels: [ ["b2n1"], ["b2n2", "b2n3"], ["b2n4", "b2n5", "b2n6", "b2n7"], ["b2n8", "b2n9", "b2n10", "b2n11", "b2n12", "b2n13", "b2n14", "b2n15"], ["b2n16", "b2n17", "b2n18", "b2n19", "b2n20", "b2n21", "b2n22", "b2n23"] ],
  solution: { "b2n4": 150, "b2n5": 350, "b2n6": 650, "b2n7": 850, "b2n9": 200, "b2n10": 300, "b2n13": 700, "b2n14": 800, "b2n16": 100, "b2n17": 175, "b2n18": 325, "b2n19": 375, "b2n20": 625, "b2n21": 675, "b2n22": 825, "b2n23": 875 },
  options: [150, 350, 650, 850, 200, 300, 700, 800, 100, 175, 325, 375, 625, 675, 825, 875],
  points: 50,
};

const maxHeapChallenge2: TreeGameData = {
  id: 'max-heap-2',
  type: 'MAX_HEAP',
  instructions: 'Fill the missing nodes to create a valid Max-Heap. The parent is always the greatest.',
  rootId: "h3n1",
  nodes: {
    "h3n1": { id: "h3n1", value: 1000, isLocked: true, children: ["h3n2", "h3n3"] },
    "h3n2": { id: "h3n2", value: null, isLocked: false, children: ["h3n4", "h3n5"] },
    "h3n3": { id: "h3n3", value: 700, isLocked: true, children: ["h3n6", "h3n7"] },
    "h3n4": { id: "h3n4", value: 800, isLocked: true, children: ["h3n8", "h3n9"] },
    "h3n5": { id: "h3n5", value: null, isLocked: false, children: ["h3n10", "h3n11"] },
    "h3n6": { id: "h3n6", value: null, isLocked: false, children: ["h3n12", "h3n13"] },
    "h3n7": { id: "h3n7", value: 400, isLocked: true, children: ["h3n14", "h3n15"] },
    "h3n8": { id: "h3n8", value: null, isLocked: false, children: [] },
    "h3n9": { id: "h3n9", value: null, isLocked: false, children: [] },
    "h3n10": { id: "h3n10", value: 550, isLocked: true, children: [] },
    "h3n11": { id: "h3n11", value: null, isLocked: false, children: [] },
    "h3n12": { id: "h3n12", value: null, isLocked: false, children: [] },
    "h3n13": { id: "h3n13", value: 350, isLocked: true, children: [] },
    "h3n14": { id: "h3n14", value: null, isLocked: false, children: [] },
    "h3n15": { id: "h3n15", value: null, isLocked: false, children: [] },
  },
  levels: [ ["h3n1"], ["h3n2", "h3n3"], ["h3n4", "h3n5", "h3n6", "h3n7"], ["h3n8", "h3n9", "h3n10", "h3n11", "h3n12", "h3n13", "h3n14", "h3n15"] ],
  solution: { "h3n2": 900, "h3n5": 600, "h3n6": 650, "h3n8": 750, "h3n9": 780, "h3n11": 580, "h3n12": 450, "h3n14": 380, "h3n15": 200 },
  options: [900, 600, 650, 750, 780, 580, 450, 380, 200],
  points: 30,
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

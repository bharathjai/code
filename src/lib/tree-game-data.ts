
import { firestore } from './firebase';
import { doc, getDoc, setDoc, updateDoc, runTransaction } from 'firebase/firestore';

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

export const ROUND_3_TIME_LIMIT_SECONDS = 1800; // 30 minutes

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
    "h1n8": { id: "h1n8", value: null, isLocked: false, children: ["h1n16", "h1n17"] },
    "h1n9": { id: "h1n9", value: null, isLocked: false, children: ["h1n18", "h1n19"] },
    "h1n10": { id: "h1n10", value: null, isLocked: false, children: ["h1n20", "h1n21"] },
    "h1n11": { id: "h1n11", value: null, isLocked: false, children: ["h1n22", "h1n23"] },
    "h1n12": { id: "h1n12", value: null, isLocked: false, children: ["h1n24", "h1n25"] },
    "h1n13": { id: "h1n13", value: null, isLocked: false, children: ["h1n26", "h1n27"] },
    "h1n14": { id: "h1n14", value: null, isLocked: false, children: ["h1n28", "h1n29"] },
    "h1n15": { id: "h1n15", value: 60, isLocked: true, children: [null, null] },
    "h1n16": { id: "h1n16", value: 90, isLocked: true, children: [null, null] },
    "h1n17": { id: "h1n17", value: null, isLocked: false, children: [null, null] },
    "h1n18": { id: "h1n18", value: null, isLocked: false, children: [null, null] },
    "h1n19": { id: "h1n19", value: null, isLocked: false, children: [null, null] },
    "h1n20": { id: "h1n20", value: null, isLocked: false, children: [null, null] },
    "h1n21": { id: "h1n21", value: null, isLocked: false, children: [null, null] },
    "h1n22": { id: "h1n22", value: null, isLocked: false, children: [null, null] },
    "h1n23": { id: "h1n23", value: null, isLocked: false, children: [null, null] },
    "h1n24": { id: "h1n24", value: null, isLocked: false, children: [null, null] },
    "h1n25": { id: "h1n25", value: null, isLocked: false, children: [null, null] },
    "h1n26": { id: "h1n26", value: null, isLocked: false, children: [null, null] },
    "h1n27": { id: "h1n27", value: null, isLocked: false, children: [null, null] },
    "h1n28": { id: "h1n28", value: null, isLocked: false, children: [null, null] },
    "h1n29": { id: "h1n29", value: null, isLocked: false, children: [null, null] },
  },
  levels: [ ["h1n1"], ["h1n2", "h1n3"], ["h1n4", "h1n5", "h1n6", "h1n7"], ["h1n8", "h1n9", "h1n10", "h1n11", "h1n12", "h1n13", "h1n14", "h1n15"], ["h1n16", "h1n17", "h1n18", "h1n19", "h1n20", "h1n21", "h1n22", "h1n23", "h1n24", "h1n25", "h1n26", "h1n27", "h1n28", "h1n29"] ],
  solution: { "h1n3": 12, "h1n5": 22, "h1n6": 25, "h1n8": 40, "h1n9": 50, "h1n10": 35, "h1n11": 28, "h1n12": 33, "h1n13": 45, "h1n14": 48, "h1n17": 95, "h1n18": 100, "h1n19": 55, "h1n20": 42, "h1n21": 65, "h1n22": 38, "h1n23": 70, "h1n24": 58, "h1n25": 62, "h1n26": 75, "h1n27": 80, "h1n28": 85, "h1n29": 78 },
  options: [12, 22, 25, 40, 50, 35, 28, 33, 45, 48, 95, 100, 55, 42, 65, 38, 70, 58, 62, 75, 80, 85, 78],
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
    "h2n8": { id: "h2n8", value: null, isLocked: false, children: ["h2n16", "h2n17"] },
    "h2n9": { id: "h2n9", value: 200, isLocked: true, children: ["h2n18", "h2n19"] },
    "h2n10": { id: "h2n10", value: null, isLocked: false, children: ["h2n20", null] },
    "h2n11": { id: "h2n11", value: null, isLocked: false, children: [null, "h2n21"] },
    "h2n12": { id: "h2n12", value: 150, isLocked: true, children: [null, "h2n22"] },
    "h2n13": { id: "h2n13", value: null, isLocked: false, children: ["h2n23", null] },
    "h2n14": { id: "h2n14", value: null, isLocked: false, children: [null, null] },
    "h2n15": { id: "h2n15", value: null, isLocked: false, children: [null, null] },
    "h2n16": { id: "h2n16", value: null, isLocked: false, children: [null, null] },
    "h2n17": { id: "h2n17", value: null, isLocked: false, children: [null, null] },
    "h2n18": { id: "h2n18", value: null, isLocked: false, children: [null, null] },
    "h2n19": { id: "h2n19", value: null, isLocked: false, children: [null, null] },
    "h2n20": { id: "h2n20", value: null, isLocked: false, children: [null, null] },
    "h2n21": { id: "h2n21", value: null, isLocked: false, children: [null, null] },
    "h2n22": { id: "h2n22", value: null, isLocked: false, children: [null, null] },
    "h2n23": { id: "h2n23", value: 20, isLocked: true, children: [null, null] },
  },
  levels: [ ["h2n1"], ["h2n2", "h2n3"], ["h2n4", "h2n5", "h2n6", "h2n7"], ["h2n8", "h2n9", "h2n10", "h2n11", "h2n12", "h2n13", "h2n14", "h2n15"], ["h2n16", "h2n17", "h2n18", "h2n19", "h2n20", "h2n21", "h2n22", "h2n23"] ],
  solution: { "h2n2": 450, "h2n4": 420, "h2n6": 380, "h2n7": 320, "h2n8": 250, "h2n10": 300, "h2n11": 280, "h2n13": 100, "h2n14": 180, "h2n15": 120, "h2n16": 240, "h2n17": 230, "h2n18": 190, "h2n19": 185, "h2n20": 290, "h2n21": 270, "h2n22": 140 },
  options: [450, 420, 380, 320, 250, 300, 280, 100, 180, 120, 240, 230, 190, 185, 290, 270, 140],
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

const minHeapChallenge2: TreeGameData = {
  id: 'min-heap-2',
  type: 'MIN_HEAP',
  instructions: 'Fill the missing nodes to create a valid Min-Heap. The parent is always the smallest.',
  rootId: "h3n1",
  nodes: {
    "h3n1": { id: "h3n1", value: 10, isLocked: true, children: ["h3n2", "h3n3"] },
    "h3n2": { id: "h3n2", value: null, isLocked: false, children: ["h3n4", "h3n5"] },
    "h3n3": { id: "h3n3", value: 30, isLocked: true, children: ["h3n6", "h3n7"] },
    "h3n4": { id: "h3n4", value: 40, isLocked: true, children: ["h3n8", "h3n9"] },
    "h3n5": { id: "h3n5", value: null, isLocked: false, children: ["h3n10", "h3n11"] },
    "h3n6": { id: "h3n6", value: null, isLocked: false, children: ["h3n12", "h3n13"] },
    "h3n7": { id: "h3n7", value: 80, isLocked: true, children: ["h3n14", "h3n15"] },
    "h3n8": { id: "h3n8", value: null, isLocked: false, children: [null, null] },
    "h3n9": { id: "h3n9", value: null, isLocked: false, children: [null, null] },
    "h3n10": { id: "h3n10", value: 90, isLocked: true, children: [null, null] },
    "h3n11": { id: "h3n11", value: null, isLocked: false, children: [null, null] },
    "h3n12": { id: "h3n12", value: null, isLocked: false, children: [null, null] },
    "h3n13": { id: "h3n13", value: 120, isLocked: true, children: [null, null] },
    "h3n14": { id: "h3n14", value: null, isLocked: false, children: [null, null] },
    "h3n15": { id: "h3n15", value: null, isLocked: false, children: [null, null] },
  },
  levels: [ ["h3n1"], ["h3n2", "h3n3"], ["h3n4", "h3n5", "h3n6", "h3n7"], ["h3n8", "h3n9", "h3n10", "h3n11", "h3n12", "h3n13", "h3n14", "h3n15"] ],
  solution: { "h3n2": 20, "h3n5": 50, "h3n6": 60, "h3n8": 45, "h3n9": 48, "h3n11": 55, "h3n12": 65, "h3n13": 70, "h3n14": 85, "h3n15": 100 },
  options: [20, 50, 60, 45, 48, 55, 65, 70, 85, 100],
  points: 30,
};

export const treeGameChallenges: TreeGameData[] = [
  bstChallenge,
  minHeapChallenge,
  maxHeapChallenge,
  bstChallenge2,
  minHeapChallenge2
];


async function getProgressDoc(teamName: string) {
    const progressDocRef = doc(firestore, "progress", teamName);
    const docSnap = await getDoc(progressDocRef);
    return docSnap.exists() ? docSnap.data() : {};
}


export async function getCompletedPuzzles(teamName: string): Promise<string[]> {
    const progress = await getProgressDoc(teamName);
    return progress.round3Puzzles ? Object.keys(progress.round3Puzzles) : [];
}

export async function markPuzzleAsCompleted(teamName: string, puzzleId: string) {
     const progressDocRef = doc(firestore, "progress", teamName);
    await runTransaction(firestore, async (transaction) => {
        const progressDoc = await transaction.get(progressDocRef);
        if (!progressDoc.exists()) {
            transaction.set(progressDocRef, { round3Puzzles: { [puzzleId]: true } });
        } else {
            transaction.update(progressDocRef, {
                [`round3Puzzles.${puzzleId}`]: true
            });
        }
    });
}

export async function isRound3Finished(teamName: string): Promise<boolean> {
    const completed = await getCompletedPuzzles(teamName);
    return completed.length >= treeGameChallenges.length;
}


// --- Timer Management ---

export async function startRound3Timer(teamName: string) {
    const progressDocRef = doc(firestore, "progress", teamName);
    await runTransaction(firestore, async (transaction) => {
        const progressDoc = await transaction.get(progressDocRef);
        if (!progressDoc.exists()) {
            transaction.set(progressDocRef, { round3StartTime: Date.now() });
        } else if (!progressDoc.data().round3StartTime) {
            transaction.update(progressDocRef, { round3StartTime: Date.now() });
        }
    });
}

export async function getRound3TimeLeft(teamName: string): Promise<number> {
    const progress = await getProgressDoc(teamName);
    if (!progress.round3StartTime) {
        return ROUND_3_TIME_LIMIT_SECONDS;
    }
    const elapsed = (Date.now() - progress.round3StartTime) / 1000;
    return Math.max(0, ROUND_3_TIME_LIMIT_SECONDS - elapsed);
}

// --- Score Management ---

export async function getRound3TotalScore(teamName: string): Promise<number> {
    const progress = await getProgressDoc(teamName);
    return progress.round3TotalScore || 0;
}

export async function addRound3Score(teamName: string, points: number) {
    const progressDocRef = doc(firestore, "progress", teamName);
     await runTransaction(firestore, async (transaction) => {
        const progressDoc = await transaction.get(progressDocRef);
        if (!progressDoc.exists()) {
            transaction.set(progressDocRef, { round3TotalScore: points });
        } else {
            const currentScore = progressDoc.data().round3TotalScore || 0;
            transaction.update(progressDocRef, { round3TotalScore: currentScore + points });
        }
    });
}

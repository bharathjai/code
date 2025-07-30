
export type Problem = {
    id: string;
    title: string;
    difficulty: 'Easy' | 'Medium' | 'Hard';
    statement: string;
    inputFormat: string;
    outputFormat: string;
    sampleCases: {
        input: string;
        output: string;
        explanation?: string;
    }[];
    hiddenTestCases: {
        input: string;
        expectedOutput: string;
    }[];
    points: number;
}


export const problems: Problem[] = [
  {
    id: '1',
    title: 'Two Sum',
    difficulty: 'Easy',
    statement:
      'Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.\\n\\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.\\n\\nYou can return the answer in any order.',
    inputFormat: 'An array of integers `nums` and an integer `target`.',
    outputFormat: 'An array of two integers representing the indices.',
    sampleCases: [
      {
        input: 'nums = [2,7,11,15], target = 9',
        output: '[0,1]',
        explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].',
      },
      {
        input: 'nums = [3,2,4], target = 6',
        output: '[1,2]',
        explanation: '',
      },
    ],
    hiddenTestCases: [
        { input: '[3, 3]\n6', expectedOutput: '[0, 1]' },
        { input: '[-1, -2, -3, -4, -5]\n-8', expectedOutput: '[2, 4]' },
        { input: '[0, 4, 3, 0]\n0', expectedOutput: '[0, 3]' },
        { input: '[1, 2, 3, 4, 5]\n9', expectedOutput: '[3, 4]' },
        { input: '[-10, 7, 19, 15]\n9', expectedOutput: '[0, 2]' },
        { input: '[100, 200, 300, 400]\n700', expectedOutput: '[2, 3]' },
        { input: '[-3, 4, 3, 90]\n0', expectedOutput: '[0, 2]' },
        { input: '[5, 5, 5, 5]\n10', expectedOutput: '[0, 1]' },
        ...Array.from({ length: 192 }, (_, i) => {
            const a = Math.floor(Math.random() * 1000) - 500;
            const b = Math.floor(Math.random() * 1000) - 500;
            const arr = [a];
            const otherElements = new Set([a]);
            for (let j = 0; j < i % 20 + 1; j++) {
                let next;
                do {
                    next = Math.floor(Math.random() * 1000) - 500;
                } while (otherElements.has(next) || next === b);
                arr.push(next);
                otherElements.add(next);
            }
            arr.push(b);
            // Shuffle array
            for (let j = arr.length - 1; j > 0; j--) {
                const k = Math.floor(Math.random() * (j + 1));
                [arr[j], arr[k]] = [arr[k], arr[j]];
            }
            const idxA = arr.indexOf(a);
            const idxB = arr.indexOf(b);
            return {
                input: `[${arr.join(', ')}]\n${a + b}`,
                expectedOutput: `[${Math.min(idxA, idxB)}, ${Math.max(idxA, idxB)}]`
            };
        }),
    ],
    points: 100,
  },
  {
    id: '2',
    title: 'Palindrome Number',
    difficulty: 'Easy',
    statement:
      'Given an integer `x`, return `true` if `x` is a palindrome, and `false` otherwise.',
    inputFormat: 'An integer `x`.',
    outputFormat: 'A boolean value.',
    sampleCases: [
      {
        input: 'x = 121',
        output: 'true',
        explanation: '121 reads as 121 from left to right and from right to left.',
      },
      {
        input: 'x = -121',
        output: 'false',
        explanation: 'From left to right, it reads -121. From right to left, it becomes 121-. Therefore it is not a palindrome.',
      },
      {
        input: 'x = 10',
        output: 'false',
        explanation: 'Reads 01 from right to left. Therefore it is not a palindrome.',
      },
    ],
    hiddenTestCases: [
        { input: '12321', expectedOutput: 'true' },
        { input: '12345', expectedOutput: 'false' },
        { input: '0', expectedOutput: 'true' },
        { input: '1', expectedOutput: 'true' },
        { input: '11', expectedOutput: 'true' },
        { input: '1000021', expectedOutput: 'false' },
        { input: '2222222', expectedOutput: 'true' },
        { input: '123454321', expectedOutput: 'true' },
        { input: '1001', expectedOutput: 'true' },
        { input: '987656789', expectedOutput: 'true' },
        { input: '987654321', expectedOutput: 'false' },
        { input: '-101', expectedOutput: 'false' },
        { input: '12344321', expectedOutput: 'true' },
        { input: '12345321', expectedOutput: 'false' },
        { input: '8', expectedOutput: 'true' },
        { input: '99', expectedOutput: 'true' },
        { input: '909', expectedOutput: 'true' },
        { input: '1212121', expectedOutput: 'true' },
        { input: '121212', expectedOutput: 'false' },
        ...Array.from({ length: 181 }, (_, i) => {
            if (i % 3 === 0) { // Palindrome
                const half = Math.floor(Math.random() * 100000).toString();
                const num = parseInt(half + half.split('').reverse().join(''));
                return { input: `${num}`, expectedOutput: 'true'};
            } else if (i % 3 === 1) { // Not a palindrome
                const num = Math.floor(Math.random() * 1000000);
                const isPalindrome = num.toString() === num.toString().split('').reverse().join('');
                return { input: `${num}`, expectedOutput: isPalindrome ? 'true' : 'false' };
            } else { // Negative number
                return { input: `-${Math.floor(Math.random() * 100000)}`, expectedOutput: 'false'};
            }
        })
    ],
    points: 100,
  },
];

export const leaderboard = [
  { rank: 1, teamName: 'Code Wizards', score: 200 },
  { rank: 2, teamName: 'Bug Slayers', score: 180 },
  { rank: 3, teamName: 'Java Jesters', score: 150 },
  { rank: 4, teamName: 'Python Pros', score: 120 },
  { rank: 5, teamName: 'Algo-rhythms', score: 100 },
  { rank: 6, teamName: 'The C-Sharps', score: 90 },
  { rank: 7, teamName: 'Full Stack Attack', score: 85 },
  { rank: 8, teamName: 'Binary Bandits', score: 70 },
];

// New types and functions for dynamic leaderboard
export type LeaderboardEntry = {
  teamName: string;
  score: number;
};

export function getLeaderboard(): LeaderboardEntry[] {
  if (typeof window === 'undefined') {
    return [];
  }
  const storedLeaderboard = sessionStorage.getItem("borderland-leaderboard");
  return storedLeaderboard ? JSON.parse(storedLeaderboard) : [];
}

export function updateLeaderboard(teamName: string, points: number) {
    if (typeof window === 'undefined') return;

    const leaderboard = getLeaderboard();
    const teamIndex = leaderboard.findIndex(entry => entry.teamName === teamName);

    if (teamIndex > -1) {
        leaderboard[teamIndex].score += points;
    } else {
        leaderboard.push({ teamName, score: points });
    }

    sessionStorage.setItem("borderland-leaderboard", JSON.stringify(leaderboard));
}

// Functions for tracking solved problems
type SolvedProblems = {
    [teamName: string]: string[];
};

function getSolvedProblemsTracker(): SolvedProblems {
    if (typeof window === 'undefined') {
        return {};
    }
    const stored = sessionStorage.getItem("borderland-solved");
    return stored ? JSON.parse(stored) : {};
}

export function getSolvedProblems(teamName: string): string[] {
    const tracker = getSolvedProblemsTracker();
    return tracker[teamName] || [];
}

export function markProblemAsSolved(teamName: string, problemId: string) {
    if (typeof window === 'undefined') return;

    const tracker = getSolvedProblemsTracker();
    if (!tracker[teamName]) {
        tracker[teamName] = [];
    }
    if (!tracker[teamName].includes(problemId)) {
        tracker[teamName].push(problemId);
    }
    sessionStorage.setItem("borderland-solved", JSON.stringify(tracker));
}

// Functions for tracking focus mode chances
const MAX_CHANCES = 5;

type FocusModeTracker = {
    [teamName: string]: number;
};

function getFocusModeTracker(): FocusModeTracker {
    if (typeof window === 'undefined') {
        return {};
    }
    const stored = sessionStorage.getItem("borderland-focus-chances");
    return stored ? JSON.parse(stored) : {};
}

function saveFocusModeTracker(tracker: FocusModeTracker) {
    sessionStorage.setItem("borderland-focus-chances", JSON.stringify(tracker));
}

export function useFocusModeChance(teamName: string) {
    if (typeof window === 'undefined') return;
    const tracker = getFocusModeTracker();
    if (tracker[teamName] === undefined) {
        tracker[teamName] = 1;
    } else {
        tracker[teamName]++;
    }
    saveFocusModeTracker(tracker);
}

export function getRemainingChances(teamName: string): number {
    const tracker = getFocusModeTracker();
    const usedChances = tracker[teamName] || 0;
    return Math.max(0, MAX_CHANCES - usedChances);
}

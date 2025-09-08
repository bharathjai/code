
import { firestore } from './firebase';
import { doc, getDoc, setDoc, updateDoc, arrayUnion, increment, runTransaction } from 'firebase/firestore';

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
      'Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.\n\nYou can return the answer in any order.',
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
        { input: '-101', expectedOutput: 'false' },
    ],
    points: 100,
  },
   {
    id: '3',
    title: 'Valid Parentheses',
    difficulty: 'Easy',
    statement:
      'Given a string `s` containing just the characters `(`, `)`, `{`, `}`, `[` and `]`, determine if the input string is valid. An input string is valid if: \n1. Open brackets must be closed by the same type of brackets. \n2. Open brackets must be closed in the correct order. \n3. Every close bracket has a corresponding open bracket of the same type.',
    inputFormat: 'A string `s`.',
    outputFormat: 'A boolean value.',
    sampleCases: [
      {
        input: 's = "()"',
        output: 'true',
      },
      {
        input: 's = "()[]{}"',
        output: 'true',
      },
      {
        input: 's = "(]"',
        output: 'false',
      },
    ],
    hiddenTestCases: [
        { input: '{[]}', expectedOutput: 'true' },
        { input: '([)]', expectedOutput: 'false' },
    ],
    points: 100,
  },
  {
    id: '4',
    title: 'Merge Two Sorted Lists',
    difficulty: 'Easy',
    statement:
      'You are given the heads of two sorted linked lists `list1` and `list2`. Merge the two lists into one sorted list. The list should be made by splicing together the nodes of the first two lists. Return the head of the merged linked list.',
    inputFormat: 'The heads of two sorted linked lists.',
    outputFormat: 'The head of the merged sorted linked list.',
    sampleCases: [
      {
        input: 'list1 = [1,2,4], list2 = [1,3,4]',
        output: '[1,1,2,3,4,4]',
      },
      {
        input: 'list1 = [], list2 = []',
        output: '[]',
      },
      {
        input: 'list1 = [], list2 = [0]',
        output: '[0]',
      },
    ],
    hiddenTestCases: [
        { input: '[1],[2]', expectedOutput: '[1,2]' },
        { input: '[5],[1,2,4]', expectedOutput: '[1,2,4,5]' },
    ],
    points: 100,
  },
  {
    id: '5',
    title: 'Contains Duplicate',
    difficulty: 'Easy',
    statement: 'Given an integer array `nums`, return `true` if any value appears at least twice in the array, and return `false` if every element is distinct.',
    inputFormat: 'An array of integers `nums`.',
    outputFormat: 'A boolean value.',
    sampleCases: [
        {
            input: 'nums = [1,2,3,1]',
            output: 'true',
        },
        {
            input: 'nums = [1,2,3,4]',
            output: 'false',
        },
    ],
    hiddenTestCases: [
        { input: '[1,1,1,3,3,4,3,2,4,2]', expectedOutput: 'true' },
        { input: '[]', expectedOutput: 'false' },
    ],
    points: 100,
  },
  {
    id: '6',
    title: 'Maximum Subarray',
    difficulty: 'Easy',
    statement: 'Given an integer array `nums`, find the subarray with the largest sum and return its sum.',
    inputFormat: 'An array of integers `nums`.',
    outputFormat: 'An integer representing the largest subarray sum.',
    sampleCases: [
        {
            input: 'nums = [-2,1,-3,4,-1,2,1,-5,4]',
            output: '6',
            explanation: 'The subarray [4,-1,2,1] has the largest sum 6.',
        },
        {
            input: 'nums = [5,4,-1,7,8]',
            output: '23',
        },
    ],
    hiddenTestCases: [
        { input: '[1]', expectedOutput: '1' },
        { input: '[-1]', expectedOutput: '-1' },
    ],
    points: 100,
  },
  {
    id: '7',
    title: 'Longest Substring Without Repeating Characters',
    difficulty: 'Medium',
    statement: 'Given a string `s`, find the length of the longest substring without repeating characters.',
    inputFormat: 'A string `s`.',
    outputFormat: 'An integer representing the length of the longest substring.',
    sampleCases: [
        {
            input: 's = "abcabcbb"',
            output: '3',
            explanation: 'The answer is "abc", with the length of 3.',
        },
        {
            input: 's = "bbbbb"',
            output: '1',
        },
        {
            input: 's = "pwwkew"',
            output: '3',
            explanation: 'The answer is "wke", with the length of 3. Notice that the answer must be a substring, "pwke" is a subsequence and not a substring.'
        }
    ],
    hiddenTestCases: [
        { input: '" "', expectedOutput: '1' },
        { input: '"dvdf"', expectedOutput: '3' },
    ],
    points: 200,
  },
  {
    id: '8',
    title: '3Sum',
    difficulty: 'Medium',
    statement: 'Given an integer array `nums`, return all the triplets `[nums[i], nums[j], nums[k]]` such that `i != j`, `i != k`, and `j != k`, and `nums[i] + nums[j] + nums[k] == 0`. Notice that the solution set must not contain duplicate triplets.',
    inputFormat: 'An array of integers `nums`.',
    outputFormat: 'A list of triplets.',
    sampleCases: [
        {
            input: 'nums = [-1,0,1,2,-1,-4]',
            output: '[[-1,-1,2],[-1,0,1]]'
        },
        {
            input: 'nums = [0,1,1]',
            output: '[]'
        }
    ],
    hiddenTestCases: [
        { input: '[0,0,0]', expectedOutput: '[[0,0,0]]' },
        { input: '[-2,0,1,1,2]', expectedOutput: '[[-2,0,2],[-2,1,1]]' }
    ],
    points: 200,
  },
  {
    id: '9',
    title: 'Median of Two Sorted Arrays',
    difficulty: 'Hard',
    statement: 'Given two sorted arrays `nums1` and `nums2` of size `m` and `n` respectively, return the median of the two sorted arrays. The overall run time complexity should be `O(log (m+n))`.',
    inputFormat: 'Two sorted arrays of integers, `nums1` and `nums2`.',
    outputFormat: 'A float representing the median.',
    sampleCases: [
        {
            input: 'nums1 = [1,3], nums2 = [2]',
            output: '2.00000',
        },
        {
            input: 'nums1 = [1,2], nums2 = [3,4]',
            output: '2.50000',
        },
    ],
    hiddenTestCases: [
        { input: '[0,0],[0,0]', expectedOutput: '0.00000' },
        { input: '[],[1]', expectedOutput: '1.00000' },
    ],
    points: 300,
  },
  {
    id: '10',
    title: 'Trapping Rain Water',
    difficulty: 'Hard',
    statement: 'Given `n` non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.',
    inputFormat: 'An array of non-negative integers `height`.',
    outputFormat: 'An integer representing the total trapped water.',
    sampleCases: [
        {
            input: 'height = [0,1,0,2,1,0,1,3,2,1,2,1]',
            output: '6',
        },
        {
            input: 'height = [4,2,0,3,2,5]',
            output: '9',
        },
    ],
    hiddenTestCases: [
        { input: '[4,2,3]', expectedOutput: '1' },
        { input: '[5,4,1,2]', expectedOutput: '1' },
    ],
    points: 300,
  },
];

export type LeaderboardEntry = {
  teamName: string;
  score: number;
};

export async function getLeaderboard(): Promise<LeaderboardEntry[]> {
    const leaderboardDocRef = doc(firestore, "contest", "leaderboard");
    const leaderboardDoc = await getDoc(leaderboardDocRef);
    if (leaderboardDoc.exists()) {
        const data = leaderboardDoc.data();
        // The data is stored as a map, convert it to an array
        return Object.entries(data).map(([teamName, score]) => ({
            teamName,
            score
        }));
    }
    return [];
}

export async function updateLeaderboard(teamName: string, points: number) {
    const leaderboardDocRef = doc(firestore, "contest", "leaderboard");
    
    await runTransaction(firestore, async (transaction) => {
        const leaderboardDoc = await transaction.get(leaderboardDocRef);
        if (!leaderboardDoc.exists()) {
            transaction.set(leaderboardDocRef, { [teamName]: points });
        } else {
            const currentScore = leaderboardDoc.data()[teamName] || 0;
            transaction.update(leaderboardDocRef, { [teamName]: currentScore + points });
        }
    });
}


// Functions for tracking solved problems
type SolvedProblems = {
    [problemId: string]: boolean;
};

async function getSolvedProblemsTracker(teamName: string): Promise<SolvedProblems> {
    const solvedDocRef = doc(firestore, "progress", teamName);
    const docSnap = await getDoc(solvedDocRef);
    if (docSnap.exists() && docSnap.data().solvedProblems) {
        return docSnap.data().solvedProblems;
    }
    return {};
}

export async function getSolvedProblems(teamName: string): Promise<string[]> {
    const tracker = await getSolvedProblemsTracker(teamName);
    return Object.keys(tracker);
}

export async function markProblemAsSolved(teamName: string, problemId: string) {
    const solvedDocRef = doc(firestore, "progress", teamName);
    
    await runTransaction(firestore, async (transaction) => {
        const progressDoc = await transaction.get(solvedDocRef);
        if (!progressDoc.exists()) {
            transaction.set(solvedDocRef, { solvedProblems: { [problemId]: true } });
        } else {
            transaction.update(solvedDocRef, {
                [`solvedProblems.${problemId}`]: true
            });
        }
    });
}

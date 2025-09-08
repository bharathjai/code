
import { Gamepad2, BrainCircuit, Shuffle, Bot, Rocket } from "lucide-react";

export const round2Games = [
  {
    id: "dsa-sorting",
    title: "DSA Sorting",
    description: "Drag and drop concepts into their correct data structure categories.",
    icon: Shuffle,
    href: "/round/2/dsa-sorting"
  },
  {
    id: "algo-race",
    title: "Algo Race",
    description: "Race against the clock to identify the fastest algorithm for given scenarios.",
    icon: Rocket,
    href: "/round/2/algo-race"
  },
  {
    id: "logic-puzzler",
    title: "Logic Puzzler",
    description: "Solve a series of logic puzzles related to programming conditions and loops.",
    icon: BrainCircuit,
    href: "/round/2/logic-puzzler"
  },
  {
    id: "code-guesser",
    title: "Code Guesser",
    description: "Guess the output of small, tricky code snippets in various languages.",
    icon: Bot,
    href: "/round/2/code-guesser"
  },
  {
    id: "complexity-match",
    title: "Complexity Match",
    description: "Match algorithms and operations to their correct Big O time complexity.",
    icon: Gamepad2,
    href: "/round/2/complexity-match"
  },
];


const ROUND_2_COMPLETED_KEY = "borderland-r2-completed";

type Round2Completion = {
    [teamName: string]: string[]; // list of completed game IDs
}

function getRound2CompletionData(): Round2Completion {
    if (typeof window === 'undefined') return {};
    const stored = localStorage.getItem(ROUND_2_COMPLETED_KEY);
    return stored ? JSON.parse(stored) : {};
}

export function markRound2GameAsCompleted(teamName: string, gameId: string) {
    if (typeof window === 'undefined') return;
    const completionData = getRound2CompletionData();
    if (!completionData[teamName]) {
        completionData[teamName] = [];
    }
    if (!completionData[teamName].includes(gameId)) {
        completionData[teamName].push(gameId);
        localStorage.setItem(ROUND_2_COMPLETED_KEY, JSON.stringify(completionData));
    }
}

export function getRound2CompletedGames(teamName: string): string[] {
    const completionData = getRound2CompletionData();
    return completionData[teamName] || [];
}

export function isRound2Finished(teamName: string): boolean {
    const completedGames = getRound2CompletedGames(teamName);
    return completedGames.length >= round2Games.length;
}


import { Gamepad2, BrainCircuit, Shuffle, Bot, Rocket } from "lucide-react";
import { firestore } from './firebase';
import { doc, getDoc, setDoc, runTransaction } from 'firebase/firestore';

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


type Round2Completion = {
    [gameId: string]: boolean;
}

async function getRound2CompletionData(teamName: string): Promise<Round2Completion> {
    const progressDocRef = doc(firestore, "progress", teamName);
    const docSnap = await getDoc(progressDocRef);
    if (docSnap.exists() && docSnap.data().round2Games) {
        return docSnap.data().round2Games;
    }
    return {};
}

export async function markRound2GameAsCompleted(teamName: string, gameId: string) {
    const progressDocRef = doc(firestore, "progress", teamName);
    
    await runTransaction(firestore, async (transaction) => {
        const progressDoc = await transaction.get(progressDocRef);
        if (!progressDoc.exists()) {
            transaction.set(progressDocRef, { round2Games: { [gameId]: true } });
        } else {
            transaction.update(progressDocRef, {
                [`round2Games.${gameId}`]: true
            });
        }
    });
}

export async function getRound2CompletedGames(teamName: string): Promise<string[]> {
    const completionData = await getRound2CompletionData(teamName);
    return Object.keys(completionData);
}

export async function isRound2Finished(teamName: string): Promise<boolean> {
    const completedGames = await getRound2CompletedGames(teamName);
    return completedGames.length >= round2Games.length;
}

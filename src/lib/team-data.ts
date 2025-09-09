
import { firestore } from './firebase';
import { doc, getDoc, setDoc, updateDoc, arrayUnion, runTransaction } from 'firebase/firestore';


const MAX_TEAM_MEMBERS = 3;

type Team = {
    members: string[]; // Array of usernames
    passwordHash: string;
}

// A simple hashing function for demonstration. 
// In a real app, use a proper library like bcrypt.
function hashPassword(password: string): string {
    let hash = 0;
    for (let i = 0; i < password.length; i++) {
        const char = password.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash; // Convert to 32bit integer
    }
    return hash.toString();
}

async function getTeam(teamName: string): Promise<Team | null> {
    const teamDocRef = doc(firestore, "teams", teamName);
    const teamDoc = await getDoc(teamDocRef);
    if (teamDoc.exists()) {
        return teamDoc.data() as Team;
    }
    return null;
}

export async function teamExists(teamName: string): Promise<boolean> {
    const team = await getTeam(teamName);
    return !!team;
}

export async function addUserToTeam(teamName: string, username: string, password?: string) {
  const teamDocRef = doc(firestore, "teams", teamName);

  try {
    await runTransaction(firestore, async (transaction) => {
      const teamDoc = await transaction.get(teamDocRef);

      if (!teamDoc.exists()) {
        // Team doesn't exist, create it
        if (!password) throw new Error("A password is required to create a new team.");
        const newTeam: Team = {
          members: [username],
          passwordHash: hashPassword(password),
        };
        transaction.set(teamDocRef, newTeam);
      } else {
        // Team exists, add user
        const teamData = teamDoc.data() as Team;
        if (teamData.members.includes(username)) {
          return; // User already in team
        }
        if (teamData.members.length >= MAX_TEAM_MEMBERS) {
          throw new Error("Team is already full.");
        }
        transaction.update(teamDocRef, {
          members: arrayUnion(username)
        });
      }
    });
  } catch (e) {
    console.error("Transaction failed: ", e);
    // In a real app, you'd want to handle this more gracefully
    throw e; // re-throw the error to be handled by the caller
  }
}

export async function isTeamFull(teamName: string, username: string): Promise<boolean> {
  const team = await getTeam(teamName);
  // If team doesn't exist, it's not full.
  if (!team || !team.members) {
    return false;
  }
  // Don't count the user if they are already in the team.
  if (team.members.includes(username)) {
    return false;
  }
  return team.members.length >= MAX_TEAM_MEMBERS;
}

export async function validateTeamPassword(teamName: string, password: string): Promise<boolean> {
    const team = await getTeam(teamName);
    // If team doesn't exist, password check passes because a new team will be created.
    if (!team) {
        return true; 
    }
    return team.passwordHash === hashPassword(password);
}

export async function getTeamMembers(teamName: string): Promise<string[]> {
    const team = await getTeam(teamName);
    return team?.members || [];
}

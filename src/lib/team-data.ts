


const TEAMS_DATA_KEY = "borderland-teams";
const MAX_TEAM_MEMBERS = 3;

type Team = {
    members: string[]; // Array of usernames
    passwordHash: string;
}

type TeamData = {
  [teamName: string]: Team; 
};

function getTeams(): TeamData {
  if (typeof window === 'undefined') {
    return {};
  }
  const stored = localStorage.getItem(TEAMS_DATA_KEY);
  try {
    return stored ? JSON.parse(stored) : {};
  } catch (e) {
    return {};
  }
}

function saveTeams(teams: TeamData) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(TEAMS_DATA_KEY, JSON.stringify(teams));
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

export function teamExists(teamName: string): boolean {
    const teams = getTeams();
    return !!teams[teamName];
}

export function addUserToTeam(teamName: string, username: string, password?: string) {
  const teams = getTeams();
  if (!teams[teamName]) {
    if (!password) throw new Error("A password is required to create a new team.");
    teams[teamName] = {
        members: [],
        passwordHash: hashPassword(password)
    };
  }

  if (!teams[teamName].members.includes(username)) {
    if (teams[teamName].members.length >= MAX_TEAM_MEMBERS) {
        throw new Error("Team is already full.");
    }
    teams[teamName].members.push(username);
  }
  saveTeams(teams);
}

export function isTeamFull(teamName: string, username: string): boolean {
  const teams = getTeams();
  const team = teams[teamName];
  // If team doesn't exist, it's not full.
  if (!team || !team.members) {
    return false;
  }
  
  // If the user is already a member, they can log in again.
  if (team.members.includes(username)) {
      return false;
  }

  return team.members.length >= MAX_TEAM_MEMBERS;
}

export function validateTeamPassword(teamName: string, password: string): boolean {
    const teams = getTeams();
    const team = teams[teamName];
    // If the team doesn't exist yet, any password is valid for creation
    if (!team) {
        return true;
    }
    return team.passwordHash === hashPassword(password);
}

export function getTeamMembers(teamName: string): string[] {
    const teams = getTeams();
    const team = teams[teamName];
    return team?.members || [];
}

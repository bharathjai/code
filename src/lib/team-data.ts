
const TEAMS_DATA_KEY = "borderland-teams";
const MAX_TEAM_MEMBERS = 3;

type TeamData = {
  [teamName: string]: string[]; // Array of usernames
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

export function addUserToTeam(teamName: string, username: string) {
  const teams = getTeams();
  if (!teams[teamName]) {
    teams[teamName] = [];
  }
  if (!teams[teamName].includes(username)) {
    teams[teamName].push(username);
  }
  saveTeams(teams);
}

export function isTeamFull(teamName: string, username: string): boolean {
  const teams = getTeams();
  const members = teams[teamName] || [];
  
  // If the user is already a member, they can log in again.
  if (members.includes(username)) {
      return false;
  }

  return members.length >= MAX_TEAM_MEMBERS;
}

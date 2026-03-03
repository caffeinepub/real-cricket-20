import { create } from "zustand";

export type GamePhase =
  | "menu"
  | "team-select"
  | "stadium-select"
  | "toss"
  | "batting"
  | "bowling"
  | "innings-break"
  | "game-over"
  | "leaderboard"
  | "tournament"
  | "challenge";

export type ShotType = "defensive" | "balanced" | "aggressive" | "brute";
export type DeliveryType = "fast" | "swing" | "spin";
export type TimeOfDay = "morning" | "afternoon" | "dusk" | "night";
export type CameraMode = "broadcast" | "side-on" | "procam";
export type MatchType = "quickMatch" | "challenge" | "tournament";

export interface TeamData {
  name: string;
  countryCode: string;
  flag: string;
  battingRating: number;
  bowlingRating: number;
  fieldingRating: number;
  primaryColor: string;
}

export interface BallEvent {
  runs: number;
  isWicket: boolean;
  isBoundary: boolean;
  isSix: boolean;
  commentary: string;
}

export interface InningsScore {
  runs: number;
  wickets: number;
  balls: number;
  ballEvents: BallEvent[];
}

export interface TournamentTeam {
  team: TeamData;
  group: number;
  played: number;
  won: number;
  lost: number;
  points: number;
  nrr: number;
}

export type TournamentPhase = "group" | "semifinal" | "final" | "complete";

export interface TournamentMatch {
  id: number;
  team1: TeamData;
  team2: TeamData;
  team1Score?: InningsScore;
  team2Score?: InningsScore;
  winner?: TeamData;
  phase: TournamentPhase;
  isPlayerMatch: boolean;
  played: boolean;
}

export interface ChallengeMode {
  id: number;
  title: string;
  description: string;
  difficulty: number;
  target: number;
  overs: number;
  playerTeam: string;
  opponentTeam: string;
  startWickets?: number;
  startBalls?: number;
  startRuns?: number;
}

export interface Stadium {
  id: string;
  name: string;
  city: string;
  description: string;
  primaryColor: string;
  skyColor: string;
}

export const STADIUMS: Stadium[] = [
  {
    id: "mumbai",
    name: "Wankhede Stadium",
    city: "Mumbai",
    description: "The iconic home of Mumbai cricket, where legends are made",
    primaryColor: "#0a3d62",
    skyColor: "#1a1a2e",
  },
  {
    id: "melbourne",
    name: "Melbourne Cricket Ground",
    city: "Melbourne",
    description: "The cathedral of cricket, capacity 100,000 passionate fans",
    primaryColor: "#1e3a1e",
    skyColor: "#0d1b2a",
  },
  {
    id: "london",
    name: "Lord's Cricket Ground",
    city: "London",
    description: "The home of cricket, where tradition meets excellence",
    primaryColor: "#2c1810",
    skyColor: "#2d3436",
  },
  {
    id: "dubai",
    name: "Dubai International Stadium",
    city: "Dubai",
    description: "Under the desert stars, where night cricket thrives",
    primaryColor: "#1a0a00",
    skyColor: "#0d0d1a",
  },
  {
    id: "capetown",
    name: "Newlands Cricket Ground",
    city: "Cape Town",
    description: "Table Mountain watches as history is written on this field",
    primaryColor: "#002147",
    skyColor: "#1a2f4a",
  },
  {
    id: "kolkata",
    name: "Eden Gardens",
    city: "Kolkata",
    description: "The largest stadium in India, a cauldron of passion",
    primaryColor: "#1a0033",
    skyColor: "#0a0020",
  },
];

export const TEAMS: TeamData[] = [
  {
    name: "India",
    countryCode: "IN",
    flag: "🇮🇳",
    battingRating: 92,
    bowlingRating: 88,
    fieldingRating: 85,
    primaryColor: "#0033A0",
  },
  {
    name: "Australia",
    countryCode: "AU",
    flag: "🇦🇺",
    battingRating: 90,
    bowlingRating: 91,
    fieldingRating: 88,
    primaryColor: "#FFCD00",
  },
  {
    name: "England",
    countryCode: "GB",
    flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    battingRating: 88,
    bowlingRating: 87,
    fieldingRating: 84,
    primaryColor: "#003399",
  },
  {
    name: "Pakistan",
    countryCode: "PK",
    flag: "🇵🇰",
    battingRating: 85,
    bowlingRating: 93,
    fieldingRating: 82,
    primaryColor: "#006600",
  },
  {
    name: "South Africa",
    countryCode: "ZA",
    flag: "🇿🇦",
    battingRating: 87,
    bowlingRating: 89,
    fieldingRating: 90,
    primaryColor: "#007A4D",
  },
  {
    name: "New Zealand",
    countryCode: "NZ",
    flag: "🇳🇿",
    battingRating: 86,
    bowlingRating: 88,
    fieldingRating: 87,
    primaryColor: "#000000",
  },
  {
    name: "West Indies",
    countryCode: "WI",
    flag: "🏝️",
    battingRating: 84,
    bowlingRating: 86,
    fieldingRating: 83,
    primaryColor: "#7B0000",
  },
  {
    name: "Sri Lanka",
    countryCode: "LK",
    flag: "🇱🇰",
    battingRating: 82,
    bowlingRating: 85,
    fieldingRating: 81,
    primaryColor: "#003580",
  },
];

export const CHALLENGES: ChallengeMode[] = [
  {
    id: 1,
    title: "Chase 183 vs Australia",
    description:
      "2011 WC Final - India needs 183 to win. Sachin's dream is in your hands!",
    difficulty: 3,
    target: 183,
    overs: 50,
    playerTeam: "India",
    opponentTeam: "Australia",
    startRuns: 0,
    startWickets: 0,
    startBalls: 0,
  },
  {
    id: 2,
    title: "Chase 281 vs England",
    description:
      "Classic T20 chase - England set 281. Can you surpass the impossible?",
    difficulty: 4,
    target: 281,
    overs: 20,
    playerTeam: "India",
    opponentTeam: "England",
    startRuns: 0,
    startWickets: 0,
    startBalls: 0,
  },
  {
    id: 3,
    title: "Chase 350 vs South Africa",
    description:
      "The mountain of runs - 350 to beat! Batting at its absolute best.",
    difficulty: 5,
    target: 350,
    overs: 50,
    playerTeam: "Pakistan",
    opponentTeam: "South Africa",
    startRuns: 0,
    startWickets: 0,
    startBalls: 0,
  },
  {
    id: 4,
    title: "Last Over Drama",
    description: "20 needed from the last over. Every ball is a final!",
    difficulty: 4,
    target: 200,
    overs: 20,
    playerTeam: "West Indies",
    opponentTeam: "New Zealand",
    startRuns: 180,
    startWickets: 5,
    startBalls: 114,
  },
  {
    id: 5,
    title: "T20 Thriller",
    description: "36 needed from the last 2 overs. The crowd is electric!",
    difficulty: 5,
    target: 185,
    overs: 20,
    playerTeam: "Sri Lanka",
    opponentTeam: "Australia",
    startRuns: 149,
    startWickets: 4,
    startBalls: 108,
  },
];

interface GameState {
  phase: GamePhase;
  timeOfDay: TimeOfDay;
  cameraMode: CameraMode;
  selectedStadium: Stadium;
  matchType: MatchType;
  currentChallenge: ChallengeMode | null;

  playerTeam: TeamData | null;
  opponentTeam: TeamData | null;
  isPlayerBatting: boolean;
  tossWinner: "player" | "opponent" | null;

  playerScore: InningsScore;
  opponentScore: InningsScore;
  currentInnings: 1 | 2;
  target: number;
  totalOvers: number;

  selectedShot: ShotType;
  selectedDelivery: DeliveryType;
  timingActive: boolean;
  timingScore: number;
  lastBallEvent: BallEvent | null;
  ballAnimating: boolean;
  showResult: string;

  tournament: {
    teams: TournamentTeam[];
    matches: TournamentMatch[];
    phase: TournamentPhase;
    playerTeam: TeamData | null;
  } | null;

  finalScore: number;

  setPhase: (phase: GamePhase) => void;
  setTimeOfDay: (t: TimeOfDay) => void;
  setCameraMode: (m: CameraMode) => void;
  setStadium: (s: Stadium) => void;
  selectPlayerTeam: (team: TeamData) => void;
  setIsPlayerBatting: (v: boolean) => void;
  setMatchType: (t: MatchType) => void;
  setCurrentChallenge: (c: ChallengeMode | null) => void;
  startToss: () => void;

  setSelectedShot: (s: ShotType) => void;
  setSelectedDelivery: (d: DeliveryType) => void;
  triggerTiming: () => void;
  submitTiming: () => void;
  setBallAnimating: (v: boolean) => void;
  setShowResult: (r: string) => void;
  processAIBat: () => void;

  initTournament: () => void;
  advanceTournament: () => void;

  resetMatch: () => void;
  goToMainMenu: () => void;
  calculateFinalScore: () => number;
}

const emptyScore = (): InningsScore => ({
  runs: 0,
  wickets: 0,
  balls: 0,
  ballEvents: [],
});

const SHOT_CONFIG = {
  defensive: {
    power: 0.3,
    risk: 0.03,
    minRuns: 0,
    maxRuns: 2,
    label: "Defensive",
  },
  balanced: {
    power: 0.6,
    risk: 0.1,
    minRuns: 0,
    maxRuns: 4,
    label: "Balanced",
  },
  aggressive: {
    power: 0.8,
    risk: 0.18,
    minRuns: 1,
    maxRuns: 6,
    label: "Aggressive",
  },
  brute: { power: 1.0, risk: 0.28, minRuns: 4, maxRuns: 6, label: "Brute" },
};

const COMMENTARY = {
  0: [
    "Dot ball! Excellent bowling.",
    "No run, good length delivery.",
    "Played defensively, no run.",
  ],
  1: ["Nudged for a single.", "Quick single taken!", "Turned for one."],
  2: ["Good running, two taken!", "Driven for two.", "Punched for a couple."],
  3: [
    "Running hard, three runs!",
    "Superb running between wickets!",
    "Three down the ground!",
  ],
  4: [
    "FOUR! Cracking shot to the boundary!",
    "FOUR! Driven beautifully!",
    "FOUR! Crashing through the covers!",
  ],
  6: [
    "SIX! Massive hit over the ropes!",
    "SIX! Cleared the boundary comfortably!",
    "SIX! What a shot!",
  ],
  wicket: [
    "OUT! The stumps are shattered!",
    "OUT! Caught behind!",
    "OUT! What a delivery!",
    "WICKET! He has to go!",
  ],
};

function getCommentary(runs: number, isWicket: boolean): string {
  if (isWicket) {
    return COMMENTARY.wicket[
      Math.floor(Math.random() * COMMENTARY.wicket.length)
    ];
  }
  const key = runs as keyof typeof COMMENTARY;
  const arr = COMMENTARY[key] || COMMENTARY[1];
  return arr[Math.floor(Math.random() * arr.length)];
}

function calculateRuns(
  shot: ShotType,
  timing: number,
  teamRating: number,
): { runs: number; isWicket: boolean } {
  const config = SHOT_CONFIG[shot];
  const timingMult = timing / 100;
  const ratingBonus = (teamRating - 80) / 200;

  const riskAdjusted = config.risk * (1 - timingMult * 0.5) * (1 + ratingBonus);
  if (Math.random() < riskAdjusted) {
    return { runs: 0, isWicket: true };
  }

  const range = config.maxRuns - config.minRuns;
  const rawRuns =
    config.minRuns +
    Math.floor(
      timingMult * range * config.power +
        Math.random() * range * (1 - config.power),
    );
  const runs = Math.min(rawRuns, 6);
  return { runs, isWicket: false };
}

export const useGameStore = create<GameState>((set, get) => ({
  phase: "menu",
  timeOfDay: "night",
  cameraMode: "broadcast",
  selectedStadium: STADIUMS[0],
  matchType: "quickMatch",
  currentChallenge: null,

  playerTeam: null,
  opponentTeam: null,
  isPlayerBatting: true,
  tossWinner: null,

  playerScore: emptyScore(),
  opponentScore: emptyScore(),
  currentInnings: 1,
  target: 0,
  totalOvers: 20,

  selectedShot: "balanced",
  selectedDelivery: "fast",
  timingActive: false,
  timingScore: 0,
  lastBallEvent: null,
  ballAnimating: false,
  showResult: "",

  tournament: null,

  finalScore: 0,

  setPhase: (phase) => set({ phase }),
  setTimeOfDay: (timeOfDay) => set({ timeOfDay }),
  setCameraMode: (cameraMode) => set({ cameraMode }),
  setStadium: (selectedStadium) => set({ selectedStadium }),
  setMatchType: (matchType) => set({ matchType }),
  setCurrentChallenge: (currentChallenge) => set({ currentChallenge }),

  selectPlayerTeam: (team) => {
    const others = TEAMS.filter((t) => t.name !== team.name);
    const opponent = others[Math.floor(Math.random() * others.length)];
    set({ playerTeam: team, opponentTeam: opponent });
  },

  setIsPlayerBatting: (isPlayerBatting) => set({ isPlayerBatting }),

  startToss: () => {
    const tossWinner = Math.random() > 0.5 ? "player" : "opponent";
    const isPlayerBatting =
      tossWinner === "player" ? Math.random() > 0.5 : Math.random() > 0.5;
    set({
      tossWinner,
      isPlayerBatting,
      playerScore: emptyScore(),
      opponentScore: emptyScore(),
      currentInnings: 1,
      target: 0,
    });
  },

  setSelectedShot: (selectedShot) => set({ selectedShot }),
  setSelectedDelivery: (selectedDelivery) => set({ selectedDelivery }),

  triggerTiming: () => set({ timingActive: true, timingScore: 0 }),

  submitTiming: () => {
    const state = get();
    if (!state.timingActive) return;

    set({ timingActive: false });

    const {
      playerScore,
      isPlayerBatting,
      currentInnings,
      totalOvers,
      selectedShot,
      timingScore,
      playerTeam,
    } = state;

    if (isPlayerBatting) {
      const rating = playerTeam?.battingRating ?? 85;
      const { runs, isWicket } = calculateRuns(
        selectedShot,
        timingScore,
        rating,
      );
      const isBoundary = runs === 4;
      const isSix = runs === 6;
      const commentary = getCommentary(runs, isWicket);

      const event: BallEvent = {
        runs,
        isWicket,
        isBoundary,
        isSix,
        commentary,
      };

      const newScore: InningsScore = {
        runs: playerScore.runs + (isWicket ? 0 : runs),
        wickets: playerScore.wickets + (isWicket ? 1 : 0),
        balls: playerScore.balls + 1,
        ballEvents: [...playerScore.ballEvents, event],
      };

      set({
        playerScore: newScore,
        lastBallEvent: event,
        ballAnimating: true,
        showResult: isWicket
          ? "OUT!"
          : runs === 6
            ? "SIX!"
            : runs === 4
              ? "FOUR!"
              : "",
      });

      // Check innings end
      const oversCompleted = Math.floor(newScore.balls / 6);
      const isAllOut = newScore.wickets >= 10;
      const isOversComplete = oversCompleted >= totalOvers;

      if (isAllOut || isOversComplete) {
        if (currentInnings === 1) {
          set({
            currentInnings: 2,
            target: newScore.runs + 1,
            isPlayerBatting: false,
            phase: "innings-break",
          });
        } else {
          const finalScore = get().calculateFinalScore();
          set({ phase: "game-over", finalScore });
        }
      }
    }
  },

  setBallAnimating: (ballAnimating) => set({ ballAnimating }),
  setShowResult: (showResult) => set({ showResult }),

  processAIBat: () => {
    const state = get();
    const {
      opponentScore,
      isPlayerBatting,
      currentInnings,
      target,
      totalOvers,
      opponentTeam,
    } = state;

    if (isPlayerBatting) return;

    const rating = opponentTeam?.battingRating ?? 82;
    const oversLeft = totalOvers - Math.floor(opponentScore.balls / 6);
    const needed = currentInnings === 2 ? target - opponentScore.runs : 0;
    const rrRequired = oversLeft > 0 ? needed / oversLeft : 99;

    // AI shot selection based on situation
    let shot: ShotType = "balanced";
    if (currentInnings === 2) {
      if (rrRequired > 12) shot = "brute";
      else if (rrRequired > 9) shot = "aggressive";
      else if (rrRequired < 5) shot = "defensive";
      else shot = "balanced";
    } else {
      const rand = Math.random();
      if (rand < 0.3) shot = "defensive";
      else if (rand < 0.6) shot = "balanced";
      else if (rand < 0.85) shot = "aggressive";
      else shot = "brute";
    }

    const timing = 30 + Math.random() * 60;
    const { runs, isWicket } = calculateRuns(shot, timing, rating);
    const isBoundary = runs === 4;
    const isSix = runs === 6;
    const commentary = getCommentary(runs, isWicket);
    const event: BallEvent = { runs, isWicket, isBoundary, isSix, commentary };

    const newScore: InningsScore = {
      runs: opponentScore.runs + (isWicket ? 0 : runs),
      wickets: opponentScore.wickets + (isWicket ? 1 : 0),
      balls: opponentScore.balls + 1,
      ballEvents: [...opponentScore.ballEvents, event],
    };

    set({
      opponentScore: newScore,
      lastBallEvent: event,
      ballAnimating: true,
      showResult: isWicket
        ? "OUT!"
        : runs === 6
          ? "SIX!"
          : runs === 4
            ? "FOUR!"
            : "",
    });

    const oversCompleted = Math.floor(newScore.balls / 6);
    const isAllOut = newScore.wickets >= 10;
    const isOversComplete = oversCompleted >= totalOvers;
    const chaseComplete = currentInnings === 2 && newScore.runs >= target;

    if (isAllOut || isOversComplete || chaseComplete) {
      if (currentInnings === 1) {
        set({
          currentInnings: 2,
          target: newScore.runs + 1,
          isPlayerBatting: true,
          phase: "innings-break",
        });
      } else {
        const finalScore = get().calculateFinalScore();
        set({ phase: "game-over", finalScore });
      }
    }
  },

  initTournament: () => {
    const { playerTeam } = get();
    if (!playerTeam) return;

    const allTeams = [...TEAMS];
    // Shuffle and ensure playerTeam is first
    const others = allTeams.filter((t) => t.name !== playerTeam.name);
    const shuffled = others.sort(() => Math.random() - 0.5);

    const tournamentTeams: TournamentTeam[] = [
      playerTeam,
      ...shuffled.slice(0, 7),
    ].map((team, idx) => ({
      team,
      group: idx < 4 ? 0 : 1,
      played: 0,
      won: 0,
      lost: 0,
      points: 0,
      nrr: 0,
    }));

    const matches: TournamentMatch[] = [];
    let matchId = 0;

    // Group stage
    for (let g = 0; g < 2; g++) {
      const groupTeams = tournamentTeams
        .filter((t) => t.group === g)
        .map((t) => t.team);
      for (let i = 0; i < groupTeams.length; i++) {
        for (let j = i + 1; j < groupTeams.length; j++) {
          const isPlayerMatch =
            groupTeams[i].name === playerTeam.name ||
            groupTeams[j].name === playerTeam.name;
          matches.push({
            id: matchId++,
            team1: groupTeams[i],
            team2: groupTeams[j],
            phase: "group",
            isPlayerMatch,
            played: false,
          });
        }
      }
    }

    set({
      tournament: {
        teams: tournamentTeams,
        matches,
        phase: "group",
        playerTeam,
      },
    });
  },

  advanceTournament: () => {
    // Simplified tournament advancement
    const state = get();
    if (!state.tournament) return;
    set({ tournament: { ...state.tournament, phase: "complete" } });
  },

  calculateFinalScore: () => {
    const state = get();
    const {
      playerScore,
      opponentScore,
      isPlayerBatting,
      currentInnings,
      target,
    } = state;

    let score = playerScore.runs * 10;

    if (currentInnings === 2) {
      if (isPlayerBatting && playerScore.runs >= target) {
        // Player won
        const margin = 10 - playerScore.wickets;
        score += margin * 100 + (120 - Math.floor(playerScore.balls / 6)) * 50;
      } else if (!isPlayerBatting && opponentScore.runs < target) {
        // Player won (bowled opponent out)
        const margin = target - 1 - opponentScore.runs;
        score += margin * 20 + 500;
      }
    }

    return score;
  },

  resetMatch: () =>
    set({
      playerScore: emptyScore(),
      opponentScore: emptyScore(),
      currentInnings: 1,
      target: 0,
      lastBallEvent: null,
      ballAnimating: false,
      showResult: "",
      timingActive: false,
      timingScore: 0,
    }),

  goToMainMenu: () =>
    set({
      phase: "menu",
      playerTeam: null,
      opponentTeam: null,
      playerScore: emptyScore(),
      opponentScore: emptyScore(),
      currentInnings: 1,
      target: 0,
      lastBallEvent: null,
      ballAnimating: false,
      showResult: "",
      tossWinner: null,
      tournament: null,
      currentChallenge: null,
    }),
}));

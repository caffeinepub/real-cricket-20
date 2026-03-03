import { Toaster } from "@/components/ui/sonner";
import ChallengeScreen from "./screens/ChallengeScreen";
import GameOverScreen from "./screens/GameOverScreen";
import InningsBreakScreen from "./screens/InningsBreakScreen";
import LeaderboardScreen from "./screens/LeaderboardScreen";
import MainMenuScreen from "./screens/MainMenuScreen";
import MatchScreen from "./screens/MatchScreen";
import StadiumSelectScreen from "./screens/StadiumSelectScreen";
import TeamSelectScreen from "./screens/TeamSelectScreen";
import TossScreen from "./screens/TossScreen";
import TournamentScreen from "./screens/TournamentScreen";
import { useGameStore } from "./store/gameStore";

export default function App() {
  const phase = useGameStore((state) => state.phase);

  return (
    <div className="fixed inset-0 overflow-hidden bg-background">
      {phase === "menu" && <MainMenuScreen />}
      {phase === "team-select" && <TeamSelectScreen />}
      {phase === "stadium-select" && <StadiumSelectScreen />}
      {phase === "toss" && <TossScreen />}
      {(phase === "batting" || phase === "bowling") && <MatchScreen />}
      {phase === "innings-break" && <InningsBreakScreen />}
      {phase === "game-over" && <GameOverScreen />}
      {phase === "leaderboard" && <LeaderboardScreen />}
      {phase === "challenge" && <ChallengeScreen />}
      {phase === "tournament" && <TournamentScreen />}

      <Toaster theme="dark" position="top-right" />
    </div>
  );
}

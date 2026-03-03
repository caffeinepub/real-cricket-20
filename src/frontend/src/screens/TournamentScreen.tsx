import { ArrowLeft, Trophy, Users } from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";
import { TEAMS, useGameStore } from "../store/gameStore";

export default function TournamentScreen() {
  const { tournament, initTournament, setPhase, playerTeam, selectPlayerTeam } =
    useGameStore();

  useEffect(() => {
    if (!playerTeam) {
      // Auto-select India if no team selected
      selectPlayerTeam(TEAMS[0]);
    }
  }, [playerTeam, selectPlayerTeam]);

  useEffect(() => {
    if (playerTeam && !tournament) {
      initTournament();
    }
  }, [playerTeam, tournament, initTournament]);

  const handleStartGroupMatch = () => {
    useGameStore.setState({ matchType: "tournament" });
    setPhase("toss");
  };

  const groups = tournament
    ? [0, 1].map((g) => tournament.teams.filter((t) => t.group === g))
    : [];

  return (
    <div className="relative w-full h-full flex flex-col overflow-hidden stadium-gradient">
      {/* Header */}
      <div className="flex items-center gap-4 p-4 pt-6">
        <motion.button
          onClick={() => setPhase("menu")}
          whileTap={{ scale: 0.95 }}
          className="glass-panel rounded-lg p-2 text-white/70 hover:text-white transition-colors"
        >
          <ArrowLeft size={20} />
        </motion.button>
        <div>
          <h1 className="font-display font-black text-2xl text-white">
            Tournament
          </h1>
          <p className="text-white/50 text-sm font-body">Champions Cup 2025</p>
        </div>
        <div className="ml-auto">
          <Trophy size={24} className="gold-text" />
        </div>
      </div>

      {!tournament ? (
        <div className="flex-1 flex items-center justify-center">
          <div className="font-display text-white/50 animate-pulse">
            Setting up tournament...
          </div>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto p-4 no-scrollbar">
          {/* Tournament bracket header */}
          <div className="glass-panel rounded-xl p-4 mb-4 border border-primary/30 text-center">
            <div className="font-display font-black text-primary text-lg">
              GROUP STAGE
            </div>
            <div className="text-white/50 font-body text-sm">
              Top 2 from each group advance
            </div>
          </div>

          {/* Groups */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {groups.map((group, gi) => (
              <div
                key={gi === 0 ? "group-a" : "group-b"}
                className="glass-panel rounded-xl p-4 border border-white/10"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Users size={16} className="text-primary" />
                  <span className="font-display font-bold text-white">
                    Group {gi === 0 ? "A" : "B"}
                  </span>
                </div>

                {/* Table header */}
                <div className="flex items-center gap-2 text-white/40 text-xs font-body mb-2 px-2">
                  <span className="flex-1">Team</span>
                  <span className="w-6 text-center">P</span>
                  <span className="w-6 text-center">W</span>
                  <span className="w-6 text-center">L</span>
                  <span className="w-8 text-center">Pts</span>
                </div>

                {/* Teams */}
                {group.map((teamEntry) => (
                  <div
                    key={teamEntry.team.name}
                    className={`flex items-center gap-2 py-2 px-2 rounded-lg text-sm
                      ${
                        teamEntry.team.name === playerTeam?.name
                          ? "bg-primary/10 border border-primary/30"
                          : ""
                      }`}
                  >
                    <span className="text-base">{teamEntry.team.flag}</span>
                    <span className="flex-1 font-display font-bold text-white text-xs truncate">
                      {teamEntry.team.name}
                    </span>
                    <span className="w-6 text-center text-white/50 font-body text-xs">
                      {teamEntry.played}
                    </span>
                    <span className="w-6 text-center text-green-400 font-body text-xs">
                      {teamEntry.won}
                    </span>
                    <span className="w-6 text-center text-red-400 font-body text-xs">
                      {teamEntry.lost}
                    </span>
                    <span className="w-8 text-center font-display font-bold text-primary text-xs">
                      {teamEntry.points}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Knockout bracket */}
          <div className="glass-panel rounded-xl p-4 border border-white/10 mb-4">
            <div className="font-display font-bold text-white mb-3 flex items-center gap-2">
              <Trophy size={16} className="gold-text" />
              Knockout Stage
            </div>
            <div className="flex items-center justify-center gap-4 text-center">
              <div className="glass-panel rounded-lg p-3 border border-white/10 flex-1">
                <div className="text-white/40 text-xs font-body">
                  Semi-Final 1
                </div>
                <div className="text-white/60 font-display font-bold text-xs mt-1">
                  1A vs 2B
                </div>
              </div>
              <div className="text-white/30">→</div>
              <div className="glass-panel rounded-lg p-3 border border-primary/30 flex-1">
                <div className="gold-text text-xs font-body">FINAL</div>
                <div className="text-white/60 font-display font-bold text-xs mt-1">
                  TBD
                </div>
              </div>
              <div className="text-white/30">←</div>
              <div className="glass-panel rounded-lg p-3 border border-white/10 flex-1">
                <div className="text-white/40 text-xs font-body">
                  Semi-Final 2
                </div>
                <div className="text-white/60 font-display font-bold text-xs mt-1">
                  1B vs 2A
                </div>
              </div>
            </div>
          </div>

          {/* Your next match */}
          <div className="glass-panel rounded-xl p-4 border border-primary/30">
            <div className="font-display font-bold text-primary mb-2">
              Your Next Match
            </div>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{playerTeam?.flag}</span>
                <span className="font-display font-bold text-white">
                  {playerTeam?.name}
                </span>
              </div>
              <span className="text-white/40 font-display font-bold">VS</span>
              <div className="flex items-center gap-2">
                <span className="text-2xl">
                  {tournament.teams.find(
                    (t) =>
                      t.group ===
                        tournament.teams.find(
                          (p) => p.team.name === playerTeam?.name,
                        )?.group && t.team.name !== playerTeam?.name,
                  )?.team.flag || "🏏"}
                </span>
                <span className="font-display font-bold text-white">
                  {tournament.teams.find(
                    (t) =>
                      t.group ===
                        tournament.teams.find(
                          (p) => p.team.name === playerTeam?.name,
                        )?.group && t.team.name !== playerTeam?.name,
                  )?.team.name || "TBD"}
                </span>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleStartGroupMatch}
              className="w-full btn-primary-game rounded-xl py-3 font-display font-black text-white"
            >
              PLAY NEXT MATCH →
            </motion.button>
          </div>
        </div>
      )}
    </div>
  );
}

import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Medal, Trophy } from "lucide-react";
import { motion } from "motion/react";
import { useActor } from "../hooks/useActor";
import { useGameStore } from "../store/gameStore";

const MATCH_TYPE_LABELS: Record<string, string> = {
  quickMatch: "Quick",
  challenge: "Challenge",
  tournament: "Tournament",
};

export default function LeaderboardScreen() {
  const { setPhase } = useGameStore();
  const { actor, isFetching } = useActor();

  const { data: entries = [], isLoading } = useQuery({
    queryKey: ["leaderboard"],
    queryFn: async () => {
      if (!actor) return [];
      const data = await actor.getTopLeaderboardEntries();
      return [...data].sort((a, b) => Number(b.score) - Number(a.score));
    },
    enabled: !!actor && !isFetching,
  });

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Trophy size={16} className="text-yellow-400" />;
    if (rank === 2) return <Medal size={16} className="text-slate-300" />;
    if (rank === 3) return <Medal size={16} className="text-amber-600" />;
    return (
      <span className="font-display font-bold text-white/40 text-sm w-4 text-center">
        {rank}
      </span>
    );
  };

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
            Leaderboard
          </h1>
          <p className="text-white/50 text-sm font-body">
            Top cricket champions
          </p>
        </div>
        <div className="ml-auto">
          <Trophy size={24} className="gold-text" />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 no-scrollbar">
        {isLoading || isFetching ? (
          <div className="flex flex-col gap-3">
            {Array.from({ length: 8 }, (_, i) => i).map((i) => (
              <div
                key={i}
                className="glass-panel rounded-xl p-4 border border-white/10 animate-pulse"
              >
                <div className="h-4 bg-white/10 rounded w-3/4" />
              </div>
            ))}
          </div>
        ) : entries.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center h-48"
            data-ocid="leaderboard.empty_state"
          >
            <Trophy size={48} className="text-white/20 mb-4" />
            <p className="font-display font-bold text-white/40 text-lg">
              No scores yet
            </p>
            <p className="text-white/30 font-body text-sm mt-1">
              Play a match to appear here!
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {entries.slice(0, 20).map((entry, index) => (
              <motion.div
                key={`${entry.username}-${index}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                data-ocid={`leaderboard.item.${index + 1}`}
                className={`glass-panel rounded-xl p-4 border flex items-center gap-3 transition-all
                  ${
                    index === 0
                      ? "border-yellow-400/30 bg-yellow-400/5"
                      : index === 1
                        ? "border-slate-300/20"
                        : index === 2
                          ? "border-amber-600/20"
                          : "border-white/10"
                  }`}
              >
                <div className="w-8 flex items-center justify-center">
                  {getRankIcon(index + 1)}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="font-display font-bold text-white truncate">
                    {entry.username}
                  </div>
                  <div className="text-white/40 text-xs font-body">
                    {MATCH_TYPE_LABELS[entry.matchType] || entry.matchType}
                  </div>
                </div>

                <div className="text-right">
                  <div className="font-display font-black text-lg score-display">
                    {Number(entry.score).toLocaleString()}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

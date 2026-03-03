import { motion } from "motion/react";
import { useGameStore } from "../store/gameStore";

export default function InningsBreakScreen() {
  const {
    playerScore,
    opponentScore,
    isPlayerBatting,
    playerTeam,
    opponentTeam,
    target,
    setPhase,
  } = useGameStore();

  const firstInningsTeam = isPlayerBatting ? opponentTeam : playerTeam;
  const firstInningsScore = isPlayerBatting ? opponentScore : playerScore;
  const secondInningsTeam = isPlayerBatting ? playerTeam : opponentTeam;

  const handleContinue = () => {
    const phase = isPlayerBatting ? "batting" : "bowling";
    setPhase(phase);
  };

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden stadium-gradient">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="glass-panel rounded-2xl p-8 max-w-md w-full mx-4 border border-white/20"
      >
        <div className="text-center mb-6">
          <div className="font-display font-black text-3xl text-white mb-1">
            INNINGS BREAK
          </div>
          <div className="text-white/50 font-body text-sm">
            Half time analysis
          </div>
        </div>

        {/* First innings score */}
        <div className="glass-panel rounded-xl p-4 mb-4 border border-white/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-2xl">{firstInningsTeam?.flag}</span>
              <span className="font-display font-bold text-white">
                {firstInningsTeam?.name}
              </span>
            </div>
            <div className="text-right">
              <div className="font-display font-black text-3xl score-display">
                {firstInningsScore.runs}/{firstInningsScore.wickets}
              </div>
              <div className="text-white/50 text-xs">
                {Math.floor(firstInningsScore.balls / 6)}.
                {firstInningsScore.balls % 6} overs
              </div>
            </div>
          </div>
        </div>

        {/* Target */}
        <div className="text-center py-4">
          <div className="font-body text-white/60 text-sm mb-1">Target for</div>
          <div className="flex items-center justify-center gap-2 mb-1">
            <span className="text-2xl">{secondInningsTeam?.flag}</span>
            <span className="font-display font-bold text-white text-lg">
              {secondInningsTeam?.name}
            </span>
          </div>
          <div className="font-display font-black text-5xl gold-text">
            {target}
          </div>
          <div className="text-white/50 font-body text-sm mt-1">
            runs to win
          </div>
        </div>

        {/* Required run rate */}
        <div className="glass-panel rounded-xl p-3 mb-6 border border-white/10 text-center">
          <div className="text-white/50 font-body text-xs">
            Required Run Rate
          </div>
          <div className="font-display font-black text-2xl text-white">
            {(target / 20).toFixed(2)}
          </div>
          <div className="text-white/40 font-body text-xs">
            per over for 20 overs
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleContinue}
          className="w-full btn-primary-game rounded-xl py-4 font-display font-black text-xl text-white"
        >
          {isPlayerBatting ? "🏏 START BATTING" : "🎳 START BOWLING"} →
        </motion.button>
      </motion.div>
    </div>
  );
}

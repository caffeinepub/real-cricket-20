import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { MatchType } from "../backend.d";
import { useActor } from "../hooks/useActor";
import { useGameStore } from "../store/gameStore";

export default function GameOverScreen() {
  const {
    playerScore,
    opponentScore,
    isPlayerBatting,
    playerTeam,
    opponentTeam,
    target,
    currentInnings,
    finalScore,
    matchType,
    goToMainMenu,
    resetMatch,
    setPhase,
  } = useGameStore();

  const { actor } = useActor();
  const [username, setUsername] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Determine winner
  let playerWon = false;
  let resultText = "";
  let resultSubtext = "";

  if (currentInnings === 2) {
    if (isPlayerBatting) {
      // Player was chasing in innings 2
      playerWon = playerScore.runs >= target;
      if (playerWon) {
        const wicketsLeft = 10 - playerScore.wickets;
        resultText = "YOU WIN! 🏆";
        resultSubtext = `Won by ${wicketsLeft} wicket${wicketsLeft !== 1 ? "s" : ""}`;
      } else if (
        playerScore.wickets >= 10 ||
        Math.floor(playerScore.balls / 6) >= 20
      ) {
        const margin = target - 1 - playerScore.runs;
        resultText = "MATCH LOST 😔";
        resultSubtext = `Lost by ${margin} run${margin !== 1 ? "s" : ""}`;
      }
    } else {
      // AI was chasing in innings 2
      playerWon = opponentScore.runs < target;
      if (opponentScore.runs >= target) {
        const wicketsLeft = 10 - opponentScore.wickets;
        resultText = "MATCH LOST 😔";
        resultSubtext = `${opponentTeam?.name} won by ${wicketsLeft} wicket${wicketsLeft !== 1 ? "s" : ""}`;
      } else {
        const margin = target - 1 - opponentScore.runs;
        resultText = "YOU WIN! 🏆";
        resultSubtext = `Won by ${margin} run${margin !== 1 ? "s" : ""}`;
      }
    }
  }

  const backendMatchType =
    matchType === "quickMatch"
      ? MatchType.quickMatch
      : matchType === "challenge"
        ? MatchType.challenge
        : MatchType.tournament;

  const handleSubmitScore = async () => {
    if (!username.trim() || !actor) return;
    setSubmitting(true);
    try {
      await actor.submitScore(
        username.trim(),
        BigInt(finalScore),
        backendMatchType,
      );
      setSubmitted(true);
      toast.success("Score submitted to leaderboard!");
    } catch {
      toast.error("Failed to submit score. Try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handlePlayAgain = () => {
    resetMatch();
    setPhase("toss");
  };

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden stadium-gradient">
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="glass-panel rounded-2xl p-6 max-w-sm w-full mx-4 border border-white/20"
      >
        {/* Result */}
        <div className="text-center mb-6">
          <motion.div
            initial={{ scale: 0.5 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 300, delay: 0.2 }}
            className={`font-display font-black text-4xl mb-1 pitch-glow
              ${playerWon ? "text-green-400" : "text-red-400"}`}
          >
            {resultText}
          </motion.div>
          <div className="text-white/70 font-body text-sm">{resultSubtext}</div>
        </div>

        {/* Scorecard */}
        <div className="space-y-2 mb-5">
          {/* Player innings */}
          <div className="glass-panel rounded-xl p-3 border border-white/10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-lg">{playerTeam?.flag}</span>
                <span className="font-display font-bold text-white text-sm">
                  {playerTeam?.name}
                </span>
              </div>
              <div className="font-display font-black text-xl score-display">
                {playerScore.runs}/{playerScore.wickets}
              </div>
            </div>
            <div className="text-white/40 text-xs text-right">
              ({Math.floor(playerScore.balls / 6)}.{playerScore.balls % 6} ov)
            </div>
          </div>

          {/* Opponent innings */}
          <div className="glass-panel rounded-xl p-3 border border-white/10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-lg">{opponentTeam?.flag}</span>
                <span className="font-display font-bold text-white text-sm">
                  {opponentTeam?.name}
                </span>
              </div>
              <div className="font-display font-black text-xl text-white/80">
                {opponentScore.runs}/{opponentScore.wickets}
              </div>
            </div>
            <div className="text-white/40 text-xs text-right">
              ({Math.floor(opponentScore.balls / 6)}.{opponentScore.balls % 6}{" "}
              ov)
            </div>
          </div>
        </div>

        {/* Score display */}
        <div className="text-center mb-5">
          <div className="text-white/50 font-body text-xs mb-1">Your Score</div>
          <div className="font-display font-black text-3xl gold-text">
            {finalScore.toLocaleString()}
          </div>
        </div>

        {/* Submit to leaderboard */}
        {!submitted ? (
          <div className="mb-4 space-y-2">
            <div className="font-display font-bold text-white text-sm">
              Submit to Leaderboard
            </div>
            <input
              data-ocid="leaderboard.username_input"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your name..."
              className="w-full glass-panel rounded-lg px-3 py-2.5 text-white font-body text-sm border border-white/20 bg-transparent placeholder:text-white/30 focus:outline-none focus:border-primary"
              maxLength={20}
            />
            <button
              type="button"
              data-ocid="leaderboard.submit_button"
              onClick={handleSubmitScore}
              disabled={!username.trim() || submitting || !actor}
              className="w-full btn-gold-game rounded-lg py-2.5 font-display font-bold text-foreground text-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? "Submitting..." : "SUBMIT SCORE"}
            </button>
          </div>
        ) : (
          <div className="mb-4 text-center py-2 glass-panel rounded-lg border border-primary/50">
            <div className="text-primary font-display font-bold">
              ✓ Score Submitted!
            </div>
          </div>
        )}

        {/* Action buttons */}
        <div className="flex gap-2">
          <motion.button
            data-ocid="game_over.play_again_button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handlePlayAgain}
            className="flex-1 btn-primary-game rounded-xl py-3 font-display font-bold text-white text-sm"
          >
            🔄 Play Again
          </motion.button>
          <motion.button
            data-ocid="game_over.main_menu_button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={goToMainMenu}
            className="flex-1 glass-panel rounded-xl py-3 font-display font-bold text-white text-sm border border-white/20 hover:border-white/40 transition-colors"
          >
            🏠 Menu
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}

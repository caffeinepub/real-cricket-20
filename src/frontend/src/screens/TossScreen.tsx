import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useGameStore } from "../store/gameStore";

export default function TossScreen() {
  const {
    playerTeam,
    opponentTeam,
    startToss,
    setPhase,
    isPlayerBatting,
    tossWinner,
  } = useGameStore();
  const [flipping, setFlipping] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const [coinFace, setCoinFace] = useState<"heads" | "tails">("heads");
  const [playerChoice, setPlayerChoice] = useState<"heads" | "tails" | null>(
    null,
  );

  const handleCoinFlip = (choice: "heads" | "tails") => {
    if (flipping || flipped) return;
    setPlayerChoice(choice);
    setFlipping(true);

    // Do the toss
    startToss();

    setTimeout(() => {
      const result = Math.random() > 0.5 ? "heads" : "tails";
      setCoinFace(result);
      setFlipped(true);
      setFlipping(false);
    }, 1500);
  };

  const handleStartMatch = () => {
    const phase = isPlayerBatting ? "batting" : "bowling";
    setPhase(phase);
  };

  void (flipped && playerChoice !== null); // toss result computed

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden stadium-gradient">
      {/* Header */}
      <div className="absolute top-4 left-4 right-4 text-center">
        <h1 className="font-display font-black text-3xl text-white">
          The Toss
        </h1>
        <p className="text-white/50 font-body text-sm mt-1">
          {playerTeam?.flag} {playerTeam?.name} vs {opponentTeam?.flag}{" "}
          {opponentTeam?.name}
        </p>
      </div>

      {/* Coin */}
      <div className="flex flex-col items-center gap-8">
        <motion.div
          animate={
            flipping
              ? {
                  rotateY: [0, 180, 360, 540, 720, 900, 1080],
                  rotateX: [0, 10, -10, 10, -10, 5, 0],
                }
              : {}
          }
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="relative"
        >
          <div
            className="w-32 h-32 rounded-full flex items-center justify-center text-5xl cursor-pointer"
            style={{
              background:
                "radial-gradient(circle at 35% 35%, oklch(0.9 0.16 85), oklch(0.65 0.14 85))",
              boxShadow:
                "0 8px 32px oklch(0.82 0.16 85 / 0.4), inset 0 2px 4px oklch(0.95 0.1 90 / 0.3)",
            }}
          >
            {flipped
              ? coinFace === "heads"
                ? "👑"
                : "🏏"
              : flipping
                ? "🌀"
                : "🪙"}
          </div>
        </motion.div>

        {!flipped ? (
          /* Pre-flip: choose heads or tails */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center gap-4"
          >
            <p className="text-white/70 font-display font-bold text-lg">
              Choose your call
            </p>
            <div className="flex gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleCoinFlip("heads")}
                className="btn-gold-game rounded-xl px-8 py-4 font-display font-black text-xl text-foreground"
              >
                👑 HEADS
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleCoinFlip("tails")}
                className="btn-primary-game rounded-xl px-8 py-4 font-display font-black text-xl text-white"
              >
                🏏 TAILS
              </motion.button>
            </div>
          </motion.div>
        ) : (
          /* Post-flip: show result */
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center gap-4 text-center"
            >
              <div className="font-display font-black text-2xl text-white">
                {coinFace === "heads" ? "👑 HEADS!" : "🏏 TAILS!"}
              </div>

              {tossWinner === "player" ? (
                <div className="glass-panel rounded-xl px-6 py-4 border border-primary/50">
                  <p className="font-display font-bold text-primary text-xl mb-1">
                    You Won the Toss! 🎉
                  </p>
                  <p className="text-white/70 font-body text-sm">
                    You chose to {isPlayerBatting ? "BAT" : "BOWL"} first
                  </p>
                </div>
              ) : (
                <div className="glass-panel rounded-xl px-6 py-4 border border-white/20">
                  <p className="font-display font-bold text-white/80 text-xl mb-1">
                    {opponentTeam?.name} Won the Toss
                  </p>
                  <p className="text-white/70 font-body text-sm">
                    They chose to {isPlayerBatting ? "FIELD" : "BAT"} first
                  </p>
                  <p className="text-white/50 font-body text-sm mt-1">
                    You will {isPlayerBatting ? "BAT" : "BOWL"} first
                  </p>
                </div>
              )}

              <div className="glass-panel rounded-xl px-6 py-3 border border-white/20">
                <p className="text-white/60 font-body text-sm">
                  {isPlayerBatting ? (
                    <>
                      🏏 You are{" "}
                      <span className="text-primary font-bold">BATTING</span>{" "}
                      first
                    </>
                  ) : (
                    <>
                      🎳 You are{" "}
                      <span className="text-yellow-400 font-bold">BOWLING</span>{" "}
                      first
                    </>
                  )}
                </p>
              </div>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleStartMatch}
                className="btn-primary-game rounded-xl px-10 py-4 font-display font-black text-xl text-white mt-2"
              >
                START MATCH →
              </motion.button>
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}

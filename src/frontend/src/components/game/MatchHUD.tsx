import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import {
  type CameraMode,
  type DeliveryType,
  type ShotType,
  useGameStore,
} from "../../store/gameStore";
import TimingBar from "./TimingBar";

export default function MatchHUD() {
  const {
    playerScore,
    opponentScore,
    isPlayerBatting,
    currentInnings,
    target,
    totalOvers,
    playerTeam,
    opponentTeam,
    selectedShot,
    selectedDelivery,
    setSelectedShot,
    setSelectedDelivery,
    triggerTiming,
    timingActive,
    ballAnimating,
    lastBallEvent,
    showResult,
    setShowResult,
    cameraMode,
    setCameraMode,
    phase,
    processAIBat,
  } = useGameStore();

  const [commentary, setCommentary] = useState("");
  const [showComm, setShowComm] = useState(false);

  useEffect(() => {
    if (lastBallEvent?.commentary) {
      setCommentary(lastBallEvent.commentary);
      setShowComm(true);
      const t = setTimeout(() => setShowComm(false), 3000);
      return () => clearTimeout(t);
    }
  }, [lastBallEvent]);

  useEffect(() => {
    if (showResult) {
      const t = setTimeout(() => setShowResult(""), 1800);
      return () => clearTimeout(t);
    }
  }, [showResult, setShowResult]);

  // Auto-process AI batting
  useEffect(() => {
    if (
      !isPlayerBatting &&
      phase === "bowling" &&
      !ballAnimating &&
      !timingActive
    ) {
      const delay = setTimeout(() => {
        processAIBat();
      }, 1200);
      return () => clearTimeout(delay);
    }
  }, [isPlayerBatting, phase, ballAnimating, timingActive, processAIBat]);

  const battingScore = isPlayerBatting ? playerScore : opponentScore;
  const fieldingTeam = isPlayerBatting ? opponentTeam : playerTeam;
  const battingTeam = isPlayerBatting ? playerTeam : opponentTeam;

  const overs = Math.floor(battingScore.balls / 6);
  const balls = battingScore.balls % 6;
  const oversStr = `${overs}.${balls}`;

  // Required run rate (used for display only)
  const _rrr =
    currentInnings === 2 && target > 0 && overs < totalOvers
      ? (target - battingScore.runs) /
        Math.max(0.1, totalOvers - overs + balls / 6)
      : 0;
  void _rrr;

  const currentRR =
    battingScore.balls > 0
      ? (battingScore.runs / (battingScore.balls / 6)).toFixed(1)
      : "0.0";

  const canAct = !timingActive && !ballAnimating;

  const shotButtons: {
    type: ShotType;
    label: string;
    icon: string;
    color: string;
  }[] = [
    {
      type: "defensive",
      label: "Defensive",
      icon: "🛡️",
      color: "border-blue-400/50 hover:bg-blue-500/20",
    },
    {
      type: "balanced",
      label: "Balanced",
      icon: "⚖️",
      color: "border-yellow-400/50 hover:bg-yellow-500/20",
    },
    {
      type: "aggressive",
      label: "Aggressive",
      icon: "⚡",
      color: "border-orange-400/50 hover:bg-orange-500/20",
    },
    {
      type: "brute",
      label: "Brute",
      icon: "💥",
      color: "border-red-400/50 hover:bg-red-500/20",
    },
  ];

  const deliveryButtons: { type: DeliveryType; label: string; icon: string }[] =
    [
      { type: "fast", label: "Fast", icon: "🔥" },
      { type: "swing", label: "Swing", icon: "🌀" },
      { type: "spin", label: "Spin", icon: "⭕" },
    ];

  const cameraModes: { mode: CameraMode; label: string }[] = [
    { mode: "broadcast", label: "TV" },
    { mode: "side-on", label: "Side" },
    { mode: "procam", label: "Pro" },
  ];

  return (
    <div className="absolute inset-0 pointer-events-none select-none">
      {/* Top HUD - Score Bar */}
      <div className="absolute top-0 left-0 right-0 pointer-events-none">
        <div className="flex items-stretch gap-0 mx-2 mt-2">
          {/* Team 1 Score */}
          <div className="flex-1 glass-panel rounded-l-xl px-3 py-2">
            <div className="flex items-center gap-2">
              <span className="text-lg">{battingTeam?.flag}</span>
              <div>
                <div className="font-display font-black text-xl score-display leading-none">
                  {battingScore.runs}/{battingScore.wickets}
                </div>
                <div className="text-xs text-white/60 font-body">
                  {battingTeam?.name}
                </div>
              </div>
            </div>
          </div>

          {/* Center - Overs & Match Info */}
          <div className="glass-panel px-4 py-2 text-center min-w-[140px]">
            <div className="font-display font-bold text-base text-white leading-none">
              {oversStr}{" "}
              <span className="text-white/50 text-xs">/ {totalOvers}</span>
            </div>
            <div className="text-xs text-white/50 font-body mt-0.5">
              {currentInnings === 2
                ? `T: ${target} | Need ${Math.max(0, target - battingScore.runs)}`
                : `CRR: ${currentRR}`}
            </div>
          </div>

          {/* Team 2 (fielding) info */}
          <div className="flex-1 glass-panel rounded-r-xl px-3 py-2">
            <div className="flex items-center gap-2 justify-end">
              <div className="text-right">
                <div className="font-display font-black text-xl text-white/80 leading-none">
                  {isPlayerBatting
                    ? currentInnings === 2
                      ? `${opponentScore.runs}/${opponentScore.wickets}`
                      : "-"
                    : `${playerScore.runs}/${playerScore.wickets}`}
                </div>
                <div className="text-xs text-white/60 font-body">
                  {fieldingTeam?.name}
                </div>
              </div>
              <span className="text-lg">{fieldingTeam?.flag}</span>
            </div>
          </div>
        </div>

        {/* Ball events row */}
        <div className="flex justify-center mt-1 gap-1 px-2">
          {battingScore.ballEvents.slice(-6).map((ev, i) => (
            <div
              key={`ball-${battingScore.balls - 5 + i}`}
              className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold font-display border
                ${
                  ev.isWicket
                    ? "bg-red-600/80 border-red-400 text-white"
                    : ev.isSix
                      ? "bg-purple-600/80 border-purple-400 text-white"
                      : ev.isBoundary
                        ? "bg-green-600/80 border-green-400 text-white"
                        : ev.runs === 0
                          ? "bg-white/10 border-white/20 text-white/50"
                          : "bg-yellow-600/60 border-yellow-400/50 text-white"
                }`}
            >
              {ev.isWicket ? "W" : ev.runs}
            </div>
          ))}
        </div>
      </div>

      {/* Big result overlay */}
      <AnimatePresence>
        {showResult && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: -30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.5, y: -50 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
          >
            <div
              className={`font-display font-black text-6xl md:text-8xl pitch-glow
              ${
                showResult === "SIX!"
                  ? "text-purple-400"
                  : showResult === "FOUR!"
                    ? "text-green-400"
                    : showResult === "OUT!"
                      ? "text-red-400"
                      : "text-yellow-400"
              }`}
              style={{
                textShadow: "0 0 40px currentColor, 0 0 80px currentColor",
              }}
            >
              {showResult}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Commentary */}
      <AnimatePresence>
        {showComm && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-24 left-1/2 -translate-x-1/2 pointer-events-none"
          >
            <div className="glass-panel rounded-lg px-4 py-2 text-center max-w-xs">
              <p className="text-white/90 text-sm font-body italic">
                "{commentary}"
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Camera toggle */}
      <div className="absolute top-20 right-2 pointer-events-auto">
        <div className="glass-panel rounded-lg p-1 flex flex-col gap-1">
          {cameraModes.map(({ mode, label }) => (
            <button
              type="button"
              key={mode}
              data-ocid="match.camera_toggle_button"
              onClick={() => setCameraMode(mode)}
              className={`px-2 py-1 rounded text-xs font-display font-bold transition-all
                ${cameraMode === mode ? "bg-primary text-primary-foreground" : "text-white/60 hover:text-white"}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Bottom controls */}
      <div className="absolute bottom-0 left-0 right-0 pb-4 px-2 pointer-events-auto">
        {isPlayerBatting ? (
          /* Batting controls */
          <div className="flex flex-col gap-2">
            {/* Shot type selector */}
            <div className="flex gap-2 justify-center">
              {shotButtons.map(({ type, label, icon, color }) => (
                <button
                  type="button"
                  key={type}
                  data-ocid={`match.shot_${type}_button`}
                  onClick={() => setSelectedShot(type)}
                  disabled={!canAct}
                  className={`glass-panel rounded-lg px-3 py-2 text-center border transition-all text-white
                    ${selectedShot === type ? "border-primary bg-primary/20" : `border-white/20 ${color}`}
                    disabled:opacity-50 disabled:cursor-not-allowed min-w-[70px]`}
                >
                  <div className="text-lg">{icon}</div>
                  <div className="font-display font-bold text-xs leading-none mt-1">
                    {label}
                  </div>
                </button>
              ))}
            </div>

            {/* Play shot button */}
            <div className="flex justify-center">
              <button
                type="button"
                onClick={triggerTiming}
                disabled={!canAct}
                className="btn-primary-game rounded-xl px-8 py-3 font-display font-black text-white text-lg uppercase tracking-wider disabled:opacity-50 disabled:cursor-not-allowed pointer-events-auto"
              >
                {ballAnimating ? "⚡ Playing..." : "🏏 PLAY SHOT"}
              </button>
            </div>
          </div>
        ) : (
          /* Bowling controls */
          <div className="flex flex-col gap-2 items-center">
            <div className="font-display text-sm font-bold text-white/60 uppercase tracking-widest">
              AI is batting — watching...
            </div>
            <div className="flex gap-2 justify-center">
              {deliveryButtons.map(({ type, label, icon }) => (
                <button
                  type="button"
                  key={type}
                  data-ocid={`match.delivery_${type}_button`}
                  onClick={() => setSelectedDelivery(type)}
                  disabled={!canAct}
                  className={`glass-panel rounded-lg px-4 py-2 text-center border transition-all text-white
                    ${selectedDelivery === type ? "border-primary bg-primary/20" : "border-white/20 hover:bg-white/10"}
                    disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  <div className="text-lg">{icon}</div>
                  <div className="font-display font-bold text-xs">{label}</div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Timing bar overlay */}
      <TimingBar />
    </div>
  );
}

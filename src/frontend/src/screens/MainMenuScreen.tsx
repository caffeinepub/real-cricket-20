import {
  Cloud,
  List,
  Moon,
  Settings,
  Sun,
  Sunset,
  Sword,
  Trophy,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { type TimeOfDay, useGameStore } from "../store/gameStore";

export default function MainMenuScreen() {
  const { setPhase, timeOfDay, setTimeOfDay } = useGameStore();
  const [showSettings, setShowSettings] = useState(false);

  const handleQuickMatch = () => {
    useGameStore.getState().setMatchType("quickMatch");
    setPhase("team-select");
  };

  const handleTournament = () => {
    useGameStore.getState().setMatchType("tournament");
    setPhase("team-select");
  };

  const handleChallenge = () => {
    useGameStore.getState().setMatchType("challenge");
    setPhase("challenge");
  };

  const handleLeaderboard = () => {
    setPhase("leaderboard");
  };

  const timeOptions: {
    value: TimeOfDay;
    label: string;
    icon: React.ReactNode;
  }[] = [
    { value: "morning", label: "Morning", icon: <Sun size={16} /> },
    { value: "afternoon", label: "Afternoon", icon: <Cloud size={16} /> },
    { value: "dusk", label: "Dusk", icon: <Sunset size={16} /> },
    { value: "night", label: "Night", icon: <Moon size={16} /> },
  ];

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden">
      {/* Background stadium photo */}
      <div className="absolute inset-0">
        <img
          src="/assets/generated/cricket-stadium-night.dim_1200x600.jpg"
          alt=""
          className="w-full h-full object-cover"
        />
        {/* Dark overlay for readability */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, oklch(0.08 0.015 240 / 0.7) 0%, oklch(0.06 0.01 240 / 0.9) 60%, oklch(0.06 0.01 240) 100%)",
          }}
        />
      </div>

      {/* Atmospheric elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Pitch overlay effect */}
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-40 h-[60%] opacity-10"
          style={{
            background:
              "linear-gradient(to top, oklch(0.72 0.2 145), transparent)",
            transform: "translateX(-50%) perspective(200px) rotateX(40deg)",
          }}
        />
        {/* Floodlight beams */}
        {[15, 35, 65, 85].map((x) => (
          <div
            key={x}
            className="absolute top-0 h-full opacity-[0.04]"
            style={{
              left: `${x}%`,
              width: "2px",
              background:
                "linear-gradient(to bottom, oklch(0.95 0.02 90), transparent)",
            }}
          />
        ))}
        {/* Crowd noise dots */}
        {Array.from({ length: 60 }, (_, i) => i).map((i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 40}%`,
              background: `oklch(${0.5 + Math.random() * 0.4} 0.1 ${Math.random() * 360})`,
            }}
            animate={{ opacity: [0.3, 0.8, 0.3] }}
            transition={{
              duration: 1.5 + Math.random() * 2,
              repeat: Number.POSITIVE_INFINITY,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center gap-8 px-6 max-w-lg w-full">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, type: "spring" }}
          className="text-center"
        >
          <div className="font-display font-black text-5xl md:text-7xl text-white leading-none tracking-tight">
            REAL
            <span
              className="block text-transparent bg-clip-text"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, oklch(0.82 0.16 85), oklch(0.72 0.2 145))",
              }}
            >
              CRICKET
            </span>
            <span className="text-white/70 text-2xl md:text-4xl font-bold">
              20
            </span>
          </div>
          <p className="text-white/50 text-sm font-body mt-2 tracking-widest uppercase">
            The Most Complete Cricket Experience
          </p>
        </motion.div>

        {/* Main menu buttons */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col gap-3 w-full"
        >
          <motion.button
            data-ocid="menu.quick_match_button"
            onClick={handleQuickMatch}
            whileHover={{ scale: 1.02, x: 4 }}
            whileTap={{ scale: 0.98 }}
            className="btn-primary-game rounded-xl px-6 py-4 flex items-center gap-4 text-white w-full"
          >
            <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
              <Zap size={22} />
            </div>
            <div className="text-left">
              <div className="font-display font-black text-xl">Quick Match</div>
              <div className="text-white/60 text-xs font-body">
                Fast T20 game — pick & play
              </div>
            </div>
            <span className="ml-auto text-white/40">→</span>
          </motion.button>

          <motion.button
            data-ocid="menu.tournament_button"
            onClick={handleTournament}
            whileHover={{ scale: 1.02, x: 4 }}
            whileTap={{ scale: 0.98 }}
            className="btn-gold-game rounded-xl px-6 py-4 flex items-center gap-4 text-foreground w-full"
          >
            <div className="w-10 h-10 rounded-lg bg-black/20 flex items-center justify-center">
              <Trophy size={22} />
            </div>
            <div className="text-left">
              <div className="font-display font-black text-xl text-foreground">
                Tournament
              </div>
              <div className="text-foreground/60 text-xs font-body">
                8 teams · Group + Knockouts
              </div>
            </div>
            <span className="ml-auto text-foreground/40">→</span>
          </motion.button>

          <motion.button
            data-ocid="menu.challenge_button"
            onClick={handleChallenge}
            whileHover={{ scale: 1.02, x: 4 }}
            whileTap={{ scale: 0.98 }}
            className="glass-panel rounded-xl px-6 py-4 flex items-center gap-4 text-white w-full border-border hover:border-primary/50 transition-colors"
          >
            <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-orange-400">
              <Sword size={22} />
            </div>
            <div className="text-left">
              <div className="font-display font-black text-xl">
                Challenge Mode
              </div>
              <div className="text-white/60 text-xs font-body">
                Epic historical chases
              </div>
            </div>
            <span className="ml-auto text-white/40">→</span>
          </motion.button>

          <motion.button
            data-ocid="menu.leaderboard_button"
            onClick={handleLeaderboard}
            whileHover={{ scale: 1.02, x: 4 }}
            whileTap={{ scale: 0.98 }}
            className="glass-panel rounded-xl px-6 py-4 flex items-center gap-4 text-white w-full border-border hover:border-yellow-400/50 transition-colors"
          >
            <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-yellow-400">
              <List size={22} />
            </div>
            <div className="text-left">
              <div className="font-display font-black text-xl">Leaderboard</div>
              <div className="text-white/60 text-xs font-body">
                Top players worldwide
              </div>
            </div>
            <span className="ml-auto text-white/40">→</span>
          </motion.button>
        </motion.div>

        {/* Settings */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          onClick={() => setShowSettings(!showSettings)}
          className="flex items-center gap-2 text-white/50 hover:text-white/80 transition-colors font-body text-sm"
        >
          <Settings size={16} />
          Settings
        </motion.button>

        {showSettings && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="w-full glass-panel rounded-xl p-4"
          >
            <div className="font-display font-bold text-white text-sm mb-3 uppercase tracking-wider">
              Time of Day
            </div>
            <div className="flex gap-2 flex-wrap">
              {timeOptions.map(({ value, label, icon }) => (
                <button
                  type="button"
                  key={value}
                  onClick={() => setTimeOfDay(value)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-display font-bold border transition-all
                    ${
                      timeOfDay === value
                        ? "border-primary bg-primary/20 text-white"
                        : "border-white/20 text-white/60 hover:text-white"
                    }`}
                >
                  {icon}
                  {label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {/* Footer */}
      <div className="absolute bottom-4 text-center text-white/30 text-xs font-body">
        © {new Date().getFullYear()}. Built with love using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-white/50 transition-colors"
        >
          caffeine.ai
        </a>
      </div>
    </div>
  );
}

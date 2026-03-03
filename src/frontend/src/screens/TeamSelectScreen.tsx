import { ArrowLeft, Star } from "lucide-react";
import { motion } from "motion/react";
import { TEAMS, useGameStore } from "../store/gameStore";

function RatingStars({ rating }: { rating: number }) {
  const stars = Math.round(rating / 20);
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }, (_, i) => i).map((i) => (
        <Star
          key={i}
          size={10}
          className={
            i < stars ? "text-yellow-400 fill-yellow-400" : "text-white/20"
          }
        />
      ))}
    </div>
  );
}

export default function TeamSelectScreen() {
  const { selectPlayerTeam, setPhase, playerTeam } = useGameStore();

  const handleSelectTeam = (team: (typeof TEAMS)[0]) => {
    selectPlayerTeam(team);
    setPhase("stadium-select");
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
            Choose Your Team
          </h1>
          <p className="text-white/50 text-sm font-body">
            Select the nation you'll represent
          </p>
        </div>
      </div>

      {/* Teams grid */}
      <div className="flex-1 overflow-y-auto p-4 no-scrollbar">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {TEAMS.map((team, index) => (
            <motion.button
              key={team.name}
              data-ocid={`team_select.item.${index + 1}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.07 }}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleSelectTeam(team)}
              className={`glass-panel rounded-xl p-4 text-left border transition-all
                ${
                  playerTeam?.name === team.name
                    ? "border-primary bg-primary/20"
                    : "border-white/10 hover:border-white/30"
                }`}
            >
              {/* Flag */}
              <div className="text-4xl mb-3 leading-none">{team.flag}</div>

              {/* Team name */}
              <div className="font-display font-black text-white text-base leading-tight mb-2">
                {team.name}
              </div>

              {/* Ratings */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-white/50 text-xs font-body">BAT</span>
                  <RatingStars rating={Number(team.battingRating)} />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/50 text-xs font-body">BWL</span>
                  <RatingStars rating={Number(team.bowlingRating)} />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/50 text-xs font-body">FLD</span>
                  <RatingStars rating={Number(team.fieldingRating)} />
                </div>
              </div>

              {/* Overall rating */}
              <div className="mt-3 flex items-center justify-between">
                <span className="text-white/40 text-xs font-body">OVR</span>
                <span className="font-display font-bold text-sm gold-text">
                  {Math.round(
                    (Number(team.battingRating) +
                      Number(team.bowlingRating) +
                      Number(team.fieldingRating)) /
                      3,
                  )}
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Note about opponent */}
      <div className="p-4 text-center text-white/40 text-xs font-body">
        Your opponent will be randomly selected after you choose
      </div>
    </div>
  );
}

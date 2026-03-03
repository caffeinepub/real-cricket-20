import { ArrowLeft, MapPin } from "lucide-react";
import { motion } from "motion/react";
import { STADIUMS, useGameStore } from "../store/gameStore";

export default function StadiumSelectScreen() {
  const { setStadium, setPhase, selectedStadium } = useGameStore();

  const handleSelectStadium = (stadium: (typeof STADIUMS)[0]) => {
    setStadium(stadium);
    setPhase("toss");
  };

  return (
    <div className="relative w-full h-full flex flex-col overflow-hidden stadium-gradient">
      {/* Header */}
      <div className="flex items-center gap-4 p-4 pt-6">
        <motion.button
          onClick={() => setPhase("team-select")}
          whileTap={{ scale: 0.95 }}
          className="glass-panel rounded-lg p-2 text-white/70 hover:text-white transition-colors"
        >
          <ArrowLeft size={20} />
        </motion.button>
        <div>
          <h1 className="font-display font-black text-2xl text-white">
            Select Stadium
          </h1>
          <p className="text-white/50 text-sm font-body">
            Choose your battleground
          </p>
        </div>
      </div>

      {/* Stadiums grid */}
      <div className="flex-1 overflow-y-auto p-4 no-scrollbar">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {STADIUMS.map((stadium, index) => (
            <motion.button
              key={stadium.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleSelectStadium(stadium)}
              className={`glass-panel rounded-xl p-5 text-left border transition-all relative overflow-hidden
                ${
                  selectedStadium.id === stadium.id
                    ? "border-primary bg-primary/20"
                    : "border-white/10 hover:border-white/30"
                }`}
            >
              {/* Background color accent */}
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  background: `radial-gradient(circle at 80% 50%, ${stadium.primaryColor}, transparent 70%)`,
                }}
              />

              <div className="relative z-10">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="font-display font-black text-white text-xl leading-tight">
                      {stadium.name}
                    </div>
                    <div className="flex items-center gap-1 text-white/50 text-sm font-body mt-1">
                      <MapPin size={12} />
                      {stadium.city}
                    </div>
                  </div>
                  {selectedStadium.id === stadium.id && (
                    <div className="bg-primary text-primary-foreground text-xs font-display font-bold px-2 py-1 rounded-md">
                      Selected
                    </div>
                  )}
                </div>
                <p className="text-white/60 text-sm font-body italic">
                  "{stadium.description}"
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}

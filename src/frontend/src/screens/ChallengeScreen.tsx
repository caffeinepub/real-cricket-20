import { ArrowLeft, Star } from "lucide-react";
import { motion } from "motion/react";
import { CHALLENGES, TEAMS, useGameStore } from "../store/gameStore";

export default function ChallengeScreen() {
  const { setPhase, setCurrentChallenge } = useGameStore();

  const handleSelectChallenge = (challenge: (typeof CHALLENGES)[0]) => {
    setCurrentChallenge(challenge);

    // Set up teams
    const playerTeamData =
      TEAMS.find((t) => t.name === challenge.playerTeam) || TEAMS[0];
    const opponentTeamData =
      TEAMS.find((t) => t.name === challenge.opponentTeam) || TEAMS[1];

    useGameStore.setState({
      playerTeam: playerTeamData,
      opponentTeam: opponentTeamData,
      totalOvers: challenge.overs,
      target: challenge.target,
      currentInnings: 2,
      isPlayerBatting: true,
      playerScore: {
        runs: challenge.startRuns ?? 0,
        wickets: challenge.startWickets ?? 0,
        balls: challenge.startBalls ?? 0,
        ballEvents: [],
      },
      opponentScore: {
        runs: challenge.target - 1,
        wickets: 5,
        balls: challenge.overs * 6,
        ballEvents: [],
      },
    });

    setPhase("batting");
  };

  const difficultyColor = (d: number) => {
    if (d <= 2) return "text-green-400";
    if (d <= 3) return "text-yellow-400";
    if (d <= 4) return "text-orange-400";
    return "text-red-400";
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
            Challenge Mode
          </h1>
          <p className="text-white/50 text-sm font-body">
            Epic historical cricket moments
          </p>
        </div>
        <div className="ml-auto">
          <span className="text-orange-400 text-2xl">⚡</span>
        </div>
      </div>

      {/* Challenges list */}
      <div className="flex-1 overflow-y-auto p-4 no-scrollbar">
        <div className="flex flex-col gap-3">
          {CHALLENGES.map((challenge, index) => (
            <motion.button
              key={challenge.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.01, x: 4 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => handleSelectChallenge(challenge)}
              className="glass-panel rounded-xl p-5 text-left border border-white/10 hover:border-white/30 transition-all"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-display font-black text-white text-base">
                      {challenge.title}
                    </span>
                  </div>
                  <p className="text-white/60 font-body text-sm mb-3">
                    {challenge.description}
                  </p>

                  <div className="flex items-center gap-4 flex-wrap">
                    {/* Target */}
                    <div className="glass-panel rounded-lg px-3 py-1.5 border border-white/10">
                      <div className="text-white/40 text-xs font-body">
                        Target
                      </div>
                      <div className="font-display font-black text-lg gold-text">
                        {challenge.target}
                      </div>
                    </div>

                    {/* Overs */}
                    <div className="glass-panel rounded-lg px-3 py-1.5 border border-white/10">
                      <div className="text-white/40 text-xs font-body">
                        Overs
                      </div>
                      <div className="font-display font-black text-lg text-white">
                        {challenge.overs}
                      </div>
                    </div>

                    {/* Teams */}
                    <div>
                      <div className="text-white/40 text-xs font-body mb-0.5">
                        Playing as
                      </div>
                      <div className="flex items-center gap-1">
                        <span>
                          {
                            TEAMS.find((t) => t.name === challenge.playerTeam)
                              ?.flag
                          }
                        </span>
                        <span className="font-display font-bold text-white text-sm">
                          {challenge.playerTeam}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Difficulty */}
                <div className="text-right flex-shrink-0">
                  <div className="text-white/40 text-xs font-body mb-1">
                    Difficulty
                  </div>
                  <div className="flex gap-0.5 justify-end">
                    {Array.from({ length: 5 }, (_, i) => i).map((i) => (
                      <Star
                        key={i}
                        size={14}
                        className={
                          i < challenge.difficulty
                            ? `fill-current ${difficultyColor(challenge.difficulty)}`
                            : "text-white/20"
                        }
                      />
                    ))}
                  </div>
                  <div
                    className={`font-display font-bold text-sm mt-1 ${difficultyColor(challenge.difficulty)}`}
                  >
                    {challenge.difficulty <= 2
                      ? "Easy"
                      : challenge.difficulty <= 3
                        ? "Medium"
                        : challenge.difficulty <= 4
                          ? "Hard"
                          : "Extreme"}
                  </div>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}

import { useEffect, useRef, useState } from "react";
import { useGameStore } from "../../store/gameStore";

export default function TimingBar() {
  const { timingActive, submitTiming } = useGameStore();
  const [cursorPos, setCursorPos] = useState(0);
  const animRef = useRef<number | null>(null);
  const posRef = useRef(0);
  const dirRef = useRef(1);
  const speedRef = useRef(1.5);

  useEffect(() => {
    if (!timingActive) {
      setCursorPos(0);
      posRef.current = 0;
      dirRef.current = 1;
      if (animRef.current) {
        cancelAnimationFrame(animRef.current);
        animRef.current = null;
      }
      return;
    }

    let lastTime = performance.now();

    const animate = (now: number) => {
      const delta = (now - lastTime) / 1000;
      lastTime = now;

      posRef.current += dirRef.current * speedRef.current * delta * 100;

      if (posRef.current >= 100) {
        posRef.current = 100;
        dirRef.current = -1;
        speedRef.current = Math.min(speedRef.current * 1.1, 3.5);
      } else if (posRef.current <= 0) {
        posRef.current = 0;
        dirRef.current = 1;
        speedRef.current = Math.min(speedRef.current * 1.1, 3.5);
      }

      setCursorPos(posRef.current);
      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);

    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [timingActive]);

  const handleClick = () => {
    if (!timingActive) return;
    if (animRef.current) {
      cancelAnimationFrame(animRef.current);
      animRef.current = null;
    }
    useGameStore.setState({ timingScore: posRef.current });
    submitTiming();
  };

  if (!timingActive) return null;

  const getZoneColor = (pos: number): string => {
    if (pos < 20 || pos > 80) return "text-red-400";
    if (pos < 35 || pos > 65) return "text-yellow-400";
    return "text-green-400";
  };

  const getTimingLabel = (pos: number): string => {
    if (pos < 20 || pos > 80) return "POOR";
    if (pos < 35 || pos > 65) return "GOOD";
    return "PERFECT!";
  };

  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: game interaction element
    <div
      className="fixed inset-0 flex items-end justify-center pb-32 pointer-events-none z-50"
      onClick={handleClick}
      data-ocid="match.timing_bar"
    >
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: game interaction element */}
      <div className="pointer-events-auto cursor-pointer" onClick={handleClick}>
        {/* Instruction */}
        <div className="text-center mb-3">
          <span className="font-display text-sm font-bold text-white/70 uppercase tracking-widest">
            TAP TO PLAY SHOT
          </span>
        </div>

        {/* Timing bar */}
        <div className="relative w-80 h-10 rounded-full overflow-hidden timing-bar-track shadow-lg border border-white/20">
          {/* Zone labels */}
          <div className="absolute inset-0 flex items-center justify-between px-4 pointer-events-none">
            <span className="text-xs font-bold text-red-800/80">MISS</span>
            <span className="text-xs font-bold text-yellow-700/80">GOOD</span>
            <span className="text-xs font-bold text-green-800/80">PERFECT</span>
            <span className="text-xs font-bold text-yellow-700/80">GOOD</span>
            <span className="text-xs font-bold text-red-800/80">MISS</span>
          </div>

          {/* Cursor */}
          <div
            className="absolute top-1 bottom-1 w-2 rounded-full bg-white shadow-[0_0_10px_4px_rgba(255,255,255,0.8)] transition-none"
            style={{ left: `calc(${cursorPos}% - 4px)` }}
          />
        </div>

        {/* Timing quality indicator */}
        <div className="text-center mt-2">
          <span
            className={`font-display text-lg font-black ${getZoneColor(cursorPos)} transition-colors`}
          >
            {getTimingLabel(cursorPos)}
          </span>
        </div>
      </div>
    </div>
  );
}

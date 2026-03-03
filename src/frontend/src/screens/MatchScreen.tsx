import { Suspense } from "react";
import CricketScene from "../components/game/CricketScene";
import MatchHUD from "../components/game/MatchHUD";

export default function MatchScreen() {
  return (
    <div className="relative w-full h-full">
      {/* 3D Scene */}
      <div className="absolute inset-0">
        <Suspense
          fallback={
            <div className="w-full h-full flex items-center justify-center stadium-gradient">
              <div className="font-display text-white text-2xl animate-pulse">
                Loading Stadium...
              </div>
            </div>
          }
        >
          <CricketScene />
        </Suspense>
      </div>

      {/* HUD overlay */}
      <div className="absolute inset-0 pointer-events-none">
        <MatchHUD />
      </div>
    </div>
  );
}

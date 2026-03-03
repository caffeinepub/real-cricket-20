import { OrbitControls, Plane, Sky, Stars, Text } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { type TimeOfDay, useGameStore } from "../../store/gameStore";

// Pitch component
function CricketPitch() {
  return (
    <group>
      {/* Main outfield - green oval */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
        <circleGeometry args={[55, 64]} />
        <meshLambertMaterial color="#2d6a2d" />
      </mesh>

      {/* Pitch - brown rectangle */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[3, 22]} />
        <meshLambertMaterial color="#c8a96e" />
      </mesh>

      {/* Pitch stripes */}
      {[-8, -4, 0, 4, 8].map((z) => (
        <mesh key={z} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.001, z]}>
          <planeGeometry args={[3, 0.05]} />
          <meshLambertMaterial color="#b8925e" />
        </mesh>
      ))}

      {/* Boundary rope */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 0]}>
        <ringGeometry args={[52, 52.5, 64]} />
        <meshLambertMaterial color="#ffffff" />
      </mesh>

      {/* Crease lines */}
      {/* Batting crease - player end */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.001, 8]}>
        <planeGeometry args={[4, 0.08]} />
        <meshLambertMaterial color="#ffffff" />
      </mesh>
      {/* Batting crease - bowler end */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.001, -8]}>
        <planeGeometry args={[4, 0.08]} />
        <meshLambertMaterial color="#ffffff" />
      </mesh>
      {/* Popping crease */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.001, 9]}>
        <planeGeometry args={[4, 0.05]} />
        <meshLambertMaterial color="#ffffff" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.001, -9]}>
        <planeGeometry args={[4, 0.05]} />
        <meshLambertMaterial color="#ffffff" />
      </mesh>

      {/* Ground plane (dark base) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]}>
        <planeGeometry args={[200, 200]} />
        <meshLambertMaterial color="#1a3a1a" />
      </mesh>
    </group>
  );
}

// Stumps at one end
function StumpSet({
  position,
  rotation = 0,
}: { position: [number, number, number]; rotation?: number }) {
  const stumpPositions = [-0.15, 0, 0.15];
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      {stumpPositions.map((x) => (
        <mesh key={x} position={[x, 0.35, 0]}>
          <cylinderGeometry args={[0.025, 0.025, 0.7, 8]} />
          <meshLambertMaterial color="#c8a96e" />
        </mesh>
      ))}
      {/* Bails */}
      <mesh position={[-0.075, 0.73, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.015, 0.015, 0.15, 6]} />
        <meshLambertMaterial color="#f5deb3" />
      </mesh>
      <mesh position={[0.075, 0.73, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.015, 0.015, 0.15, 6]} />
        <meshLambertMaterial color="#f5deb3" />
      </mesh>
    </group>
  );
}

// Flying stumps animation
function FlyingStumps({ position }: { position: [number, number, number] }) {
  const group = useRef<THREE.Group>(null);
  const time = useRef(0);

  useFrame((_, delta) => {
    time.current += delta;
    if (group.current) {
      group.current.children.forEach((child, i) => {
        const angle = (i - 1) * 0.8;
        child.position.x =
          Math.sin(time.current * 3 + angle) * time.current * 2;
        child.position.y =
          0.35 + time.current * 4 - time.current * time.current * 2;
        child.rotation.z = time.current * (i - 1) * 5;
      });
    }
  });

  return (
    <group ref={group} position={position}>
      {[-0.15, 0, 0.15].map((x) => (
        <mesh key={x} position={[x, 0.35, 0]}>
          <cylinderGeometry args={[0.025, 0.025, 0.7, 8]} />
          <meshLambertMaterial color="#c8a96e" />
        </mesh>
      ))}
    </group>
  );
}

// Simple humanoid player
function PlayerMesh({
  position,
  color,
  isWicketkeeper = false,
}: {
  position: [number, number, number];
  color: string;
  isWicketkeeper?: boolean;
}) {
  return (
    <group position={position}>
      {/* Body */}
      <mesh position={[0, 0.75, 0]}>
        <boxGeometry args={[0.35, 0.6, 0.2]} />
        <meshLambertMaterial color={color} />
      </mesh>
      {/* Head */}
      <mesh position={[0, 1.25, 0]}>
        <sphereGeometry args={[0.18, 12, 12]} />
        <meshLambertMaterial color="#f5d0a0" />
      </mesh>
      {/* Helmet */}
      <mesh position={[0, 1.35, 0]}>
        <sphereGeometry args={[0.2, 12, 8]} />
        <meshLambertMaterial color={color} />
      </mesh>
      {/* Left leg */}
      <mesh position={[-0.1, 0.25, 0]}>
        <boxGeometry args={[0.12, 0.5, 0.14]} />
        <meshLambertMaterial color="#ffffff" />
      </mesh>
      {/* Right leg */}
      <mesh position={[0.1, 0.25, 0]}>
        <boxGeometry args={[0.12, 0.5, 0.14]} />
        <meshLambertMaterial color="#ffffff" />
      </mesh>
      {/* Bat (batsman) */}
      {!isWicketkeeper && (
        <mesh position={[0.3, 0.6, 0.1]} rotation={[0, 0, -0.3]}>
          <boxGeometry args={[0.06, 0.7, 0.12]} />
          <meshLambertMaterial color="#8B4513" />
        </mesh>
      )}
      {/* Gloves (wicketkeeper) */}
      {isWicketkeeper && (
        <>
          <mesh position={[-0.25, 0.8, 0]}>
            <boxGeometry args={[0.12, 0.12, 0.08]} />
            <meshLambertMaterial color="#e8d5a3" />
          </mesh>
          <mesh position={[0.25, 0.8, 0]}>
            <boxGeometry args={[0.12, 0.12, 0.08]} />
            <meshLambertMaterial color="#e8d5a3" />
          </mesh>
        </>
      )}
    </group>
  );
}

// Cricket Ball with animation
function CricketBall({ onComplete }: { onComplete: () => void }) {
  const ballRef = useRef<THREE.Mesh>(null);
  const { lastBallEvent, ballAnimating, setBallAnimating, isPlayerBatting } =
    useGameStore();
  const progress = useRef(0);
  const startPos = useRef<THREE.Vector3>(new THREE.Vector3(0, 0.3, -5));
  const endPos = useRef<THREE.Vector3>(new THREE.Vector3(0, 0.1, 8));
  const maxHeight = useRef(3);

  useEffect(() => {
    if (ballAnimating && lastBallEvent) {
      progress.current = 0;
      const runs = lastBallEvent.runs;

      if (isPlayerBatting) {
        startPos.current.set(0, 0.3, -9);
        if (lastBallEvent.isSix) {
          const angle = (Math.random() - 0.5) * 1.2;
          endPos.current.set(Math.sin(angle) * 55, 0.1, -Math.cos(angle) * 55);
          maxHeight.current = 12;
        } else if (lastBallEvent.isBoundary) {
          const angle = (Math.random() - 0.5) * 1.0;
          endPos.current.set(Math.sin(angle) * 50, 0.1, -Math.cos(angle) * 50);
          maxHeight.current = 4;
        } else if (runs > 0) {
          const angle = (Math.random() - 0.5) * 0.8;
          const dist = 8 + runs * 4;
          endPos.current.set(Math.sin(angle) * dist, 0.1, -dist);
          maxHeight.current = 2 + runs * 0.3;
        } else {
          endPos.current.set(0, 0.1, 8);
          maxHeight.current = 1;
        }
      } else {
        startPos.current.set(0, 0.3, 9);
        endPos.current.set(0, 0.1, 0);
        maxHeight.current = 1;
      }
    }
  }, [ballAnimating, lastBallEvent, isPlayerBatting]);

  useFrame((_, delta) => {
    if (!ballAnimating || !ballRef.current) return;

    progress.current += delta * 1.8;

    if (progress.current >= 1) {
      progress.current = 1;
      setBallAnimating(false);
      onComplete();
    }

    const t = progress.current;
    const x = startPos.current.x + (endPos.current.x - startPos.current.x) * t;
    const z = startPos.current.z + (endPos.current.z - startPos.current.z) * t;
    const y =
      startPos.current.y +
      (endPos.current.y - startPos.current.y) * t +
      maxHeight.current * 4 * t * (1 - t);

    ballRef.current.position.set(x, y, z);
    ballRef.current.rotation.x += delta * 10;
    ballRef.current.rotation.z += delta * 8;
  });

  return (
    <mesh ref={ballRef} position={[0, 0.3, -9]}>
      <sphereGeometry args={[0.12, 16, 16]} />
      <meshLambertMaterial color="#cc2200" />
      {/* Seam */}
      <mesh>
        <torusGeometry args={[0.12, 0.012, 6, 24, Math.PI]} />
        <meshLambertMaterial color="#ffffff" />
      </mesh>
    </mesh>
  );
}

// Fielders positions
const FIELDER_POSITIONS: [number, number, number][] = [
  [15, 0, -20], // slip
  [-18, 0, -12], // gully
  [22, 0, -5], // point
  [20, 0, 15], // cover
  [5, 0, 30], // mid-off
  [-5, 0, 30], // mid-on
  [-22, 0, 10], // square leg
  [-18, 0, -25], // fine leg
  [10, 0, -38], // third man
];

// Stadium stands
function StadiumStands() {
  const standColors = ["#1a1a2e", "#16213e", "#0f3460", "#1a1a2e"];
  return (
    <group>
      {([0, 90, 180, 270] as const).map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        const x = Math.cos(rad) * 60;
        const z = Math.sin(rad) * 60;
        return (
          <group
            key={angle}
            position={[x, 0, z]}
            rotation={[0, -rad + Math.PI / 2, 0]}
          >
            {/* Stand base */}
            <mesh position={[0, 3, 0]}>
              <boxGeometry args={[35, 6, 8]} />
              <meshLambertMaterial
                color={standColors[i % standColors.length]}
              />
            </mesh>
            {/* Stand tier 2 */}
            <mesh position={[0, 7, -3]}>
              <boxGeometry args={[33, 4, 6]} />
              <meshLambertMaterial
                color={standColors[(i + 1) % standColors.length]}
              />
            </mesh>
            {/* Crowd dots */}
            {Array.from({ length: 20 }, (_, j) => j).map((j) => {
              const cx = -15 + j * 1.5;
              const cy = 3 + 0.5 * (j % 3);
              return (
                <mesh key={j} position={[cx, cy, 0.5]}>
                  <sphereGeometry args={[0.2, 6, 6]} />
                  <meshLambertMaterial
                    color={`hsl(${(j * 37 + angle) % 360}, 60%, 60%)`}
                  />
                </mesh>
              );
            })}
          </group>
        );
      })}
    </group>
  );
}

// Floodlights for night
function Floodlights() {
  const positions: [number, number, number][] = [
    [55, 0, 55],
    [-55, 0, 55],
    [55, 0, -55],
    [-55, 0, -55],
  ];
  return (
    <>
      {positions.map((pos) => (
        <group key={pos.join(",")} position={pos}>
          {/* Pole */}
          <mesh position={[0, 20, 0]}>
            <cylinderGeometry args={[0.3, 0.5, 40, 8]} />
            <meshLambertMaterial color="#888" />
          </mesh>
          {/* Light frame */}
          <mesh position={[0, 40.5, 0]}>
            <boxGeometry args={[6, 1, 4]} />
            <meshLambertMaterial color="#aaa" />
          </mesh>
          {/* Light points */}
          <pointLight
            position={[0, 42, 0]}
            intensity={120}
            distance={200}
            color="#fffaee"
            castShadow={false}
          />
          {/* Light glow */}
          <mesh position={[0, 42, 0]}>
            <sphereGeometry args={[0.8, 8, 8]} />
            <meshBasicMaterial color="#fffaee" />
          </mesh>
        </group>
      ))}
    </>
  );
}

// Scoreboard
function Scoreboard({
  playerRuns,
  playerWickets,
  playerBalls,
  totalOvers,
}: {
  playerRuns: number;
  playerWickets: number;
  playerBalls: number;
  totalOvers: number;
}) {
  const overs = Math.floor(playerBalls / 6);
  const balls = playerBalls % 6;
  return (
    <group position={[0, 8, 58]}>
      <mesh>
        <boxGeometry args={[14, 4, 0.3]} />
        <meshLambertMaterial color="#111" />
      </mesh>
      <Text
        position={[0, 0.5, 0.2]}
        fontSize={1.0}
        color="#ffd700"
        anchorX="center"
        anchorY="middle"
        font={undefined}
      >
        {`${playerRuns}/${playerWickets}`}
      </Text>
      <Text
        position={[0, -0.8, 0.2]}
        fontSize={0.55}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        font={undefined}
      >
        {`Overs: ${overs}.${balls} / ${totalOvers}`}
      </Text>
    </group>
  );
}

// Camera controller
function GameCamera({ cameraMode }: { cameraMode: string }) {
  const { camera } = useThree();

  useEffect(() => {
    if (cameraMode === "broadcast") {
      camera.position.set(0, 18, 38);
      camera.lookAt(0, 0, 0);
    } else if (cameraMode === "side-on") {
      camera.position.set(35, 8, 0);
      camera.lookAt(0, 0, 0);
    } else if (cameraMode === "procam") {
      camera.position.set(0, 1.5, 7);
      camera.lookAt(0, 1.5, -10);
    }
  }, [cameraMode, camera]);

  return null;
}

// Main scene
function CricketSceneInner() {
  const {
    timeOfDay,
    cameraMode,
    playerScore,
    isPlayerBatting,
    lastBallEvent,
    totalOvers,
    playerTeam,
    opponentTeam,
    processAIBat,
    phase,
  } = useGameStore();

  const [stumpsBroken, setStumpsBroken] = useState(false);

  useEffect(() => {
    if (lastBallEvent?.isWicket) {
      setStumpsBroken(true);
      const t = setTimeout(() => setStumpsBroken(false), 2000);
      return () => clearTimeout(t);
    }
  }, [lastBallEvent]);

  const handleBallComplete = () => {
    if (!isPlayerBatting && phase === "bowling") {
      setTimeout(() => {
        processAIBat();
      }, 600);
    }
  };

  const playerColor = playerTeam?.primaryColor || "#0033A0";
  const opponentColor = opponentTeam?.primaryColor || "#FFCD00";

  // Sky settings
  const skyProps = {
    morning: {
      sunPosition: [1, 0.3, 0] as [number, number, number],
      turbidity: 4,
      rayleigh: 1.5,
      mieCoefficient: 0.005,
      mieDirectionalG: 0.7,
    },
    afternoon: {
      sunPosition: [0, 1, 0] as [number, number, number],
      turbidity: 2,
      rayleigh: 0.5,
      mieCoefficient: 0.003,
      mieDirectionalG: 0.8,
    },
    dusk: {
      sunPosition: [-1, 0.1, 0] as [number, number, number],
      turbidity: 10,
      rayleigh: 4,
      mieCoefficient: 0.01,
      mieDirectionalG: 0.9,
    },
    night: {
      sunPosition: [0, -1, 0] as [number, number, number],
      turbidity: 0.1,
      rayleigh: 0.1,
      mieCoefficient: 0.001,
      mieDirectionalG: 0.5,
    },
  };

  const sky = skyProps[timeOfDay];

  return (
    <>
      <GameCamera cameraMode={cameraMode} />

      {/* Lighting */}
      <ambientLight
        intensity={
          timeOfDay === "night" ? 0.15 : timeOfDay === "dusk" ? 0.4 : 0.6
        }
        color={
          timeOfDay === "dusk"
            ? "#ff7700"
            : timeOfDay === "morning"
              ? "#ffe8aa"
              : "#ffffff"
        }
      />

      {timeOfDay !== "night" && (
        <directionalLight
          position={sky.sunPosition}
          intensity={timeOfDay === "afternoon" ? 2.5 : 1.8}
          color={
            timeOfDay === "dusk"
              ? "#ff8800"
              : timeOfDay === "morning"
                ? "#ffe090"
                : "#ffffff"
          }
          castShadow={false}
        />
      )}

      {/* Sky / Stars */}
      {timeOfDay !== "night" ? (
        <Sky {...sky} />
      ) : (
        <>
          <color attach="background" args={["#030310"]} />
          <Stars
            radius={100}
            depth={50}
            count={3000}
            factor={4}
            saturation={0}
            fade
          />
        </>
      )}

      {/* Floodlights for night */}
      {timeOfDay === "night" && <Floodlights />}

      {/* Cricket Field */}
      <CricketPitch />

      {/* Stumps */}
      {stumpsBroken && isPlayerBatting ? (
        <FlyingStumps position={[0, 0, 8]} />
      ) : (
        <StumpSet position={[0, 0, 8]} />
      )}
      {stumpsBroken && !isPlayerBatting ? (
        <FlyingStumps position={[0, 0, -8]} />
      ) : (
        <StumpSet position={[0, 0, -8]} rotation={Math.PI} />
      )}

      {/* Batsman */}
      <PlayerMesh
        position={[0.3, 0, 8]}
        color={isPlayerBatting ? playerColor : opponentColor}
      />

      {/* Bowler */}
      <PlayerMesh
        position={[0, 0, -13]}
        color={isPlayerBatting ? opponentColor : playerColor}
      />

      {/* Wicketkeeper */}
      <PlayerMesh
        position={[0, 0, 11]}
        color={isPlayerBatting ? opponentColor : playerColor}
        isWicketkeeper={true}
      />

      {/* Fielders */}
      {FIELDER_POSITIONS.map((pos) => (
        <PlayerMesh
          key={pos.join(",")}
          position={pos}
          color={isPlayerBatting ? opponentColor : playerColor}
        />
      ))}

      {/* Ball */}
      <CricketBall onComplete={handleBallComplete} />

      {/* Stadium */}
      <StadiumStands />

      {/* Scoreboard */}
      <Scoreboard
        playerRuns={playerScore.runs}
        playerWickets={playerScore.wickets}
        playerBalls={playerScore.balls}
        totalOvers={totalOvers}
      />

      {/* Fog for atmosphere */}
      <fog
        attach="fog"
        args={[timeOfDay === "night" ? "#030310" : "#b0d0e8", 60, 180]}
      />
    </>
  );
}

export default function CricketScene() {
  return (
    <Canvas
      shadows={false}
      camera={{ fov: 55, near: 0.1, far: 500, position: [0, 18, 38] }}
      style={{ width: "100%", height: "100%" }}
      gl={{ antialias: true, alpha: false }}
    >
      <CricketSceneInner />
    </Canvas>
  );
}

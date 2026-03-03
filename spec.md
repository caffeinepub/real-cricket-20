# Real Cricket 20 - 3D Browser Game

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- **3D Playable Cricket Game** built with React Three Fiber + Three.js
- **3D Cricket Stadium**: pitch, outfield, boundary rope, stands, floodlights
- **3D Player models**: batsman and bowler using simple 3D geometry/meshes
- **3D Ball physics**: realistic arc trajectory, bounce on pitch
- **Batting mechanics**: click/tap to time shot, choose shot direction (left, straight, right)
- **Shot types**: Defensive, Balanced, Aggressive, Brute -- each with different power and risk
- **Bowling mechanics**: choose delivery type (Fast, Swing, Spin), aim line
- **Power/timing bar**: visual indicator for shot timing
- **Camera modes**: side-on view, batsman POV (Pro Cam), broadcast cam
- **Fielding positions**: 3D fielders placed around the field, react to the ball
- **Scoring system**: runs, wickets, overs, extras (wides, no-balls), run rate
- **Match modes**: Quick Match (T20 20 overs), Tournament (8 teams, group + knockouts)
- **Team selection**: 8 international teams with different player stats
- **Stadium selector**: 6 stadiums with different lighting/atmosphere
- **Day/Night mode**: dynamic lighting (morning, afternoon, dusk, night) with floodlights
- **Leaderboard**: store high scores with username on backend
- **Challenge mode**: historical target chases
- **Match scorecard**: full innings summary on match end
- **Main menu**: Quick Match, Tournament, Challenge Mode, Leaderboard

### Modify
- Nothing (new project)

### Remove
- Nothing (new project)

## Implementation Plan

### Backend (Motoko)
1. `LeaderboardEntry` type: username, score, match_type, timestamp
2. `submitScore(username, score, matchType)` -- store top scores
3. `getLeaderboard()` -- return top 20 entries
4. `getTeams()` -- return 8 teams with name, country, stats (batting, bowling, fielding ratings)

### Frontend (React Three Fiber + Zustand)
1. Install: `@react-three/fiber`, `@react-three/drei`, `zustand`
2. Game state management with Zustand (match state, score, innings, shot selection)
3. **Main Menu Screen** (React UI overlay)
4. **Team Selection Screen**
5. **Stadium + Time of Day Selection**
6. **3D Match Scene** (Canvas):
   - Cricket pitch (22 yards), outfield, boundary
   - Stadium stands, floodlights (conditional on night mode)
   - Dynamic sky/lighting based on time of day
   - Batsman + bowler 3D meshes at their positions
   - 9 fielder meshes placed around outfield
   - 3D cricket ball with trajectory animation
   - Shot selection UI overlay (buttons outside Canvas)
   - Timing bar overlay
   - Live score HUD overlay
7. **Camera system**: toggle between broadcast, side-on, and Pro Cam views
8. **Ball trajectory**: parabolic arc, bounce detection, fielder response animation
9. **Tournament bracket view** (React UI)
10. **Leaderboard screen** (React UI + backend fetch)
11. **Challenge Mode screen**
12. **Match Scorecard / Game Over screen**

# EA Frontend — Blueprint

React + TypeScript single-page app that visualises a running Genetic Algorithm in real time.
Connects to the Java backend (`evolutionary-algorithms`) over WebSocket.

**Tech stack:** React 18, TypeScript, Vite, Recharts, native WebSocket API

---

## Architecture

Single page, two-panel layout.

```
┌──────────────────────────────────────────────────────────┐
│  Sidebar (240px fixed)        │  MainPanel (flex: 1)     │
│  ─ Problem selector           │  ─ ProblemView (top 2/3) │
│  ─ Parameter sliders          │    OneMaxGrid / NQueens  │
│  ─ Run / Pause / Resume / Stop│    TSPMap / FunctionSurf │
│  ─ Live generation counter    │  ─ FitnessChart (bot 1/3)│
└──────────────────────────────────────────────────────────┘
```

A single `useEvolution` hook owns the WebSocket connection and distributes state downward. Components subscribe only to the fields they need.

**Backend connection:** `ws://localhost:8080/evolution` (Javalin server in `evolutionary-algorithms` repo)

---

## File Map

```
src/
├── types.ts                    # All shared TypeScript types (single source of truth)
├── App.tsx                     # Root: mounts Sidebar + MainPanel, owns activeProblem + cityCount
├── hooks/
│   └── useEvolution.ts         # WebSocket lifecycle — connect, send, parse frames, expose state
├── components/
│   ├── ParameterPanel.tsx      # Sliders for GA params; exports DEFAULTS per problem
│   ├── Sidebar.tsx             # Problem selector + ParameterPanel + control buttons + live stats
│   ├── FitnessChart.tsx        # Recharts line chart — best/avg fitness over generations
│   └── MainPanel.tsx           # Routes to active ProblemView + renders FitnessChart
└── problems/
    ├── OneMaxGrid.tsx           # Gene grid — cells coloured by bit value (0/1)
    ├── NQueensBoard.tsx         # Chessboard — queen positions, conflicts highlighted red
    ├── TSPMap.tsx               # SVG city map + route polyline (seeded city layout mirrors backend)
    └── FunctionSurface.tsx     # 2D line chart with reference line at best x₁
```

---

## Key Types (`src/types.ts`)

| Type | Purpose |
|---|---|
| `ProblemId` | `'onemax' \| 'nqueens' \| 'tsp' \| 'function'` |
| `EvolutionParams` | `populationSize, mutationRate, crossoverRate, maxGenerations, size` |
| `EvolutionStatus` | `'idle' \| 'running' \| 'paused' \| 'done' \| 'error'` |
| `GenerationSnapshot` | One frame from the server: gen, bestFitness, avgFitness, worstFitness, bestIndividual |
| `EvolutionState` | Full hook state — status, counters, fitnessHistory array, bestIndividual, errorMessage |

---

## WebSocket Protocol

**Client → Server:**
```json
{ "type": "start", "problem": "nqueens", "params": { ... } }
{ "type": "pause" }
{ "type": "resume" }
{ "type": "stop" }
```

**Server → Client (per generation):**
```json
{ "type": "generation", "gen": 42, "bestFitness": 0.94, "avgFitness": 0.71, "worstFitness": 0.43, "bestIndividual": [...] }
{ "type": "done", "reason": "maxGenerations" }
{ "type": "error", "message": "..." }
```

---

## Design Decisions

**Single hook owns the connection.** `useEvolution` is the only place where WebSocket is created, closed, and parsed. Components receive plain data and callbacks — no WebSocket knowledge leaks out.

**No animation on Recharts lines.** `isAnimationActive={false}` on all `<Line>` elements — animation fights with high-frequency real-time updates and causes visual jitter.

**TSP city layout is seeded.** `seededCities(n)` in `TSPMap.tsx` mirrors the Java server's `Random(42)` deterministic city generation so the frontend and backend agree on city positions without the server sending coordinates.

**`fitnessHistory` grows unbounded per run.** Reset to `[]` on each `start()` call. Long runs (>2000 generations) will accumulate data in memory — acceptable for a teaching tool.

---

## Extending the App

### Add a new problem

1. Add the new `ProblemId` variant to `src/types.ts`
2. Add default params to `DEFAULTS` in `ParameterPanel.tsx`
3. Add a new visualisation component in `src/problems/`
4. Add a `case` in `MainPanel.tsx`'s `ProblemView` switch
5. Register the problem in the backend's `ProblemRegistry.java`

### Add a new parameter

Add the field to `EvolutionParams` in `types.ts`, add a `<Slider>` in `ParameterPanel.tsx`, and pass it through to the `start` call in `useEvolution.ts`.

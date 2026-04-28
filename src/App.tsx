import { useState } from 'react';
import type { EvolutionParams, ProblemId } from './types';
import { useEvolution } from './hooks/useEvolution';
import { Sidebar } from './components/Sidebar';
import { MainPanel } from './components/MainPanel';
import './App.css';

export default function App() {
  const evolution = useEvolution();
  const [activeProblem, setActiveProblem] = useState<ProblemId>('onemax');
  const [cityCount, setCityCount] = useState(10);

  const handleStart = (problem: ProblemId, params: EvolutionParams) => {
    setActiveProblem(problem);
    if (problem === 'tsp') setCityCount(params.size);
    evolution.start(problem, params);
  };

  return (
    <div style={{ display: 'flex', height: '100vh', fontFamily: 'system-ui, sans-serif' }}>
      <Sidebar
        status={evolution.status}
        generation={evolution.generation}
        bestFitness={evolution.bestFitness}
        onStart={handleStart}
        onPause={evolution.pause}
        onResume={evolution.resume}
        onStop={evolution.stop}
      />
      <MainPanel
        problem={activeProblem}
        bestIndividual={evolution.bestIndividual}
        bestFitness={evolution.bestFitness}
        fitnessHistory={evolution.fitnessHistory}
        cityCount={cityCount}
        errorMessage={evolution.errorMessage}
      />
    </div>
  );
}

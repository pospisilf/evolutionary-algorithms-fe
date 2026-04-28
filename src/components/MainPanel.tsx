import type { ProblemId } from '../types';
import { FitnessChart } from './FitnessChart';
import { OneMaxGrid } from '../problems/OneMaxGrid';
import { NQueensBoard } from '../problems/NQueensBoard';
import { TSPMap } from '../problems/TSPMap';
import { FunctionSurface } from '../problems/FunctionSurface';

interface Props {
  problem: ProblemId;
  bestIndividual: number[];
  bestFitness: number;
  fitnessHistory: { gen: number; best: number; avg: number }[];
  cityCount: number;
  errorMessage: string | null;
}

type ProblemViewProps = Pick<Props, 'problem' | 'bestIndividual' | 'bestFitness' | 'cityCount'>;

function ProblemView({ problem, bestIndividual, bestFitness, cityCount }: ProblemViewProps) {
  switch (problem) {
    case 'onemax':   return <OneMaxGrid individual={bestIndividual} />;
    case 'nqueens':  return <NQueensBoard individual={bestIndividual} />;
    case 'tsp':      return <TSPMap individual={bestIndividual} cityCount={cityCount} />;
    case 'function': return <FunctionSurface individual={bestIndividual} bestFitness={bestFitness} />;
  }
}

export function MainPanel({ problem, bestIndividual, bestFitness, fitnessHistory, cityCount, errorMessage }: Props) {
  return (
    <main style={{ flex: 1, display: 'flex', flexDirection: 'column', background: '#181825', overflow: 'hidden' }}>
      {errorMessage && (
        <div style={{ background: '#f38ba820', color: '#f38ba8', padding: '8px 16px', fontSize: 13 }}>
          Error: {errorMessage}
        </div>
      )}
      <div style={{ flex: 2, borderBottom: '1px solid #313244', overflow: 'auto' }}>
        <ProblemView
          problem={problem}
          bestIndividual={bestIndividual}
          bestFitness={bestFitness}
          cityCount={cityCount}
        />
      </div>
      <div style={{ flex: 1, padding: 16 }}>
        <FitnessChart history={fitnessHistory} />
      </div>
    </main>
  );
}

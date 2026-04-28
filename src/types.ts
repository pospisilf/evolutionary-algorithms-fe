export type ProblemId = 'onemax' | 'nqueens' | 'tsp' | 'function';

export interface EvolutionParams {
  populationSize: number;
  mutationRate: number;
  crossoverRate: number;
  maxGenerations: number;
  size: number;
}

export type EvolutionStatus = 'idle' | 'running' | 'paused' | 'done' | 'error';

export interface GenerationSnapshot {
  gen: number;
  bestFitness: number;
  avgFitness: number;
  worstFitness: number;
  bestIndividual: number[];
}

export interface EvolutionState {
  status: EvolutionStatus;
  generation: number;
  bestFitness: number;
  avgFitness: number;
  fitnessHistory: { gen: number; best: number; avg: number }[];
  bestIndividual: number[];
  errorMessage: string | null;
}

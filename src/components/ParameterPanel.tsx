import type { EvolutionParams, ProblemId } from '../types';

const DEFAULTS: Record<ProblemId, EvolutionParams> = {
  onemax:   { populationSize: 100, mutationRate: 0.05, crossoverRate: 0.8, maxGenerations: 200, size: 20 },
  nqueens:  { populationSize: 200, mutationRate: 0.05, crossoverRate: 0.8, maxGenerations: 500, size: 8 },
  tsp:      { populationSize: 200, mutationRate: 0.05, crossoverRate: 0.8, maxGenerations: 500, size: 10 },
  function: { populationSize: 100, mutationRate: 0.2,  crossoverRate: 0.8, maxGenerations: 300, size: 2 },
};

interface Props {
  problem: ProblemId;
  params: EvolutionParams;
  onChange: (params: EvolutionParams) => void;
}

interface SliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
}

function Slider({ label, value, min, max, step, onChange }: SliderProps) {
  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
        <span style={{ color: '#a6adc8' }}>{label}</span>
        <span style={{ color: '#cdd6f4' }}>{value}</span>
      </div>
      <input
        type="range" min={min} max={max} step={step} value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ width: '100%', accentColor: '#a6e3a1' }}
      />
    </div>
  );
}

export function ParameterPanel({ problem, params, onChange }: Props) {
  const set = (key: keyof EvolutionParams) => (v: number) => onChange({ ...params, [key]: v });
  const sizeLabel = problem === 'nqueens' ? 'Board size (N)'
    : problem === 'tsp' ? 'Cities'
    : problem === 'onemax' ? 'Chromosome length'
    : 'Dimensions';

  return (
    <div>
      <Slider label={sizeLabel}        value={params.size}           min={4}    max={32}  step={1}     onChange={set('size')} />
      <Slider label="Population size"  value={params.populationSize} min={20}   max={500} step={10}    onChange={set('populationSize')} />
      <Slider label="Mutation rate"    value={params.mutationRate}   min={0.001} max={0.5} step={0.001} onChange={set('mutationRate')} />
      <Slider label="Crossover rate"   value={params.crossoverRate}  min={0.1}  max={1.0} step={0.05}  onChange={set('crossoverRate')} />
      <Slider label="Max generations"  value={params.maxGenerations} min={50}   max={2000} step={50}   onChange={set('maxGenerations')} />
    </div>
  );
}

export { DEFAULTS };

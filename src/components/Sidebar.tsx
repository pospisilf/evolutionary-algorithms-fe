import { useState } from 'react';
import type { EvolutionParams, EvolutionStatus, ProblemId } from '../types';
import { DEFAULTS, ParameterPanel } from './ParameterPanel';

const PROBLEMS: { id: ProblemId; label: string }[] = [
  { id: 'onemax',   label: 'OneMax' },
  { id: 'nqueens',  label: 'N-Queens' },
  { id: 'tsp',      label: 'Travelling Salesman' },
  { id: 'function', label: 'Function Optimisation' },
];

interface Props {
  status: EvolutionStatus;
  generation: number;
  bestFitness: number;
  onStart: (problem: ProblemId, params: EvolutionParams) => void;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
}

const btn = (color: string): React.CSSProperties => ({
  width: '100%', padding: '8px 0', marginBottom: 8, borderRadius: 6, border: 'none',
  background: color, color: '#1e1e2e', fontWeight: 'bold', cursor: 'pointer', fontSize: 14,
});

export function Sidebar({ status, generation, bestFitness, onStart, onPause, onResume, onStop }: Props) {
  const [problem, setProblem] = useState<ProblemId>('onemax');
  const [params, setParams] = useState<EvolutionParams>(DEFAULTS.onemax);

  const handleProblemChange = (id: ProblemId) => {
    setProblem(id);
    setParams(DEFAULTS[id]);
  };

  return (
    <aside style={{ width: 240, background: '#1e1e2e', padding: 16, color: '#cdd6f4', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div>
        <div style={{ fontSize: 11, color: '#cba6f7', fontWeight: 'bold', marginBottom: 6, letterSpacing: 1 }}>PROBLEM</div>
        <select
          value={problem}
          onChange={(e) => handleProblemChange(e.target.value as ProblemId)}
          style={{ width: '100%', padding: '6px 8px', background: '#313244', color: '#cdd6f4', border: 'none', borderRadius: 6, fontSize: 14 }}
          disabled={status === 'running'}
        >
          {PROBLEMS.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
        </select>
      </div>

      <div>
        <div style={{ fontSize: 11, color: '#cba6f7', fontWeight: 'bold', marginBottom: 8, letterSpacing: 1 }}>PARAMETERS</div>
        <ParameterPanel problem={problem} params={params} onChange={setParams} />
      </div>

      <div>
        <div style={{ fontSize: 11, color: '#cba6f7', fontWeight: 'bold', marginBottom: 8, letterSpacing: 1 }}>CONTROLS</div>
        {status === 'idle' || status === 'done' || status === 'error' ? (
          <button style={btn('#a6e3a1')} onClick={() => onStart(problem, params)}>▶ Run</button>
        ) : status === 'running' ? (
          <>
            <button style={btn('#f9e2af')} onClick={onPause}>⏸ Pause</button>
            <button style={btn('#f38ba8')} onClick={onStop}>⏹ Stop</button>
          </>
        ) : (
          <>
            <button style={btn('#a6e3a1')} onClick={onResume}>▶ Resume</button>
            <button style={btn('#f38ba8')} onClick={onStop}>⏹ Stop</button>
          </>
        )}
      </div>

      {status !== 'idle' && (
        <div style={{ fontSize: 13, color: '#a6adc8' }}>
          <div>Generation: <span style={{ color: '#cdd6f4' }}>{generation}</span></div>
          <div>Best fitness: <span style={{ color: '#a6e3a1' }}>{bestFitness.toFixed(4)}</span></div>
          <div>Status: <span style={{ color: '#cba6f7' }}>{status}</span></div>
        </div>
      )}
    </aside>
  );
}

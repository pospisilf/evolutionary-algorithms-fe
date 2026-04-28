import { useCallback, useRef, useState } from 'react';
import type { EvolutionParams, EvolutionState, GenerationSnapshot, ProblemId } from '../types';

const WS_URL = 'ws://localhost:8080/evolution';

const INITIAL_STATE: EvolutionState = {
  status: 'idle',
  generation: 0,
  bestFitness: 0,
  avgFitness: 0,
  fitnessHistory: [],
  bestIndividual: [],
  errorMessage: null,
};

export function useEvolution() {
  const [state, setState] = useState<EvolutionState>(INITIAL_STATE);
  const wsRef = useRef<WebSocket | null>(null);

  const send = useCallback((msg: object) => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify(msg));
    }
  }, []);

  const start = useCallback((problem: ProblemId, params: EvolutionParams) => {
    wsRef.current?.close();
    const ws = new WebSocket(WS_URL);
    wsRef.current = ws;

    setState({ ...INITIAL_STATE, status: 'running' });

    ws.onopen = () => {
      ws.send(JSON.stringify({ type: 'start', problem, params }));
    };

    ws.onmessage = (event) => {
      const msg = JSON.parse(event.data as string);

      if (msg.type === 'generation') {
        const snap = msg as GenerationSnapshot;
        setState((prev) => ({
          ...prev,
          status: 'running',
          generation: snap.gen,
          bestFitness: snap.bestFitness,
          avgFitness: snap.avgFitness,
          bestIndividual: snap.bestIndividual,
          fitnessHistory: [...prev.fitnessHistory, { gen: snap.gen, best: snap.bestFitness, avg: snap.avgFitness }],
        }));
      } else if (msg.type === 'done') {
        setState((prev) => ({ ...prev, status: 'done' }));
      } else if (msg.type === 'error') {
        setState((prev) => ({ ...prev, status: 'error', errorMessage: msg.message }));
      }
    };

    ws.onerror = () => {
      setState((prev) => ({ ...prev, status: 'error', errorMessage: 'Connection failed' }));
    };

    ws.onclose = () => {
      setState((prev) => prev.status === 'running' ? { ...prev, status: 'idle' } : prev);
    };
  }, []);

  const pause = useCallback(() => {
    send({ type: 'pause' });
    setState((prev) => ({ ...prev, status: 'paused' }));
  }, [send]);

  const resume = useCallback(() => {
    send({ type: 'resume' });
    setState((prev) => ({ ...prev, status: 'running' }));
  }, [send]);

  const stop = useCallback(() => {
    send({ type: 'stop' });
    wsRef.current?.close();
    setState((prev) => ({ ...prev, status: 'idle' }));
  }, [send]);

  return { ...state, start, pause, resume, stop };
}

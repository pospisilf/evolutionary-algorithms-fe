import { useEvolution } from './hooks/useEvolution';
import { Sidebar } from './components/Sidebar';
import './App.css';

export default function App() {
  const evolution = useEvolution();

  return (
    <div style={{ display: 'flex', height: '100vh', fontFamily: 'sans-serif' }}>
      <Sidebar
        status={evolution.status}
        generation={evolution.generation}
        bestFitness={evolution.bestFitness}
        onStart={evolution.start}
        onPause={evolution.pause}
        onResume={evolution.resume}
        onStop={evolution.stop}
      />
      <main style={{ flex: 1, padding: 16, background: '#181825', color: '#cdd6f4' }}>
        Main panel placeholder
      </main>
    </div>
  );
}

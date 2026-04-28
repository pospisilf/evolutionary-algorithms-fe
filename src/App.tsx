import './App.css';

export default function App() {
  return (
    <div style={{ display: 'flex', height: '100vh', fontFamily: 'sans-serif' }}>
      <aside style={{ width: 240, background: '#1e1e2e', padding: 16, color: '#cdd6f4' }}>
        Sidebar placeholder
      </aside>
      <main style={{ flex: 1, padding: 16, background: '#181825', color: '#cdd6f4' }}>
        Main panel placeholder
      </main>
    </div>
  );
}

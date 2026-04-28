interface Props {
  individual: number[];
  cityCount: number;
}

function seededCities(count: number): { x: number; y: number }[] {
  // Mirrors Java server's default city generation: Random(42), nextDouble()*100
  let seed = 42;
  const next = () => {
    seed = (seed * 1664525 + 1013904223) & 0xffffffff;
    return (seed >>> 0) / 0x100000000;
  };
  return Array.from({ length: count }, () => ({ x: next() * 100, y: next() * 100 }));
}

export function TSPMap({ individual, cityCount }: Props) {
  if (individual.length === 0) return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#45475a', fontSize: 14 }}>Waiting for data...</div>;

  const cities = seededCities(cityCount);
  const W = 400, H = 320, PAD = 20;

  const sx = (x: number) => PAD + (x / 100) * (W - 2 * PAD);
  const sy = (y: number) => PAD + (y / 100) * (H - 2 * PAD);

  const route = [...individual, individual[0]];
  const points = route.map((i) => `${sx(cities[i].x)},${sy(cities[i].y)}`).join(' ');

  let totalDist = 0;
  for (let i = 0; i < individual.length; i++) {
    const a = cities[individual[i]], b = cities[individual[(i + 1) % individual.length]];
    totalDist += Math.sqrt((a.x - b.x) ** 2 + (a.y - b.y) ** 2);
  }

  return (
    <div style={{ padding: 16 }}>
      <div style={{ marginBottom: 8, fontSize: 13, color: '#a6adc8' }}>
        Route distance: <span style={{ color: '#89b4fa' }}>{totalDist.toFixed(1)}</span>
      </div>
      <svg width={W} height={H} style={{ background: '#1e1e2e', borderRadius: 8 }}>
        <polyline points={points} fill="none" stroke="#a6e3a1" strokeWidth={1.5} opacity={0.8} />
        {cities.map((c, i) => (
          <g key={i}>
            <circle cx={sx(c.x)} cy={sy(c.y)} r={5} fill="#89b4fa" />
            <text x={sx(c.x) + 7} y={sy(c.y) + 4} fill="#a6adc8" fontSize={10}>{i}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}

import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

interface Props {
  individual: number[];
  bestFitness: number;
}

export function FunctionSurface({ individual, bestFitness }: Props) {
  const bestX = individual[0] ?? 0;
  const fValue = -bestFitness;

  const curveData = Array.from({ length: 100 }, (_, i) => {
    const x = -5 + (i / 99) * 10;
    return { x: parseFloat(x.toFixed(2)), y: parseFloat((x * x + (individual[1] ?? 0) ** 2).toFixed(4)) };
  });

  return (
    <div style={{ padding: 16 }}>
      <div style={{ marginBottom: 8, fontSize: 13, color: '#a6adc8' }}>
        Best x₁: <span style={{ color: '#89b4fa' }}>{bestX.toFixed(4)}</span>
        {individual[1] !== undefined && <> | x₂: <span style={{ color: '#89b4fa' }}>{individual[1].toFixed(4)}</span></>}
        {' '}— f(x): <span style={{ color: '#a6e3a1' }}>{fValue.toFixed(6)}</span>
      </div>
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={curveData}>
          <XAxis dataKey="x" stroke="#45475a" tick={{ fill: '#a6adc8', fontSize: 11 }} />
          <YAxis stroke="#45475a" tick={{ fill: '#a6adc8', fontSize: 11 }} />
          <Tooltip contentStyle={{ background: '#313244', border: 'none', fontSize: 12 }} />
          <Line type="monotone" dataKey="y" stroke="#89b4fa" dot={false} strokeWidth={2} name="f(x)" isAnimationActive={false} />
          <ReferenceLine x={bestX} stroke="#a6e3a1" strokeWidth={2} label={{ value: 'best', fill: '#a6e3a1', fontSize: 11 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

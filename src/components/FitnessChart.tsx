import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface Props {
  history: { gen: number; best: number; avg: number }[];
}

export function FitnessChart({ history }: Props) {
  if (history.length === 0) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#45475a', fontSize: 14 }}>
        Run an algorithm to see fitness progress
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={history} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
        <XAxis dataKey="gen" stroke="#45475a" tick={{ fill: '#a6adc8', fontSize: 11 }} label={{ value: 'Generation', position: 'insideBottom', offset: -2, fill: '#a6adc8', fontSize: 11 }} />
        <YAxis domain={[0, 1]} stroke="#45475a" tick={{ fill: '#a6adc8', fontSize: 11 }} />
        <Tooltip contentStyle={{ background: '#313244', border: 'none', color: '#cdd6f4', fontSize: 12 }} />
        <Legend wrapperStyle={{ fontSize: 12, color: '#a6adc8' }} />
        <Line type="monotone" dataKey="best" stroke="#a6e3a1" dot={false} strokeWidth={2} name="Best" isAnimationActive={false} />
        <Line type="monotone" dataKey="avg"  stroke="#89b4fa" dot={false} strokeWidth={2} name="Average" strokeDasharray="4 2" isAnimationActive={false} />
      </LineChart>
    </ResponsiveContainer>
  );
}

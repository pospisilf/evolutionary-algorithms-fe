interface Props {
  individual: number[];
}

function Placeholder({ text }: { text: string }) {
  return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#45475a', fontSize: 14 }}>{text}</div>;
}

export function OneMaxGrid({ individual }: Props) {
  if (individual.length === 0) return <Placeholder text="Waiting for data..." />;
  const ones = individual.filter(Boolean).length;

  return (
    <div style={{ padding: 16 }}>
      <div style={{ marginBottom: 12, fontSize: 13, color: '#a6adc8' }}>
        Best individual — <span style={{ color: '#a6e3a1' }}>{ones}/{individual.length}</span> ones ({(ones / individual.length * 100).toFixed(1)}%)
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
        {individual.map((gene, i) => (
          <div
            key={i}
            style={{
              width: 24, height: 24, borderRadius: 4,
              background: gene ? '#a6e3a1' : '#313244',
              border: '1px solid #45475a',
              transition: 'background 0.2s',
            }}
          />
        ))}
      </div>
    </div>
  );
}

interface Props {
  individual: number[];
}

function hasConflict(individual: number[], row: number): boolean {
  const col = individual[row];
  for (let r = 0; r < individual.length; r++) {
    if (r === row) continue;
    if (individual[r] === col) return true;
    if (Math.abs(individual[r] - col) === Math.abs(r - row)) return true;
  }
  return false;
}

export function NQueensBoard({ individual }: Props) {
  const n = individual.length;
  if (n === 0) return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#45475a', fontSize: 14 }}>Waiting for data...</div>;

  const cellSize = Math.min(48, Math.floor(400 / n));
  const conflicts = individual.filter((_, i) => hasConflict(individual, i)).length;

  return (
    <div style={{ padding: 16 }}>
      <div style={{ marginBottom: 12, fontSize: 13, color: '#a6adc8' }}>
        Conflicts: <span style={{ color: conflicts === 0 ? '#a6e3a1' : '#f38ba8' }}>{conflicts}</span>
        {conflicts === 0 && ' ✓ Solved!'}
      </div>
      <div style={{ display: 'inline-block', border: '2px solid #45475a', borderRadius: 4 }}>
        {Array.from({ length: n }, (_, row) => (
          <div key={row} style={{ display: 'flex' }}>
            {Array.from({ length: n }, (_, col) => {
              const isQueen = individual[row] === col;
              const isConflict = isQueen && hasConflict(individual, row);
              const isDark = (row + col) % 2 === 1;
              return (
                <div
                  key={col}
                  style={{
                    width: cellSize, height: cellSize,
                    background: isConflict ? '#f38ba840' : isDark ? '#313244' : '#45475a',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: cellSize * 0.6, lineHeight: 1,
                  }}
                >
                  {isQueen ? '♛' : ''}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

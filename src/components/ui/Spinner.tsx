type SpinnerProps = {
  size?:  number
  color?: string
  full?:  boolean  // true = centré sur toute la hauteur
}

export default function Spinner({ size = 36, color = 'var(--primary)', full = false }: SpinnerProps) {
  const el = (
    <div style={{
      width:  size, height: size,
      border: `3px solid var(--border)`,
      borderTopColor: color,
      borderRadius: '50%',
      animation: 'spin .7s linear infinite',
      flexShrink: 0,
    }} />
  )

  if (!full) return el

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '40vh' }}>
      {el}
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}

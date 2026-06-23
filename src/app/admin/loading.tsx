export default function AdminLoading() {
  return (
    <div style={{ padding: '2rem' }}>
      {/* Header skeleton */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <div style={sk(200, 28)} />
          <div style={{ ...sk(120, 16), marginTop: '.5rem' }} />
        </div>
        <div style={sk(130, 38)} />
      </div>

      {/* Table skeleton */}
      <div style={{ background: '#fff', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow)', overflow: 'hidden' }}>
        <div style={{ padding: '1rem', borderBottom: '1px solid var(--border)', display: 'flex', gap: '2rem' }}>
          {['20%', '15%', '12%', '10%', '15%'].map((w, i) => (
            <div key={i} style={{ ...sk(0, 14), width: w }} />
          ))}
        </div>
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} style={{ padding: '.85rem 1rem', borderBottom: '1px solid #f0f2f7', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <div style={{ width: 46, height: 46, borderRadius: 9, background: '#f0f2f7', animation: 'pulse 1.5s infinite', flexShrink: 0 }} />
            <div style={sk(160, 16)} />
            <div style={sk(80, 16)} />
            <div style={sk(60, 16)} />
            <div style={sk(70, 24, 20)} />
            <div style={{ ...sk(160, 32), marginLeft: 'auto' }} />
          </div>
        ))}
      </div>
      <style>{`
        @keyframes pulse { 0%,100%{opacity:1}50%{opacity:.5} }
      `}</style>
    </div>
  )
}

function sk(w: number | string, h: number, radius = 8): React.CSSProperties {
  return {
    width: w || '100%', height: h,
    background: '#f0f2f7', borderRadius: radius,
    animation: 'pulse 1.5s infinite',
    flexShrink: 0,
  }
}

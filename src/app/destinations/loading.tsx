// Skeleton affiché pendant le chargement ISR de la page destinations
export default function DestinationsLoading() {
  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1 style={{ color: '#fff' }}><i className="bi bi-compass me-3" />Nos destinations</h1>
          <p style={{ color: 'rgba(255,255,255,.7)' }}>Chargement des destinations…</p>
        </div>
      </div>

      <div className="container py-5">
        <div className="row g-4">
          {/* Filter skeleton */}
          <div className="col-lg-3">
            <div style={{ background: '#fff', borderRadius: 'var(--radius)', padding: '1.5rem', boxShadow: 'var(--shadow)' }}>
              {[80, 60, 70, 55, 55].map((w, i) => (
                <div key={i} style={{ background: '#f0f2f7', borderRadius: 8, height: 38, width: `${w}%`, marginBottom: '1rem', animation: 'pulse 1.5s infinite' }} />
              ))}
            </div>
          </div>

          {/* Cards skeleton */}
          <div className="col-lg-9">
            <div className="row g-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="col-sm-6 col-xl-4">
                  <div style={{ background: '#fff', borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow)' }}>
                    <div style={{ height: 220, background: '#f0f2f7', animation: 'pulse 1.5s infinite' }} />
                    <div style={{ padding: '1.25rem' }}>
                      {[40, 70, 90, 50].map((w, j) => (
                        <div key={j} style={{ background: '#f0f2f7', borderRadius: 6, height: j === 0 ? 12 : 16, width: `${w}%`, marginBottom: '0.6rem', animation: 'pulse 1.5s infinite' }} />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: .5; }
        }
      `}</style>
    </>
  )
}

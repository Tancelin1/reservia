'use client'
import { useEffect, useState } from 'react'

type ToastProps = {
  message: string
  type:    'success' | 'error' | 'info'
  onClose: () => void
  duration?: number
}

export default function Toast({ message, type, onClose, duration = 4000 }: ToastProps) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => { setVisible(false); setTimeout(onClose, 300) }, duration)
    return () => clearTimeout(t)
  }, [duration, onClose])

  const colors = {
    success: { bg: '#d1fae5', color: '#065f46', icon: 'check-circle-fill' },
    error:   { bg: '#fee2e2', color: '#991b1b', icon: 'x-circle-fill' },
    info:    { bg: '#eff6ff', color: '#1e40af', icon: 'info-circle-fill' },
  }
  const c = colors[type]

  return (
    <div style={{
      position: 'fixed', top: 90, right: '1.5rem', zIndex: 9999,
      background: c.bg, color: c.color,
      borderRadius: 12, padding: '.85rem 1.25rem',
      boxShadow: '0 8px 30px rgba(0,0,0,.12)',
      display: 'flex', alignItems: 'center', gap: '.75rem',
      maxWidth: 380, fontSize: '.9rem', fontWeight: 600,
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0)' : 'translateY(-12px)',
      transition: 'all .3s ease',
    }}>
      <i className={`bi bi-${c.icon}`} style={{ fontSize: '1.1rem', flexShrink: 0 }} />
      <span style={{ flex: 1, fontWeight: 500 }}>{message}</span>
      <button onClick={() => { setVisible(false); setTimeout(onClose, 300) }}
        style={{ background: 'none', border: 'none', cursor: 'pointer', color: c.color, fontSize: '1rem', lineHeight: 1, padding: 0 }}>
        <i className="bi bi-x" />
      </button>
    </div>
  )
}

// Hook pour utiliser les toasts facilement
export function useToast() {
  const [toasts, setToasts] = useState<{ id: number; message: string; type: 'success' | 'error' | 'info' }[]>([])

  const show = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, message, type }])
  }

  const remove = (id: number) => setToasts(prev => prev.filter(t => t.id !== id))

  const ToastContainer = () => (
    <div style={{ position: 'fixed', top: 90, right: '1.5rem', zIndex: 9999, display: 'flex', flexDirection: 'column', gap: '.5rem' }}>
      {toasts.map(t => (
        <Toast key={t.id} message={t.message} type={t.type} onClose={() => remove(t.id)} />
      ))}
    </div>
  )

  return { show, ToastContainer }
}

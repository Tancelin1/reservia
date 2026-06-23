'use client'
import { useState } from 'react'
import Link from 'next/link'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const router = useRouter()
  const [email,    setEmail]    = useState('')
  const [password, setPassword] = useState('')
  const [show,     setShow]     = useState(false)
  const [loading,  setLoading]  = useState(false)
  const [error,    setError]    = useState('')

  const fill = (e: string, p: string) => { setEmail(e); setPassword(p) }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(''); setLoading(true)
    const res = await signIn('credentials', { email, password, redirect: false })
    if (res?.error) {
      setError('Identifiants invalides. Vérifiez votre email et mot de passe.')
      setLoading(false)
    } else {
      router.push('/')
      router.refresh()
    }
  }

  return (
    <div className="auth-page">
      <div className="container">
        <div className="auth-card">
          <div className="text-center">
            <Link href="/" className="auth-logo">Reserv<span>ia</span></Link>
            <h2>Bon retour !</h2>
            <p>Connectez-vous à votre compte</p>
          </div>

          <div className="demo-box">
            <div style={{ fontWeight: 700, marginBottom: '.4rem', color: 'var(--primary)' }}>
              <i className="bi bi-info-circle me-1" />Comptes de démonstration
            </div>
            <div className="d-flex gap-2 flex-wrap">
              <button onClick={() => fill('demo@reservia.com', 'user123')} type="button" style={demoBtn}>
                <i className="bi bi-person me-1" />User
              </button>
              <button onClick={() => fill('admin@reservia.com', 'admin123')} type="button" style={demoBtn}>
                <i className="bi bi-shield me-1" />Admin
              </button>
            </div>
          </div>

          {error && <div className="alert-rv alert-danger mb-3">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="field mb-3">
              <label>Email</label>
              <div className="ig">
                <span className="ig-icon"><i className="bi bi-envelope" /></span>
                <input type="email" placeholder="votre@email.com" required
                  value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" />
              </div>
            </div>
            <div className="field mb-4">
              <label>Mot de passe</label>
              <div className="ig">
                <span className="ig-icon"><i className="bi bi-lock" /></span>
                <input type={show ? 'text' : 'password'} placeholder="••••••••" required
                  value={password} onChange={e => setPassword(e.target.value)}
                  style={{ borderRadius: '0', borderRight: 'none' }} />
                <button type="button" className="ig-suffix" onClick={() => setShow(!show)}>
                  <i className={`bi bi-eye${show ? '-slash' : ''}`} />
                </button>
              </div>
            </div>
            <button type="submit" disabled={loading} className="btn-primary-rv w-100" style={{ justifyContent: 'center', padding: '.8rem', fontSize: '.95rem' }}>
              {loading ? <><span className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }} />Connexion…</> : <><i className="bi bi-box-arrow-in-right" />Se connecter</>}
            </button>
          </form>

          <p className="text-center mt-4" style={{ fontSize: '.86rem', color: 'var(--text-muted)' }}>
            Pas encore de compte ?{' '}
            <Link href="/register" style={{ color: 'var(--primary)', fontWeight: 700 }}>Créer un compte</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

const demoBtn: React.CSSProperties = {
  background: '#fff', border: '1px solid #bfdbfe', borderRadius: 7,
  padding: '.28rem .65rem', fontSize: '.78rem', color: '#1e40af',
  cursor: 'pointer', fontWeight: 600,
}

'use client'
import { useState } from 'react'
import Link from 'next/link'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'

export default function RegisterPage() {
  const router = useRouter()
  const [form, setForm]       = useState({ name: '', email: '', password: '', confirm: '' })
  const [show, setShow]       = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) => setForm(f => ({ ...f, [k]: e.target.value }))

  const strength = (() => {
    const p = form.password
    if (!p) return 0
    let s = 0
    if (p.length >= 6) s++
    if (/[A-Z]/.test(p)) s++
    if (/[0-9]/.test(p)) s++
    if (/[^A-Za-z0-9]/.test(p)) s++
    return s
  })()
  const sColors = ['', '#ef4444', '#f97316', '#22c55e', '#10b981']

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (form.password.length < 6)       return setError('Mot de passe trop court (min. 6 caractères).')
    if (form.password !== form.confirm)  return setError('Les mots de passe ne correspondent pas.')
    setLoading(true)
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: form.name, email: form.email, password: form.password }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      // Auto-login après inscription
      await signIn('credentials', { email: form.email, password: form.password, redirect: false })
      router.push('/')
      router.refresh()
    } catch (err: any) {
      setError(err.message || "Erreur lors de l'inscription.")
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="container">
        <div className="auth-card" style={{ maxWidth: 480 }}>
          <div className="text-center">
            <Link href="/" className="auth-logo">Reserv<span>ia</span></Link>
            <h2>Créer un compte</h2>
            <p>Rejoignez des milliers de voyageurs</p>
          </div>

          {error && <div className="alert-rv alert-danger mb-3">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="field mb-3">
              <label>Nom complet</label>
              <div className="ig">
                <span className="ig-icon"><i className="bi bi-person" /></span>
                <input type="text" placeholder="Jean Dupont" required value={form.name} onChange={set('name')} />
              </div>
            </div>
            <div className="field mb-3">
              <label>Email</label>
              <div className="ig">
                <span className="ig-icon"><i className="bi bi-envelope" /></span>
                <input type="email" placeholder="votre@email.com" required value={form.email} onChange={set('email')} />
              </div>
            </div>
            <div className="field mb-1">
              <label>Mot de passe</label>
              <div className="ig">
                <span className="ig-icon"><i className="bi bi-lock" /></span>
                <input type={show ? 'text' : 'password'} placeholder="Min. 6 caractères" required
                  value={form.password} onChange={set('password')} style={{ borderRadius: '0', borderRight: 'none' }} />
                <button type="button" className="ig-suffix" onClick={() => setShow(!show)}>
                  <i className={`bi bi-eye${show ? '-slash' : ''}`} />
                </button>
              </div>
            </div>
            {form.password && (
              <div className="mb-3">
                <div style={{ display: 'flex', gap: '.25rem', margin: '.4rem 0 .2rem' }}>
                  {[1,2,3,4].map(i => <div key={i} style={{ flex: 1, height: 3, borderRadius: 2, background: i <= strength ? sColors[strength] : 'var(--border)', transition: 'all .3s' }} />)}
                </div>
                <span style={{ fontSize: '.75rem', color: sColors[strength], fontWeight: 700 }}>
                  {['', 'Faible', 'Moyen', 'Bon', 'Excellent'][strength]}
                </span>
              </div>
            )}
            <div className="field mb-4">
              <label>Confirmer le mot de passe</label>
              <div className="ig">
                <span className="ig-icon"><i className="bi bi-lock-fill" /></span>
                <input type={show ? 'text' : 'password'} placeholder="Répétez votre mot de passe" required
                  value={form.confirm} onChange={set('confirm')} />
              </div>
            </div>
            <button type="submit" disabled={loading} className="btn-primary-rv w-100" style={{ justifyContent: 'center', padding: '.8rem', fontSize: '.95rem' }}>
              {loading ? <><span className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }} />Inscription…</> : <><i className="bi bi-person-plus" />Créer mon compte</>}
            </button>
          </form>

          <p className="text-center mt-4" style={{ fontSize: '.86rem', color: 'var(--text-muted)' }}>
            Déjà un compte ?{' '}
            <Link href="/login" style={{ color: 'var(--primary)', fontWeight: 700 }}>Se connecter</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

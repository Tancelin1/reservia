'use client'
import { useState, useEffect, useCallback } from 'react'
import { useSession } from 'next-auth/react'

export type Reservation = {
  id:          number
  startDate:   string
  endDate:     string
  persons:     number
  totalPrice:  number
  status:      'CONFIRMED' | 'CANCELLED' | 'PENDING'
  createdAt:   string
  destinationId: number
  destination: {
    id:       number
    name:     string
    country:  string
    basePrice: number
    images:   string[]
  }
}

export function useReservations() {
  const { data: session, status } = useSession()
  const [resas,   setResas]   = useState<Reservation[]>([])
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState('')

  const fetchResas = useCallback(async () => {
    if (status !== 'authenticated') return
    setLoading(true)
    try {
      const res  = await fetch('/api/reservations')
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setResas(Array.isArray(data) ? data : [])
    } catch (err: any) {
      setError(err.message || 'Erreur de chargement')
    } finally {
      setLoading(false)
    }
  }, [status])

  useEffect(() => { fetchResas() }, [fetchResas])

  const cancel = async (id: number): Promise<boolean> => {
    const res = await fetch(`/api/reservations/${id}`, { method: 'DELETE' })
    if (res.ok) {
      setResas(prev => prev.map(r => r.id === id ? { ...r, status: 'CANCELLED' } : r))
      return true
    }
    return false
  }

  const active    = resas.filter(r => r.status === 'CONFIRMED')
  const cancelled = resas.filter(r => r.status === 'CANCELLED')
  const totalSpent = active.reduce((s, r) => s + r.totalPrice, 0)

  return { resas, loading, error, cancel, active, cancelled, totalSpent, refetch: fetchResas }
}

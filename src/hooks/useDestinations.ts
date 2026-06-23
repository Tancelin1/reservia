'use client'
import { useState, useCallback } from 'react'

export type DestinationSummary = {
  id:          number
  name:        string
  country:     string
  description: string
  basePrice:   number
  images:      string[]
  available:   boolean
}

export type Filters = {
  search?:   string
  country?:  string
  minPrice?: string
  maxPrice?: string
}

export function useDestinations() {
  const [destinations, setDestinations] = useState<DestinationSummary[]>([])
  const [total,        setTotal]        = useState(0)
  const [page,         setPage]         = useState(1)
  const [pages,        setPages]        = useState(1)
  const [loading,      setLoading]      = useState(false)
  const [error,        setError]        = useState('')

  const fetch = useCallback(async (filters: Filters = {}, p = 1, limit = 9) => {
    setLoading(true)
    setError('')
    try {
      const params = new URLSearchParams({
        ...(filters.search   && { search:   filters.search }),
        ...(filters.country  && { country:  filters.country }),
        ...(filters.minPrice && { minPrice: filters.minPrice }),
        ...(filters.maxPrice && { maxPrice: filters.maxPrice }),
        page:  String(p),
        limit: String(limit),
      })
      const res  = await globalThis.fetch(`/api/destinations?${params}`)
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setDestinations(data.destinations || [])
      setTotal(data.total  || 0)
      setPages(data.pages  || 1)
      setPage(data.page    || 1)
    } catch (err: any) {
      setError(err.message || 'Erreur de chargement')
    } finally {
      setLoading(false)
    }
  }, [])

  return { destinations, total, page, pages, loading, error, fetchDestinations: fetch }
}

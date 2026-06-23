/** Parse les images JSON (SQLite stocke en String) */
export function parseImages(raw: string | null | undefined): string[] {
  try { return JSON.parse(raw || '[]') } catch { return [] }
}

/** Parse les tags JSON */
export function parseTags(raw: string | null | undefined): string[] {
  try { return JSON.parse(raw || '[]') } catch { return [] }
}

/** Nb de nuits entre deux dates */
export function calcNights(start: string | Date, end: string | Date): number {
  const d = Math.ceil((new Date(end).getTime() - new Date(start).getTime()) / 86400000)
  return d > 0 ? d : 0
}

/** Formatage prix avec espace milliers */
export function fmtPrice(n: number): string {
  return n.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f') + '\u00a0€'
}

/** Date au format français : 15 janvier 2024 */
export function fmtDate(d: string | Date): string {
  return new Date(d).toLocaleDateString('fr-FR', {
    day: '2-digit', month: 'long', year: 'numeric'
  })
}

/** Date courte : 15/01/2024 */
export function fmtDateShort(d: string | Date): string {
  return new Date(d).toLocaleDateString('fr-FR', {
    day: '2-digit', month: '2-digit', year: 'numeric'
  })
}

/** Datetime : 15 janvier 2024 à 14:30 */
export function fmtDateTime(d: string | Date): string {
  return new Date(d).toLocaleDateString('fr-FR', {
    day: '2-digit', month: 'long', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  })
}

/** Date ISO pour les inputs HTML date (YYYY-MM-DD) */
export function toInputDate(d: Date | string): string {
  return new Date(d).toISOString().split('T')[0]
}

export const STATUS_LABEL: Record<string, string> = {
  CONFIRMED: 'Confirmée',
  CANCELLED: 'Annulée',
  PENDING:   'En attente',
}

export const PAYMENT_LABEL: Record<string, string> = {
  PAID:     'Payé',
  PENDING:  'En attente',
  REFUNDED: 'Remboursé',
  FAILED:   'Échoué',
}

export const FALLBACK_IMG = 'https://images.unsplash.com/photo-1488085061387-422e29b40080?w=800&q=80'

export const CONTINENTS = ['', 'Afrique', 'Amérique', 'Asie', 'Europe', 'Océanie']

export const ALL_TAGS = ['Plage', 'Culture', 'Nature', 'Aventure', 'Luxe', 'Gastronomie', 'Histoire', 'Urbain', 'Romantique', 'Randonnée', 'Plongée', 'Shopping']

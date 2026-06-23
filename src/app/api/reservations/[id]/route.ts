import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth'

type Params = { params: { id: string } }

export async function DELETE(_: NextRequest, { params }: Params) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Connexion requise.' }, { status: 401 })

  try {
    const resa = await prisma.reservation.findUnique({ where: { id: parseInt(params.id) } })
    if (!resa) return NextResponse.json({ error: 'Réservation introuvable.' }, { status: 404 })

    const userId  = parseInt((session.user as any).id)
    const isAdmin = (session.user as any).role === 'ADMIN'

    if (resa.userId !== userId && !isAdmin)
      return NextResponse.json({ error: 'Accès refusé.' }, { status: 403 })

    if (resa.status === 'CANCELLED')
      return NextResponse.json({ error: 'Déjà annulée.' }, { status: 400 })

    await prisma.reservation.update({
      where: { id: parseInt(params.id) },
      data:  { status: 'CANCELLED' },
    })

    return NextResponse.json({ message: 'Réservation annulée.' })
  } catch {
    return NextResponse.json({ error: "Erreur lors de l'annulation." }, { status: 500 })
  }
}

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth'

// GET /api/users/profile
export async function GET() {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Connexion requise.' }, { status: 401 })

  const userId = parseInt((session.user as any).id)
  const user = await prisma.user.findUnique({
    where:  { id: userId },
    select: { id: true, email: true, name: true, role: true, createdAt: true },
  })

  if (!user) return NextResponse.json({ error: 'Utilisateur introuvable.' }, { status: 404 })
  return NextResponse.json(user)
}

// PUT /api/users/profile
export async function PUT(req: NextRequest) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Connexion requise.' }, { status: 401 })

  try {
    const { name, email } = await req.json()
    const userId = parseInt((session.user as any).id)

    // Vérifier que l'email n'est pas déjà pris
    if (email) {
      const exists = await prisma.user.findFirst({
        where: { email, NOT: { id: userId } },
      })
      if (exists) return NextResponse.json({ error: 'Cet email est déjà utilisé.' }, { status: 409 })
    }

    const updated = await prisma.user.update({
      where: { id: userId },
      data:  {
        ...(name  && { name }),
        ...(email && { email }),
      },
      select: { id: true, email: true, name: true, role: true },
    })
    return NextResponse.json(updated)
  } catch {
    return NextResponse.json({ error: 'Erreur lors de la mise à jour.' }, { status: 500 })
  }
}

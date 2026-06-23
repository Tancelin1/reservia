import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { prisma } from '@/lib/prisma'

export async function POST(req: NextRequest) {
  try {
    const { email, password, name } = await req.json()

    if (!email || !password || !name)
      return NextResponse.json({ error: 'Tous les champs sont requis.' }, { status: 400 })

    if (password.length < 6)
      return NextResponse.json({ error: 'Mot de passe trop court (min. 6 caractères).' }, { status: 400 })

    const existing = await prisma.user.findUnique({ where: { email } })
    if (existing)
      return NextResponse.json({ error: 'Cet email est déjà utilisé.' }, { status: 409 })

    const hash = await bcrypt.hash(password, 12)
    const user = await prisma.user.create({
      data: { email, password: hash, name },
      select: { id: true, email: true, name: true, role: true },
    })

    return NextResponse.json({ user }, { status: 201 })
  } catch (err) {
    return NextResponse.json({ error: "Erreur lors de l'inscription." }, { status: 500 })
  }
}

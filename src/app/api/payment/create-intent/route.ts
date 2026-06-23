import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'

// ═══════════════════════════════════════════════════
// PAIEMENT STRIPE — Intégration future
// ═══════════════════════════════════════════════════
// Pour activer Stripe en production :
// 1. npm install stripe
// 2. Ajouter STRIPE_SECRET_KEY dans .env
// 3. Décommenter le code Stripe ci-dessous
//
// import Stripe from 'stripe'
// const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: '2023-10-16' })
// ═══════════════════════════════════════════════════

export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Connexion requise.' }, { status: 401 })

  try {
    const { amount, reservationId, destinationName } = await req.json()

    // ── PRODUCTION avec Stripe (décommenter) ────────
    // const paymentIntent = await stripe.paymentIntents.create({
    //   amount:   Math.round(amount * 100),   // en centimes
    //   currency: 'eur',
    //   metadata: {
    //     reservationId: String(reservationId),
    //     userId: String((session.user as any).id),
    //   },
    //   description: `Reservia — ${destinationName}`,
    //   receipt_email: session.user?.email ?? undefined,
    // })
    // return NextResponse.json({
    //   clientSecret:    paymentIntent.client_secret,
    //   paymentIntentId: paymentIntent.id,
    // })

    // ── MODE SIMULATION ──────────────────────────────
    const fakeIntentId = `pi_demo_${Date.now()}`
    return NextResponse.json({
      clientSecret:    `${fakeIntentId}_secret_demo`,
      paymentIntentId: fakeIntentId,
      amount,
      currency:        'eur',
      mode:            'simulation',
      message:         'Ajoutez STRIPE_SECRET_KEY dans .env pour activer le paiement réel',
    })
  } catch {
    return NextResponse.json({ error: 'Erreur lors de la création du paiement.' }, { status: 500 })
  }
}

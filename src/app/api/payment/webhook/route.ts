import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// ═══════════════════════════════════════════════════
// WEBHOOK STRIPE — Confirmation de paiement
// ═══════════════════════════════════════════════════
// Ce webhook est appelé par Stripe après chaque paiement.
// Il met à jour le statut de paiement de la réservation.
//
// Configuration Stripe Dashboard :
//   URL : https://votre-domaine.com/api/payment/webhook
//   Événements : payment_intent.succeeded, payment_intent.payment_failed
//
// Pour activer :
// 1. Ajouter STRIPE_WEBHOOK_SECRET dans .env
// 2. npm install stripe
// 3. Décommenter le code ci-dessous
// ═══════════════════════════════════════════════════

export async function POST(req: NextRequest) {
  // ── PRODUCTION (décommenter) ─────────────────────
  // import Stripe from 'stripe'
  // const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: '2023-10-16' })
  // const sig  = req.headers.get('stripe-signature')!
  // const body = await req.text()
  // const event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!)
  //
  // switch (event.type) {
  //   case 'payment_intent.succeeded': {
  //     const pi = event.data.object as Stripe.PaymentIntent
  //     await prisma.reservation.updateMany({
  //       where: { paymentIntentId: pi.id },
  //       data:  { paymentStatus: 'PAID', status: 'CONFIRMED' },
  //     })
  //     break
  //   }
  //   case 'payment_intent.payment_failed': {
  //     const pi = event.data.object as Stripe.PaymentIntent
  //     await prisma.reservation.updateMany({
  //       where: { paymentIntentId: pi.id },
  //       data:  { paymentStatus: 'FAILED', status: 'CANCELLED' },
  //     })
  //     break
  //   }
  // }
  // return NextResponse.json({ received: true })

  // ── MODE SIMULATION ──────────────────────────────
  const body = await req.json()
  console.log('[Webhook simulé]', body)
  return NextResponse.json({ received: true, mode: 'simulation' })
}

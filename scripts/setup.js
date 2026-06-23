#!/usr/bin/env node
/**
 * setup.js — Lance automatiquement les migrations Prisma + le seed
 * Exécuté par : npm run setup
 * Peut aussi être appelé depuis le CI/CD
 */
const { execSync } = require('child_process')
const path = require('path')

function run(cmd, label) {
  console.log(`\n▶ ${label}`)
  try {
    execSync(cmd, { stdio: 'inherit', cwd: path.resolve(__dirname, '..') })
    console.log(`✅ ${label} — OK`)
  } catch (err) {
    console.error(`❌ ${label} — ERREUR`)
    process.exit(1)
  }
}

console.log('🚀 Setup Reservia Next.js\n')
run('npx prisma generate',        'Génération du client Prisma')
run('npx prisma db push --force-reset', 'Création du schéma SQLite')
run('node prisma/seed.js',        'Seed des données de démonstration')
console.log('\n✨ Setup terminé ! Lancez : npm run dev\n')

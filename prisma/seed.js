const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')
const prisma = new PrismaClient()

const destinations = [
  { name:'Bali',country:'Indonésie',continent:'Asie',
    description:"L'île des dieux, entre rizières et temples balinais.",
    fullDesc:"Bali est une île indonésienne connue pour ses forêts volcaniques, ses rizières en terrasses, ses plages et ses récifs coralliens. Les temples de Tanah Lot et Uluwatu sont emblématiques. Ubud, dans les hautes terres, est le centre culturel avec ses danses traditionnelles et ses artisans.",
    basePrice:89,rating:4.9,featured:true,tags:JSON.stringify(['Plage','Culture','Nature']),
    images:JSON.stringify(['https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800','https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=800'])},
  { name:'Santorini',country:'Grèce',continent:'Europe',
    description:'Maisons blanches, couchers de soleil légendaires sur la mer Égée.',
    fullDesc:"Santorin est une île grecque des Cyclades bâtie sur les falaises d'un volcan. Ses maisons aux toits bleus, les ruelles de Oia et les plages de sable noir en font une destination unique en Méditerranée.",
    basePrice:120,rating:4.8,featured:true,tags:JSON.stringify(['Romantique','Mer','Gastronomie']),
    images:JSON.stringify(['https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800','https://images.unsplash.com/photo-1533105079780-92b9be482077?w=800'])},
  { name:'Marrakech',country:'Maroc',continent:'Afrique',
    description:"Les couleurs, les épices et la magie de la médina.",
    fullDesc:"Marrakech, la ville rouge, fascine par ses souks labyrinthiques, ses riads ornés et la place Jemaa el-Fna. L'architecture andalouse, les jardins de la Majorelle et la gastronomie marocaine en font une destination incontournable.",
    basePrice:65,rating:4.7,featured:false,tags:JSON.stringify(['Culture','Histoire','Gastronomie']),
    images:JSON.stringify(['https://images.unsplash.com/photo-1597212618440-806262de4f0b?w=800','https://images.unsplash.com/photo-1548013146-72479768bada?w=800'])},
  { name:'Tokyo',country:'Japon',continent:'Asie',
    description:"La mégapole où tradition millénaire et ultra-modernité se côtoient.",
    fullDesc:"Tokyo est l'une des villes les plus fascinantes du monde. Temples anciens de Asakusa, quartiers futuristes de Shinjuku et Shibuya, gastronomie incomparable : chaque recoin de la ville réserve une surprise.",
    basePrice:150,rating:4.9,featured:true,tags:JSON.stringify(['Urbain','Culture','Gastronomie']),
    images:JSON.stringify(['https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800','https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=800'])},
  { name:'Lisbonne',country:'Portugal',continent:'Europe',
    description:"La ville aux sept collines, entre fado, trams et pastéis de nata.",
    fullDesc:"Lisbonne enchante par ses ruelles pavées, ses azulejos bleus et sa lumière dorée unique. Le quartier de l'Alfama, le château São Jorge et la tour de Belém sont ses trésors.",
    basePrice:75,rating:4.7,featured:false,tags:JSON.stringify(['Urbain','Histoire','Gastronomie']),
    images:JSON.stringify(['https://images.unsplash.com/photo-1548707309-dcebeab9ea9b?w=800','https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800'])},
  { name:'New York',country:'États-Unis',continent:'Amérique',
    description:"La ville qui ne dort jamais, capitale culturelle du monde.",
    fullDesc:"New York City, la Big Apple, est un symbole mondial d'énergie et de diversité. Central Park, Times Square, le MoMA, Brooklyn Bridge et la Statue de la Liberté sont quelques-uns des joyaux de cette métropole incomparable.",
    basePrice:180,rating:4.8,featured:true,tags:JSON.stringify(['Urbain','Culture','Shopping']),
    images:JSON.stringify(['https://images.unsplash.com/photo-1538970272646-f61fabb3a8a2?w=800','https://images.unsplash.com/photo-1490644658840-3f2e3f8c5625?w=800'])},
  { name:"Côte d'Azur",country:'France',continent:'Europe',
    description:"Riviera glamour, plages et villages perchés de la Méditerranée.",
    fullDesc:"La Côte d'Azur s'étend de Menton à Saint-Tropez. Nice, Cannes, Monaco, Antibes… des noms évocateurs de luxe et de soleil.",
    basePrice:110,rating:4.6,featured:false,tags:JSON.stringify(['Plage','Luxe','Gastronomie']),
    images:JSON.stringify(['https://images.unsplash.com/photo-1499856871958-5b9357976b82?w=800','https://images.unsplash.com/photo-1533929736458-ca588d08c8be?w=800'])},
  { name:'Zanzibar',country:'Tanzanie',continent:'Afrique',
    description:"Île paradisiaque aux eaux turquoise et aux épices envoûtantes.",
    fullDesc:"Zanzibar, l'île aux épices de l'océan Indien, séduit par ses plages de sable blanc, ses eaux cristallines et Stone Town, patrimoine mondial UNESCO.",
    basePrice:95,rating:4.8,featured:false,tags:JSON.stringify(['Plage','Nature','Culture']),
    images:JSON.stringify(['https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800','https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800'])},
  { name:'Patagonie',country:'Argentine',continent:'Amérique',
    description:"L'extrémité du monde : glaciers, fjords et paysages sauvages.",
    fullDesc:"La Patagonie argentine est l'une des dernières grandes terres sauvages. Les Torres del Paine, le glacier Perito Moreno et les fjords patagoniens offrent des panoramas à couper le souffle.",
    basePrice:200,rating:4.9,featured:true,tags:JSON.stringify(['Nature','Aventure','Randonnée']),
    images:JSON.stringify(['https://images.unsplash.com/photo-1531804055935-76f44d7c3621?w=800','https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=800'])},
  { name:'Kyoto',country:'Japon',continent:'Asie',
    description:"L'âme du Japon ancien : temples, geishas et jardins zen.",
    fullDesc:"Kyoto, ancienne capitale impériale du Japon, abrite plus de 2 000 temples et sanctuaires. Le Kinkaku-ji, Arashiyama et le quartier de Gion font de Kyoto un voyage hors du temps.",
    basePrice:130,rating:4.9,featured:false,tags:JSON.stringify(['Culture','Histoire','Nature']),
    images:JSON.stringify(['https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800','https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800'])},
  { name:'Maldives',country:'Maldives',continent:'Asie',
    description:"Overwater bungalows, lagon turquoise et plongée de rêve.",
    fullDesc:"Les Maldives constituent l'une des destinations de luxe les plus prisées du monde. Leurs lagons aux eaux cristallines, leurs récifs coralliens foisonnant de vie marine et leurs bungalows sur pilotis offrent un cadre paradisiaque.",
    basePrice:350,rating:5.0,featured:true,tags:JSON.stringify(['Luxe','Plage','Plongée']),
    images:JSON.stringify(['https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800','https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800'])},
  { name:'Prague',country:'Tchéquie',continent:'Europe',
    description:"La ville aux cent clochers, joyau médiéval au cœur de l'Europe.",
    fullDesc:"Prague fascine par son architecture gothique et baroque préservée. Le château de Prague, le pont Charles, la vieille ville et son horloge astronomique composent un décor de conte de fées.",
    basePrice:70,rating:4.6,featured:false,tags:JSON.stringify(['Histoire','Urbain','Culture']),
    images:JSON.stringify(['https://images.unsplash.com/photo-1541849546-216549ae216d?w=800','https://images.unsplash.com/photo-1519677100203-a0e668c92439?w=800'])},
]

async function main() {
  console.log('🌱 Seeding database...')

  const adminHash = await bcrypt.hash('admin123', 12)
  const userHash  = await bcrypt.hash('user123',  12)

  const admin = await prisma.user.upsert({
    where: { email: 'admin@reservia.com' },
    update: {},
    create: { email: 'admin@reservia.com', password: adminHash, name: 'Admin Reservia', role: 'ADMIN', phone: '+33 1 23 45 67 89' },
  })

  const demo = await prisma.user.upsert({
    where: { email: 'demo@reservia.com' },
    update: {},
    create: { email: 'demo@reservia.com', password: userHash, name: 'Jean Dupont', role: 'USER', phone: '+33 6 12 34 56 78' },
  })

  for (let i = 0; i < destinations.length; i++) {
    await prisma.destination.upsert({
      where: { id: i + 1 },
      update: {},
      create: destinations[i],
    })
  }

  const bali = await prisma.destination.findFirst({ where: { name: 'Bali' } })
  const tokyo = await prisma.destination.findFirst({ where: { name: 'Tokyo' } })

  if (bali) {
    const e = await prisma.reservation.findFirst({ where: { userId: demo.id, destinationId: bali.id } })
    if (!e) await prisma.reservation.create({
      data: { userId: demo.id, destinationId: bali.id,
        startDate: new Date('2024-07-10'), endDate: new Date('2024-07-20'),
        persons: 2, totalPrice: bali.basePrice * 2 * 10,
        status: 'CONFIRMED', paymentStatus: 'PAID', paymentIntentId: 'pi_demo_001' },
    })
  }
  if (tokyo) {
    const e = await prisma.reservation.findFirst({ where: { userId: demo.id, destinationId: tokyo.id } })
    if (!e) await prisma.reservation.create({
      data: { userId: demo.id, destinationId: tokyo.id,
        startDate: new Date('2024-09-01'), endDate: new Date('2024-09-08'),
        persons: 1, totalPrice: tokyo.basePrice * 1 * 7,
        status: 'CANCELLED', paymentStatus: 'REFUNDED' },
    })
  }

  console.log('✅ Database seeded!')
  console.log('   admin@reservia.com / admin123')
  console.log('   demo@reservia.com  / user123')
}

main().catch(console.error).finally(() => prisma.$disconnect())

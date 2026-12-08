import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../app/generated/prisma/client";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  // Création des utilisateurs

  const ethan = await prisma.user.upsert({
    where: { email: "ethan@example.com" },
    update: {},
    create: {
      name: "Ethan",
      email: "ethan@example.com",
      passwordHash: "placeholder",
      role: "USER",
    },
  });

  const emeric = await prisma.user.upsert({
    where: { email: "emeric@example.com" },
    update: {},
    create: {
      name: "Emeric",
      email: "emeric@example.com",
      passwordHash: "placeholder",
      role: "USER",
    },
  });

  const admin = await prisma.user.upsert({
    where: { email: "admin@example.com" },
    update: {},
    create: {
      name: "Admin",
      email: "admin@example.com",
      passwordHash: "placeholder",
      role: "ADMIN",
    },
  });

  console.log("Utilisateurs :", ethan.name, emeric.name, admin.name);

  // Données des plantes

  const plants = [
    {
      name: "Monstera",
      specie: "Monstera deliciosa",
      description: "Une plante tropicale aux grandes feuilles.",
      location: "Salon",
      wateringFrequency: 7,
      userId: ethan.id,
    },
    {
      name: "Aloe Vera",
      specie: "Aloe barbadensis",
      description: "Une plante grasse facile à entretenir.",
      location: "Chambre",
      wateringFrequency: 14,
      userId: ethan.id,
    },
    {
      name: "Basilic",
      specie: "Ocimum basilicum",
      description: "Une plante aromatique.",
      location: "Cuisine",
      wateringFrequency: 3,
      userId: ethan.id,
    },
    {
      name: "Cactus",
      specie: "Echinopsis",
      description: "Une plante adaptée aux milieux secs.",
      location: "Bureau",
      wateringFrequency: 21,
      userId: emeric.id,
    },
    {
      name: "Ficus",
      specie: "Ficus elastica",
      description: "Une plante aux grandes feuilles brillantes.",
      location: "Salon",
      wateringFrequency: 7,
      userId: emeric.id,
    },
    {
      name: "Lavande",
      specie: "Lavandula angustifolia",
      description: "Une plante aromatique et parfumée.",
      location: "Balcon",
      wateringFrequency: 5,
      userId: emeric.id,
    },
  ];

  // Vérification des plantes déjà présentes

  const existingPlants = await prisma.plant.findMany();

  const newPlants = plants.filter(
    (plant) =>
      !existingPlants.some(
        (existing) =>
          existing.name === plant.name &&
          existing.userId === plant.userId
      )
  );

  // Insertion des nouvelles plantes

  await prisma.plant.createMany({
    data: newPlants,
  });

  console.log("Plantes ajoutées :", newPlants.length);

  // Récupération des plantes

const savedPlants = await prisma.plant.findMany({
  where: {
    userId: { in: [ethan.id, emeric.id] },
  },
});

const monstera = savedPlants.find(
  (p) => p.name === "Monstera" && p.userId === ethan.id
)!;

const aloe = savedPlants.find(
  (p) => p.name === "Aloe Vera" && p.userId === ethan.id
)!;

const basilic = savedPlants.find(
  (p) => p.name === "Basilic" && p.userId === ethan.id
)!;

const cactus = savedPlants.find(
  (p) => p.name === "Cactus" && p.userId === emeric.id
)!;

const ficus = savedPlants.find(
  (p) => p.name === "Ficus" && p.userId === emeric.id
)!;

const lavande = savedPlants.find(
  (p) => p.name === "Lavande" && p.userId === emeric.id
)!;

// Données des soins

const careLogs = [
  {
    type: "WATERING" as const,
    description: "Arrosage du Monstera",
    date: new Date("2026-12-05"),
    plantId: monstera.id,
  },
  {
    type: "MISTING" as const,
    description: "Brumisation des feuilles",
    date: new Date("2026-12-06"),
    plantId: monstera.id,
  },
  {
    type: "REPOTTING" as const,
    description: "Rempotage de l'Aloe Vera",
    date: new Date("2026-11-25"),
    plantId: aloe.id,
  },
  {
    type: "FERTILIZING" as const,
    description: "Ajout d'engrais au Basilic",
    date: new Date("2026-12-01"),
    plantId: basilic.id,
  },
  {
    type: "WATERING" as const,
    description: "Arrosage du Basilic",
    date: new Date("2026-12-07"),
    plantId: basilic.id,
  },
  {
    type: "WATERING" as const,
    description: "Arrosage du Cactus",
    date: new Date("2026-11-28"),
    plantId: cactus.id,
  },
  {
    type: "WATERING" as const,
    description: "Arrosage du Ficus",
    date: new Date("2026-12-04"),
    plantId: ficus.id,
  },
  {
    type: "TREATMENT" as const,
    description: "Traitement des feuilles",
    date: new Date("2026-12-06"),
    plantId: ficus.id,
  },
  {
    type: "OTHER" as const,
    description: "Taille de la Lavande",
    date: new Date("2026-12-03"),
    plantId: lavande.id,
  },
];

// Éviter les doublons

const existingLogs = await prisma.careLog.findMany();

const newLogs = careLogs.filter(
  (log) =>
    !existingLogs.some(
      (existing) =>
        existing.plantId === log.plantId &&
        existing.type === log.type &&
        existing.description === log.description &&
        existing.date.getTime() === log.date.getTime()
    )
);

await prisma.careLog.createMany({
  data: newLogs,
});

// Synchronisation des derniers arrosages

await Promise.all([
  prisma.plant.update({
    where: { id: monstera.id },
    data: { lastWateredAt: new Date("2026-12-05") },
  }),
  prisma.plant.update({
    where: { id: basilic.id },
    data: { lastWateredAt: new Date("2026-12-07") },
  }),
  prisma.plant.update({
    where: { id: cactus.id },
    data: { lastWateredAt: new Date("2026-11-28") },
  }),
  prisma.plant.update({
    where: { id: ficus.id },
    data: { lastWateredAt: new Date("2026-12-04") },
  }),
]);

console.log("Soins ajoutés :", newLogs.length);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
import { connection } from "next/server";
import { db } from "./db";

// Utilisateur temporaire en attendant l'authentification
export async function getCurrentUser() {
  await connection();

  return db.user.findUniqueOrThrow({
    where: { email: "ethan@example.com" },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
    },
  });
}

// Récupérer les plantes de l'utilisateur
export async function getPlants() {
  const user = await getCurrentUser();

  return db.plant.findMany({
    where: { userId: user.id },
    orderBy: { name: "asc" },
  });
}

// Récupérer une plante par son identifiant
export async function getPlantById(id: string) {
  const user = await getCurrentUser();
  const plantId = Number(id);

  if (!Number.isSafeInteger(plantId) || plantId <= 0) {
    return null;
  }

  return db.plant.findFirst({
    where: {
      id: plantId,
      userId: user.id,
    },
  });
}

// Récupérer les soins de l'utilisateur
export async function getCareLogs() {
  const user = await getCurrentUser();

  return db.careLog.findMany({
    where: {
      plant: { userId: user.id },
    },
    include: {
      plant: {
        select: {
          id: true,
          name: true,
        },
      },
    },
    orderBy: {
      date: "desc",
    },
  });
}

// Récupérer les utilisateurs
export async function getUsers() {
  await connection();

  return db.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
    },
  });
}

// Conseils statiques
export const tips = [
  {
    id: "1",
    title: "Bien arroser ses plantes",
    description: "Vérifiez les besoins en eau de votre plante avant de l'arroser.",
  },
  {
    id: "2",
    title: "Choisir le bon emplacement",
    description: "Adaptez l'exposition à la lumière selon votre plante.",
  },
  {
    id: "3",
    title: "Quand rempoter une plante ?",
    description: "Rempotez votre plante lorsque ses racines manquent de place.",
  },
];

export async function getTips() {
  return tips;
}

export async function getDashboardStats() {
  const user = await getCurrentUser();

  const [plantCount, careLogCount] = await Promise.all([
    db.plant.count({
      where: { userId: user.id },
    }),
    db.careLog.count({
      where: {
        plant: { userId: user.id },
      },
    }),
  ]);

  return { plantCount, careLogCount };
}

export async function getAdminStats() {
  await connection();

  const [userCount, plantCount, careLogCount] = await Promise.all([
    db.user.count(),
    db.plant.count(),
    db.careLog.count(),
  ]);

  return { userCount, plantCount, careLogCount };
}
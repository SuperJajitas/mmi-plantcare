export const plants = [
  {
    id: "1",
    name: "Monstera",
    species: "Monstera deliciosa",
    description: "Une plante tropicale aux grandes feuilles.",
    location: "Salon",
    wateringFrequency: 7,
    userId: "1",
  },
  {
    id: "2",
    name: "Aloe Vera",
    species: "Aloe barbadensis",
    description: "Une plante grasse facile à entretenir.",
    location: "Chambre",
    wateringFrequency: 14,
    userId: "1",
  },
  {
    id: "3",
    name: "Basilic",
    species: "Ocimum basilicum",
    description: "Une plante aromatique.",
    location: "Cuisine",
    wateringFrequency: 3,
    userId: "1",
  },
];

export const careLogs = [
  {
    id: "1",
    type: "WATERING",
    description: "Arrosage du Monstera",
    date: "2026-11-28",
    plantId: "1",
  },
  {
    id: "2",
    type: "REPOTTING",
    description: "Rempotage de l'Aloe Vera",
    date: "2026-11-25",
    plantId: "2",
  },
  {
    id: "3",
    type: "FERTILIZING",
    description: "Ajout d'engrais au Basilic",
    date: "2026-11-29",
    plantId: "3",
  },
];

export const users = [
  {
    id: "1",
    name: "Lucas",
    email: "lucas@example.com",
    role: "USER",
  },
  {
    id: "2",
    name: "Emma",
    email: "emma@example.com",
    role: "USER",
  },
  {
    id: "3",
    name: "Admin",
    email: "admin@example.com",
    role: "ADMIN",
  },
];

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
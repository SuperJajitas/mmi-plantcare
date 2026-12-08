import { z } from "zod";

export const plantSchema = z.object({
  name: z.string()
    .trim()
    .min(2, "Le nom doit contenir au moins 2 caractères.")
    .max(50, "Le nom ne doit pas dépasser 50 caractères."),

  species: z.string()
    .trim()
    .min(2, "L'espèce doit contenir au moins 2 caractères.")
    .max(100, "L'espèce ne doit pas dépasser 100 caractères."),

  description: z.string()
    .trim()
    .min(10, "La description doit contenir au moins 10 caractères.")
    .max(500, "La description ne doit pas dépasser 500 caractères."),

  location: z.string()
    .trim()
    .min(2, "L'emplacement doit contenir au moins 2 caractères.")
    .max(50, "L'emplacement ne doit pas dépasser 50 caractères."),

  wateringFrequency: z.coerce.number({
    error: "La fréquence doit être un nombre.",
  })
    .int("La fréquence doit être un nombre entier.")
    .min(1, "La fréquence minimale est de 1 jour.")
    .max(365, "La fréquence maximale est de 365 jours."),

    
});

export const plantIdSchema = z.number()
  .int()
  .positive()
  .max(2147483647);
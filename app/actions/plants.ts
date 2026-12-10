"use server";

import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { addPlant } from "@/lib/plants";
import { requireUser } from "@/lib/session";
import { plantSchema, plantIdSchema } from "@/lib/schemas";
import { z } from "zod";
import { redirect } from "next/navigation";

export type PlantState = {
  errors?: {
    name?: string[];
    species?: string[];
    description?: string[];
    location?: string[];
    wateringFrequency?: string[];
  };
  values?: {
    name: string;
    species: string;
    description: string;
    location: string;
    wateringFrequency: string;
  };
  ok?: boolean;
  message?: string;
};

// Création d'une plante
export async function createPlant(
  prevState: PlantState,
  formData: FormData
): Promise<PlantState> {
  const { user } = await requireUser();

  const raw = {
    name: formData.get("name"),
    species: formData.get("species"),
    description: formData.get("description"),
    location: formData.get("location"),
    wateringFrequency: formData.get("wateringFrequency"),
  };

  const result = plantSchema.safeParse(raw);

  if (!result.success) {
    return {
      errors: z.flattenError(result.error).fieldErrors,
      values: {
        name: String(raw.name ?? ""),
        species: String(raw.species ?? ""),
        description: String(raw.description ?? ""),
        location: String(raw.location ?? ""),
        wateringFrequency: String(raw.wateringFrequency ?? ""),
      },
    };
  }

  await addPlant({
    name: result.data.name,
    specie: result.data.species,
    description: result.data.description,
    location: result.data.location,
    wateringFrequency: result.data.wateringFrequency,
    userId: user.id,
  });

  revalidatePath("/mes-plantes");
  revalidatePath("/dashboard");

  return { ok: true };
}

// Modification d'une plante
export async function updatePlant(
  id: number,
  prevState: PlantState,
  formData: FormData
): Promise<PlantState> {
  const { user } = await requireUser();

  const raw = {
    name: formData.get("name"),
    species: formData.get("species"),
    description: formData.get("description"),
    location: formData.get("location"),
    wateringFrequency: formData.get("wateringFrequency"),
  };

  const values = {
    name: String(raw.name ?? ""),
    species: String(raw.species ?? ""),
    description: String(raw.description ?? ""),
    location: String(raw.location ?? ""),
    wateringFrequency: String(raw.wateringFrequency ?? ""),
  };

  const validId = plantIdSchema.safeParse(id);
  const result = plantSchema.safeParse(raw);

  if (!validId.success) {
    return {
      message: "Identifiant invalide.",
      values,
    };
  }

  if (!result.success) {
    return {
      errors: z.flattenError(result.error).fieldErrors,
      values,
    };
  }

  const updated = await db.plant.updateMany({
    where: {
      id: validId.data,
      userId: user.id,
    },
    data: {
      name: result.data.name,
      specie: result.data.species,
      description: result.data.description,
      location: result.data.location,
      wateringFrequency: result.data.wateringFrequency,
    },
  });

  if (updated.count === 0) {
    return {
      message: "Plante introuvable.",
      values,
    };
  }

  revalidatePath("/mes-plantes");
  revalidatePath(`/mes-plantes/${id}`);
  revalidatePath(`/mes-plantes/${id}/modifier`);
  revalidatePath("/dashboard");

  return { ok: true, values };
}

// Suppression d'une plante
export async function deletePlant(id: number): Promise<void> {
  const { user } = await requireUser();

  const result = plantIdSchema.safeParse(id);

  if (!result.success) {
    throw new Error("Identifiant invalide.");
  }

  const deleted = await db.plant.deleteMany({
    where: {
      id: result.data,
      userId: user.id,
    },
  });

  if (deleted.count === 0) {
    throw new Error("Plante introuvable.");
  }

  revalidatePath("/mes-plantes");
  revalidatePath("/dashboard");
  revalidatePath("/historique");

  redirect("/mes-plantes");
}
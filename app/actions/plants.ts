"use server";

import { revalidatePath } from "next/cache";
import { addPlant } from "@/lib/plants";
import { plantSchema } from "@/lib/schemas";
import { z } from "zod";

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
};

export async function createPlant(
  prevState: PlantState,
  formData: FormData
): Promise<PlantState> {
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

  addPlant({
    ...result.data,
    userId: "1",
  });

  revalidatePath("/mes-plantes");
  revalidatePath("/dashboard");

  return { ok: true };
}
import { db } from "./db";
import type { Plant } from "@/app/generated/prisma/client";

export type { Plant };

export async function addPlant(
  plant: Pick<
    Plant,
    "name" | "specie" | "description" | "location" |
    "wateringFrequency" | "userId"
  >
) {
  return db.plant.create({
    data: plant,
  });
}
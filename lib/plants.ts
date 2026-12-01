import { plants } from "./data";

export type Plant = (typeof plants)[number];

export function addPlant(plant: Omit<Plant, "id">) {
  plants.push({
    ...plant,
    id: crypto.randomUUID(),
  });
}
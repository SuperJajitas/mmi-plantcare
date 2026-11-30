import { plants, careLogs, users, tips } from "./data";

export async function getPlants() {
  return plants;
}

export async function getPlantById(id: string) {
  return plants.find((plant) => plant.id === id);
}

export async function getCareLogs() {
  return careLogs;
}

export async function getUsers() {
  return users;
}

export async function getTips() {
  return tips;
}
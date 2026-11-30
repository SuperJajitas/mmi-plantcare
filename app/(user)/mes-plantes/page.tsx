import Link from "next/link";
import { getPlants } from "@/lib/queries";

export default async function PlantsPage() {
  const plants = await getPlants();

  return (
    <main>
      <h1>Mes plantes</h1>

      <ul>
        {plants.map((plant) => (
          <li key={plant.id}>
            <Link href={`/mes-plantes/${plant.id}`}>
              {plant.name} - {plant.species}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
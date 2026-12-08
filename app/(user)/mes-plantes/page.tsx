import Link from "next/link";
import { Suspense } from "react";
import { getPlants } from "@/lib/data";

export default function PlantsPage() {
  return (
    <main>
      <h1>Mes plantes</h1>

      <Link href="/mes-plantes/nouvelle">
        Ajouter une plante
      </Link>

      <Suspense fallback={<p>Chargement des plantes...</p>}>
        <PlantsList />
      </Suspense>
    </main>
  );
}

async function PlantsList() {
  const plants = await getPlants();

  if (plants.length === 0) {
    return <p>Vous ne possédez aucune plante.</p>;
  }

  return (
    <ul>
      {plants.map((plant) => (
        <li key={plant.id}>
          <Link href={`/mes-plantes/${plant.id}`}>
            {plant.name} - {plant.specie}
          </Link>
        </li>
      ))}
    </ul>
  );
}
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPlantById } from "@/lib/queries";

export default async function PlantDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const plant = await getPlantById(id);

  if (!plant) {
    notFound();
  }

  return (
    <main>
      <h1>{plant.name}</h1>

      <p>Espèce : {plant.species}</p>
      <p>Description : {plant.description}</p>
      <p>Emplacement : {plant.location}</p>
      <p>Arrosage : tous les {plant.wateringFrequency} jours</p>

      <Link href="/mes-plantes">
        Retour à mes plantes
      </Link>
    </main>
  );
}
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getPlantById } from "@/lib/data";
import DeletePlantButton from "@/components/DeletePlantButton";

export default function PlantDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<p>Chargement de la plante...</p>}>
      <PlantDetail params={params} />
    </Suspense>
  );
}

async function PlantDetail({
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

      <p>Espèce : {plant.specie}</p>
      <p>Description : {plant.description}</p>
      <p>Emplacement : {plant.location}</p>
      <p>Arrosage : tous les {plant.wateringFrequency} jours</p>

      <p>
        Dernier arrosage :{" "}
        {plant.lastWateredAt
          ? plant.lastWateredAt.toLocaleDateString("fr-FR")
          : "Non renseigné"}
      </p>

      <Link href={`/mes-plantes/${plant.id}/modifier`}>
        Modifier la plante
      </Link>

      <DeletePlantButton id={plant.id} />

      <br />

      <Link href="/mes-plantes">
        Retour à mes plantes
      </Link>
    </main>
  );
}
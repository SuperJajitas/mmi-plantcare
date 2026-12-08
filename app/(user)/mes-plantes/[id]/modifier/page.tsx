import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getPlantById } from "@/lib/data";
import { updatePlant } from "@/app/actions/plants";
import PlantForm from "@/components/PlantForm";

export default function ModifierPlantePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<p>Chargement...</p>}>
      <EditPlant params={params} />
    </Suspense>
  );
}

async function EditPlant({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const plant = await getPlantById(id);

  if (!plant) {
    notFound();
  }

  const updatePlantAction = updatePlant.bind(null, plant.id);

  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold">
        Modifier {plant.name}
      </h1>

      <PlantForm
        action={updatePlantAction}
        initialValues={{
          name: plant.name,
          species: plant.specie,
          description: plant.description,
          location: plant.location,
          wateringFrequency: String(plant.wateringFrequency),
        }}
        submitLabel="Enregistrer les modifications"
        successMessage="Votre plante a bien été modifiée !"
      />

      <Link
        href={`/mes-plantes/${plant.id}`}
        className="underline"
      >
        Retour à la plante
      </Link>
    </section>
  );
}
import Link from "next/link";
import { Suspense } from "react";
import PlantForm from "@/components/PlantForm";
import { createPlant } from "@/app/actions/plants";
import { requireUser } from "@/lib/session";

export default function NouvellePlantePage() {
  return (
    <Suspense fallback={<p>Chargement...</p>}>
      <NouvellePlanteContent />
    </Suspense>
  );
}

async function NouvellePlanteContent() {
  await requireUser();

  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold">
        Ajouter une plante
      </h1>

      <PlantForm
        action={createPlant}
        submitLabel="Ajouter la plante"
        successMessage="Votre plante a bien été ajoutée !"
      />

      <Link href="/mes-plantes" className="underline">
        Retour à mes plantes
      </Link>
    </section>
  );
}
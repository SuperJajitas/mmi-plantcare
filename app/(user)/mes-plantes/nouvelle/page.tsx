"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { createPlant, type PlantState } from "@/app/actions/plants";
import Link from "next/link";

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded bg-green-600 px-4 py-2 text-white disabled:opacity-50"
    >
      {pending ? "Envoi…" : "Ajouter la plante"}
    </button>
  );
}

export default function NouvellePlantePage() {
  const [state, formAction] = useActionState<PlantState, FormData>(
    createPlant,
    {}
  );

  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold">
        Ajouter une plante
      </h1>

      <form action={formAction} className="space-y-4">

        <div>
          <label htmlFor="name">Nom de la plante</label>
          <input
            id="name"
            name="name"
            type="text"
            required
            defaultValue={state.values?.name ?? ""}
            className="block w-full rounded border p-2"
          />

          {state.errors?.name?.map((error) => (
            <p key={error} className="text-sm text-red-500">
              {error}
            </p>
          ))}
        </div>

        <div>
          <label htmlFor="species">Espèce</label>
          <input
            id="species"
            name="species"
            type="text"
            required
            defaultValue={state.values?.species ?? ""}
            className="block w-full rounded border p-2"
          />

          {state.errors?.species?.map((error) => (
            <p key={error} className="text-sm text-red-500">
              {error}
            </p>
          ))}
        </div>

        <div>
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            required
            defaultValue={state.values?.description ?? ""}
            className="block w-full rounded border p-2"
          />

          {state.errors?.description?.map((error) => (
            <p key={error} className="text-sm text-red-500">
              {error}
            </p>
          ))}
        </div>

        <div>
          <label htmlFor="location">Emplacement</label>
          <input
            id="location"
            name="location"
            type="text"
            required
            defaultValue={state.values?.location ?? ""}
            className="block w-full rounded border p-2"
          />

          {state.errors?.location?.map((error) => (
            <p key={error} className="text-sm text-red-500">
              {error}
            </p>
          ))}
        </div>

        <div>
          <label htmlFor="wateringFrequency">
            Fréquence d'arrosage (en jours)
          </label>
          <input
            id="wateringFrequency"
            name="wateringFrequency"
            type="number"
            min={1}
            max={365}
            required
            defaultValue={state.values?.wateringFrequency ?? ""}
            className="block w-full rounded border p-2"
          />

          {state.errors?.wateringFrequency?.map((error) => (
            <p key={error} className="text-sm text-red-500">
              {error}
            </p>
          ))}
        </div>

        <SubmitButton />

        {state.ok && (
          <p className="text-green-600">
            Votre plante a bien été ajoutée !
          </p>
        )}
      </form>

      <Link href="/mes-plantes" className="underline">
        Retour à mes plantes
      </Link>
    </section>
  );
}
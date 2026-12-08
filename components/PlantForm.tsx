"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import type { PlantState } from "@/app/actions/plants";

type PlantFormProps = {
  action: (
    state: PlantState,
    formData: FormData
  ) => Promise<PlantState>;
  initialValues?: PlantState["values"];
  submitLabel: string;
  successMessage: string;
};

function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded bg-green-600 px-4 py-2 text-white disabled:opacity-50"
    >
      {pending ? "Envoi…" : label}
    </button>
  );
}

export default function PlantForm({
  action,
  initialValues,
  submitLabel,
  successMessage,
}: PlantFormProps) {
  const [state, formAction] = useActionState<PlantState, FormData>(
    action,
    { values: initialValues }
  );

  const values = state.values ?? initialValues;

  return (
    <form action={formAction} className="space-y-4">

      <div>
        <label htmlFor="name">Nom de la plante</label>
        <input
          id="name"
          name="name"
          type="text"
          required
          defaultValue={values?.name ?? ""}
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
          defaultValue={values?.species ?? ""}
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
          defaultValue={values?.description ?? ""}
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
          defaultValue={values?.location ?? ""}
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
          defaultValue={values?.wateringFrequency ?? ""}
          className="block w-full rounded border p-2"
        />

        {state.errors?.wateringFrequency?.map((error) => (
          <p key={error} className="text-sm text-red-500">
            {error}
          </p>
        ))}
      </div>

      <SubmitButton label={submitLabel} />

      {state.message && (
        <p className="text-sm text-red-500">
            {state.message}
        </p>
)}

      {state.ok && (
        <p className="text-green-600">
          {successMessage}
        </p>
      )}
    </form>
  );
}
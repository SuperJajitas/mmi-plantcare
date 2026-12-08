"use client";

import { deletePlant } from "@/app/actions/plants";
import { useFormStatus } from "react-dom";

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded bg-red-600 px-4 py-2 text-white disabled:opacity-50"
    >
      {pending ? "Suppression..." : "Supprimer la plante"}
    </button>
  );
}

export default function DeletePlantButton({ id }: { id: number }) {
  const deletePlantAction = deletePlant.bind(null, id);

  return (
    <form
      action={deletePlantAction}
      onSubmit={(event) => {
        if (!window.confirm("Voulez-vous vraiment supprimer cette plante ?")) {
          event.preventDefault();
        }
      }}
    >
      <SubmitButton />
    </form>
  );
}
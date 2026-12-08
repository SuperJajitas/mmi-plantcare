import Link from "next/link";
import { Suspense } from "react";
import { getCareLogs } from "@/lib/data";

const careTypeLabels = {
  WATERING: "Arrosage",
  FERTILIZING: "Fertilisation",
  REPOTTING: "Rempotage",
  MISTING: "Brumisation",
  TREATMENT: "Traitement",
  OTHER: "Autre",
};

export default function HistoryPage() {
  return (
    <main>
      <h1>Historique des entretiens</h1>

      <Suspense fallback={<p>Chargement de l'historique...</p>}>
        <CareLogList />
      </Suspense>
    </main>
  );
}

async function CareLogList() {
  const careLogs = await getCareLogs();

  if (careLogs.length === 0) {
    return <p>Aucun entretien enregistré pour le moment.</p>;
  }

  return (
    <div className="space-y-4">
      {careLogs.map((log) => (
        <article key={log.id} className="card">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2>{careTypeLabels[log.type]}</h2>

            <span className="text-sm text-muted">
              {log.date.toLocaleDateString("fr-FR")}
            </span>
          </div>

          <p>
            Plante :{" "}
            <Link href={`/mes-plantes/${log.plant.id}`}>
              {log.plant.name}
            </Link>
          </p>

          <p>{log.description}</p>
        </article>
      ))}
    </div>
  );
}
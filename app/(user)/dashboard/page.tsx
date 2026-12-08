import Link from "next/link";
import { Suspense } from "react";
import { getDashboardStats } from "@/lib/data";

export default function DashboardPage() {
  return (
    <main>
      <h1>Tableau de bord</h1>

      <Suspense fallback={<p>Chargement du tableau de bord...</p>}>
        <DashboardStats />
      </Suspense>
    </main>
  );
}

async function DashboardStats() {
  const { plantCount, careLogCount } = await getDashboardStats();

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <section className="card">
        <h2>Mes plantes</h2>

        <p className="text-4xl font-bold text-primary">
          {plantCount}
        </p>

        <p className="text-muted">
          Plantes dans ma collection
        </p>

        <Link href="/mes-plantes" className="btn">
          Voir mes plantes
        </Link>
      </section>

      <section className="card">
        <h2>Mes entretiens</h2>

        <p className="text-4xl font-bold text-primary">
          {careLogCount}
        </p>

        <p className="text-muted">
          Entretiens réalisés
        </p>

        <Link href="/historique" className="btn">
          Voir mon historique
        </Link>
      </section>
    </div>
  );
}
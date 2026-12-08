import Link from "next/link";
import { Suspense } from "react";
import { getAdminStats } from "@/lib/data";

export default function AdminPage() {
  return (
    <main>
      <h1>Administration</h1>

      <Suspense fallback={<p>Chargement des statistiques...</p>}>
        <AdminStats />
      </Suspense>
    </main>
  );
}

async function AdminStats() {
  const { userCount, plantCount, careLogCount } =
    await getAdminStats();

  return (
    <div className="grid gap-6 md:grid-cols-3">
      <section className="card">
        <h2>Utilisateurs</h2>

        <p className="text-4xl font-bold text-primary">
          {userCount}
        </p>

        <p className="text-muted">
          Utilisateurs inscrits
        </p>

        <Link
          href="/administration/utilisateurs"
          className="btn"
        >
          Gérer les utilisateurs
        </Link>
      </section>

      <section className="card">
        <h2>Plantes</h2>

        <p className="text-4xl font-bold text-primary">
          {plantCount}
        </p>

        <p className="text-muted">
          Plantes enregistrées
        </p>
      </section>

      <section className="card">
        <h2>Entretiens</h2>

        <p className="text-4xl font-bold text-primary">
          {careLogCount}
        </p>

        <p className="text-muted">
          Entretiens enregistrés
        </p>
      </section>
    </div>
  );
}
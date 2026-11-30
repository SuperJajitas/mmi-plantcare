import Link from "next/link";
import { getPlants, getCareLogs } from "@/lib/queries";

export default async function DashboardPage() {
  const [plants, careLogs] = await Promise.all([
    getPlants(),
    getCareLogs(),
  ]);

  return (
    <main>
      <h1>Tableau de bord</h1>

      <section>
        <h2>Mes plantes</h2>
        <p>Nombre de plantes : {plants.length}</p>
        <Link href="/mes-plantes">Voir mes plantes</Link>
      </section>

      <section>
        <h2>Mes entretiens</h2>
        <p>Nombre d'entretiens : {careLogs.length}</p>
        <Link href="/historique">Voir mon historique</Link>
      </section>
    </main>
  );
}
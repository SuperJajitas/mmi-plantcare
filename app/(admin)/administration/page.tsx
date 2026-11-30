import Link from "next/link";
import { getUsers, getPlants, getCareLogs } from "@/lib/queries";

export default async function AdminPage() {
  const [users, plants, careLogs] = await Promise.all([
    getUsers(),
    getPlants(),
    getCareLogs(),
  ]);

  return (
    <main>
      <h1>Administration</h1>

      <section>
        <h2>Utilisateurs</h2>
        <p>Nombre d'utilisateurs : {users.length}</p>
        <Link href="/administration/utilisateurs">
          Gérer les utilisateurs
        </Link>
      </section>

      <section>
        <h2>Plantes</h2>
        <p>Nombre de plantes : {plants.length}</p>
      </section>

      <section>
        <h2>Entretiens</h2>
        <p>Nombre d'entretiens : {careLogs.length}</p>
      </section>
    </main>
  );
}
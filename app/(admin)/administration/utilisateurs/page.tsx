import Link from "next/link";
import { Suspense } from "react";
import { getUsers } from "@/lib/data";

export default function UsersPage() {
  return (
    <main>
      <h1>Gestion des utilisateurs</h1>

      <Suspense fallback={<p>Chargement des utilisateurs...</p>}>
        <UsersList />
      </Suspense>

      <Link
        href="/administration"
        className="btn btn-secondary mt-6"
      >
        Retour à l'administration
      </Link>
    </main>
  );
}

async function UsersList() {
  const users = await getUsers();

  if (users.length === 0) {
    return <p>Aucun utilisateur enregistré.</p>;
  }

  return (
    <div className="card overflow-x-auto">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nom</th>
            <th>Adresse e-mail</th>
            <th>Rôle</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>
                <span
                  className={`rounded-full px-3 py-1 text-sm ${
                    user.role === "ADMIN"
                      ? "bg-amber-900 text-amber-200"
                      : "bg-green-900 text-green-200"
                  }`}
                >
                  {user.role === "ADMIN"
                    ? "Administrateur"
                    : "Utilisateur"}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
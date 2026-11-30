import { getUsers } from "@/lib/queries";

export default async function UsersPage() {
  const users = await getUsers();

  return (
    <main>
      <h1>Gestion des utilisateurs</h1>

      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name} - {user.email} - {user.role}
          </li>
        ))}
      </ul>
    </main>
  );
}
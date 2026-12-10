import Link from "next/link";
import { getSession } from "@/lib/session";
import { SignOutButton } from "@/components/SignOutButton";

export async function UserMenu() {
  const session = await getSession();

  if (!session) {
    return (
      <div>
        <Link href="/connexion">Se connecter</Link>
        {" | "}
        <Link href="/inscription">S'inscrire</Link>
      </div>
    );
  }

  return (
    <div>
      <p>Bonjour {session.user.name}</p>

      <Link href="/dashboard">Mon espace</Link>
      {" | "}
      <Link href="/mes-plantes">Mes plantes</Link>
      {" | "}
      <Link href="/historique">Historique</Link>

      {session.user.role === "ADMIN" && (
        <>
          {" | "}
          <Link href="/administration">Administration</Link>
        </>
      )}

      <SignOutButton />
    </div>
  );
}
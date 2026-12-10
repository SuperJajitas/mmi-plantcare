import Link from "next/link";
import { SignInForm } from "@/components/SignInForm";

export default function ConnexionPage() {
  return (
    <main>
      <h1>Connexion</h1>

      <SignInForm />

      <p>
        Pas encore de compte ?{" "}
        <Link href="/inscription">S'inscrire</Link>
      </p>
    </main>
  );
}
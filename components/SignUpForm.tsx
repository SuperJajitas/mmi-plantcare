"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export function SignUpForm() {
  const [error, setError] = useState("");
  const router = useRouter();

  async function handleSubmit(formData: FormData) {
    setError("");

    const { error } = await authClient.signUp.email({
      name: String(formData.get("name")),
      email: String(formData.get("email")),
      password: String(formData.get("password")),
    });

    if (error) {
      setError(error.message ?? "Inscription impossible.");
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  return (
    <form action={handleSubmit}>
      <div>
        <label htmlFor="name">Nom</label>
        <input id="name" name="name" type="text" required />
      </div>

      <div>
        <label htmlFor="email">Adresse e-mail</label>
        <input id="email" name="email" type="email" required />
      </div>

      <div>
        <label htmlFor="password">Mot de passe</label>
        <input
          id="password"
          name="password"
          type="password"
          minLength={8}
          required
        />
      </div>

      {error && <p role="alert">{error}</p>}

      <button type="submit">S'inscrire</button>
    </form>
  );
}
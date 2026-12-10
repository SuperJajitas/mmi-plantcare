import "server-only";
import { headers } from "next/headers";
import { redirect, notFound } from "next/navigation";
import { auth } from "@/lib/auth";

export async function getSession() {
  return auth.api.getSession({
    headers: await headers(),
  });
}

export async function requireUser() {
  const session = await getSession();

  if (!session) {
    redirect("/connexion");
  }

  return session;
}

export async function requireAdmin() {
  const session = await getSession();

  if (!session || session.user.role !== "ADMIN") {
    throw new Error("Accès interdit");
  }

  return session;
}

export async function requireAdminPage() {
  const session = await requireUser();

  if (session.user.role !== "ADMIN") {
    notFound();
  }

  return session;
}
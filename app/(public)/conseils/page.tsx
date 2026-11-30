import { getTips } from "@/lib/queries";

export default async function TipsPage() {
  const tips = await getTips();

  return (
    <main>
      <h1>Conseils d'entretien</h1>

      {tips.map((tip) => (
        <article key={tip.id}>
          <h2>{tip.title}</h2>
          <p>{tip.description}</p>
        </article>
      ))}
    </main>
  );
}
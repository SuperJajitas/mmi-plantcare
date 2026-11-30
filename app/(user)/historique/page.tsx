import { getCareLogs } from "@/lib/queries";

export default async function HistoryPage() {
  const careLogs = await getCareLogs();

  return (
    <main>
      <h1>Historique des entretiens</h1>

      <ul>
        {careLogs.map((log) => (
          <li key={log.id}>
            {log.date} - {log.description}
          </li>
        ))}
      </ul>
    </main>
  );
}
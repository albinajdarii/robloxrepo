import { rankGames } from '../../data/games.js';

// Rebuild alongside the finder so people can reproduce all 288 combinations.
export function GET() {
  const rows = [
    ['Group', 'Duration', 'Mood', 'Device', 'First', 'Score 1', 'Second', 'Score 2', 'Third', 'Score 3'],
  ];
  for (const group of ['solo', 'duo', 'small', 'large'])
    for (const time of ['short', 'medium', 'long'])
      for (const mood of ['explore', 'team', 'compete', 'creative', 'relaxed', 'challenge'])
        for (const device of ['mixed', 'phone', 'computer', 'controller']) {
          const picks = rankGames({ group, time, mood, device });
          rows.push([group, time, mood, device, ...picks.flatMap((g) => [g.name, String(g.score)])]);
        }
  const csv = rows
    .map((row) => row.map((value) => '"' + value.replaceAll('"', '""') + '"').join(','))
    .join('\r\n');
  return new Response(csv, { headers: { 'Content-Type': 'text/csv; charset=utf-8' } });
}

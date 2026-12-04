import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';

type TeamSummary = { name: string; members?: unknown[] };

const loadTeams = () => getJson<{ teams: TeamSummary[] }>('/api/teams').then(({ teams }) => teams);

export default function Teams() {
  return (
    <CapabilityCard<TeamSummary>
      title="Teams"
      description="Manage teams and members."
      load={loadTeams}
      emptyMessage="No teams yet."
      renderItem={(team) => <><strong>{team.name}</strong> — {team.members?.length ?? 0} members</>}
    />
  );
}

import { CapabilityCard } from './CapabilityCard.js';

type TeamSummary = { name: string; members?: unknown[] };

export default function Teams() {
  return (
    <CapabilityCard<TeamSummary>
      title="Teams"
      description="Manage teams and members."
      endpoint="/api/teams"
      responseKey="teams"
      emptyMessage="No teams yet."
      renderItem={(team) => <><strong>{team.name}</strong> — {team.members?.length ?? 0} members</>}
    />
  );
}

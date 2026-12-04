import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';

type ActivitySummary = { type: string; minutes: number; points: number };

const loadActivities = () => getJson<{ activities: ActivitySummary[] }>('/api/activities').then(({ activities }) => activities);

export default function Activities() {
  return (
    <CapabilityCard<ActivitySummary>
      title="Activities"
      description="Track student activity minutes and points."
      load={loadActivities}
      emptyMessage="No activities yet."
      renderItem={(activity) => <><strong>{activity.type}</strong>: {activity.minutes} minutes, {activity.points} points</>}
    />
  );
}

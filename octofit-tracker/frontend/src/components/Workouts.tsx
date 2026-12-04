import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';

type WorkoutSuggestion = { title: string; focus?: string; reason?: string };

const loadWorkoutSuggestions = () => getJson<{ suggestions: WorkoutSuggestion[] }>('/api/workouts/suggestions/mona@example.com').then(({ suggestions }) => suggestions);

export default function Workouts() {
  return (
    <CapabilityCard<WorkoutSuggestion>
      title="Workout suggestions"
      description="Recommend workouts from activity patterns."
      load={loadWorkoutSuggestions}
      emptyMessage="No workout suggestions yet."
      renderItem={(workout) => <><strong>{workout.title}</strong>{workout.focus ? ` — ${workout.focus}` : ''}{workout.reason ? `: ${workout.reason}` : ''}</>}
    />
  );
}

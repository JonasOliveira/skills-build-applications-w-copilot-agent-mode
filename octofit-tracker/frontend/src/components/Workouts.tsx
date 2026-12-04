import { CapabilityCard } from './CapabilityCard.js';

type WorkoutSuggestion = { title: string; focus?: string; reason?: string };

export default function Workouts() {
  return (
    <CapabilityCard<WorkoutSuggestion>
      title="Workout suggestions"
      description="Recommend workouts from activity patterns."
      endpoint="/api/workouts/suggestions/mona@example.com"
      responseKey="suggestions"
      emptyMessage="No workout suggestions yet."
      renderItem={(workout) => <><strong>{workout.title}</strong>{workout.focus ? ` — ${workout.focus}` : ''}{workout.reason ? `: ${workout.reason}` : ''}</>}
    />
  );
}

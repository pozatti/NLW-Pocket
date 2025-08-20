import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Plus } from 'lucide-react';
import { createGoalCompleted } from '../http/create-goal-completed';
import { getPendingGoals } from '../http/get-pending-goals';
import { OutlineButton } from './ui/outline-button';

export function PendingGoals() {
  const queryClient = useQueryClient();

  const { data } = useQuery({
    queryKey: ['pending-goals'],
    queryFn: getPendingGoals,
    staleTime: 1000 * 30, //60 segundos
  });

  if (!data) {
    return null;
  }

  async function handleCompletedGoal(goalId: string) {
    await createGoalCompleted(goalId);

    queryClient.invalidateQueries({ queryKey: ['summary'] });
    queryClient.invalidateQueries({ queryKey: ['pending-goals'] });
  }

  return (
    <div className="flex flex-wrap gap-3">
      {data.map((goal) => {
        return (
          <OutlineButton
            disabled={goal.completionCount >= goal.desiredWeeklyFrequency}
            key={goal.id}
            onClick={() => handleCompletedGoal(goal.id)}
          >
            <Plus className="size-4 text-zinc-600" />
            {goal.title}
          </OutlineButton>
        );
      })}
    </div>
  );
}

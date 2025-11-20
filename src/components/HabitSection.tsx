import { Habit, DailyLog, HabitCategory } from '../lib/supabase';
import HabitCard from './HabitCard';

type Props = {
  title: string;
  timeSlot: string;
  habits: Habit[];
  logs: DailyLog[];
  categories: HabitCategory[];
  bgColor: string;
  onUpdateLog: (habitId: string, value: number) => void;
};

export default function HabitSection({
  title,
  habits,
  logs,
  categories,
  bgColor,
  onUpdateLog
}: Props) {
  const getCategoryColor = (categoryId: string) => {
    return categories.find(c => c.id === categoryId)?.color || '#3b82f6';
  };

  return (
    <div className={`${bgColor} rounded-xl p-6`}>
      <h2 className="text-xl font-bold text-gray-800 mb-4">{title}</h2>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {habits.length === 0 ? (
          <p className="text-gray-500 col-span-full text-center py-4">
            No habits added for this time slot yet
          </p>
        ) : (
          habits.map(habit => {
            const log = logs.find(l => l.habit_id === habit.id);
            return (
              <div key={habit.id} style={{ borderLeftWidth: '4px', borderLeftColor: getCategoryColor(habit.category_id) }}>
                <HabitCard
                  habit={habit}
                  log={log || null}
                  onUpdateLog={onUpdateLog}
                />
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

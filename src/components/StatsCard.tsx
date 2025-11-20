import { TrendingUp, Target, Flame } from 'lucide-react';
import { DailyLog, Habit } from '../lib/supabase';

type Props = {
  habits: Habit[];
  logs: DailyLog[];
};

export default function StatsCard({ habits, logs }: Props) {
  const totalHabits = habits.length;
  const completedHabits = habits.filter(habit => {
    const log = logs.find(l => l.habit_id === habit.id);
    return log && log.completed_value >= habit.target_value;
  }).length;

  const completionRate = totalHabits > 0 ? Math.round((completedHabits / totalHabits) * 100) : 0;

  const stats = [
    {
      icon: Target,
      label: 'Habits Completed',
      value: `${completedHabits}/${totalHabits}`,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      icon: TrendingUp,
      label: 'Completion Rate',
      value: `${completionRate}%`,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      icon: Flame,
      label: 'Daily Streak',
      value: '1 day',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    }
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Today's Progress</h2>
      <div className="grid gap-4">
        {stats.map((stat, index) => (
          <div key={index} className={`${stat.bgColor} rounded-lg p-4`}>
            <div className="flex items-center gap-3">
              <div className={`${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-gray-600">{stat.label}</p>
                <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

import { useState } from 'react';
import { Check, Plus, Minus } from 'lucide-react';
import { Habit, DailyLog } from '../lib/supabase';

type Props = {
  habit: Habit;
  log: DailyLog | null;
  onUpdateLog: (habitId: string, value: number) => void;
};

export default function HabitCard({ habit, log, onUpdateLog }: Props) {
  const [isUpdating, setIsUpdating] = useState(false);
  const currentValue = log?.completed_value || 0;
  const progress = Math.min((currentValue / habit.target_value) * 100, 100);

  const handleIncrement = async () => {
    setIsUpdating(true);
    await onUpdateLog(habit.id, Math.min(currentValue + 1, habit.target_value));
    setIsUpdating(false);
  };

  const handleDecrement = async () => {
    setIsUpdating(true);
    await onUpdateLog(habit.id, Math.max(currentValue - 1, 0));
    setIsUpdating(false);
  };

  const isComplete = currentValue >= habit.target_value;

  return (
    <div className={`bg-white rounded-lg border-2 p-4 transition-all ${
      isComplete ? 'border-green-500 bg-green-50' : 'border-gray-200'
    }`}>
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-800">{habit.name}</h3>
          {habit.description && (
            <p className="text-sm text-gray-600 mt-1">{habit.description}</p>
          )}
        </div>
        {isComplete && (
          <div className="bg-green-500 rounded-full p-1">
            <Check className="w-4 h-4 text-white" />
          </div>
        )}
      </div>

      <div className="mb-3">
        <div className="flex justify-between text-sm text-gray-600 mb-1">
          <span>Progress</span>
          <span className="font-semibold">
            {currentValue} / {habit.target_value} {habit.unit}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className={`h-2 rounded-full transition-all ${
              isComplete ? 'bg-green-500' : 'bg-blue-500'
            }`}
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="flex gap-2">
        <button
          onClick={handleDecrement}
          disabled={isUpdating || currentValue === 0}
          className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Minus className="w-4 h-4" />
        </button>
        <button
          onClick={handleIncrement}
          disabled={isUpdating || currentValue >= habit.target_value}
          className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

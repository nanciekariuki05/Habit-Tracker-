import { LogOut, Calendar } from 'lucide-react';
import { supabase } from '../lib/supabase';

type Props = {
  currentDate: Date;
  onDateChange: (date: Date) => void;
};

export default function DashboardHeader({ currentDate, onDateChange }: Props) {
  const handleSignOut = async () => {
    await supabase.auth.signOut();
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const changeDay = (delta: number) => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() + delta);
    onDateChange(newDate);
  };

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Personal Growth</h1>
          <div className="flex items-center gap-3 mt-1">
            <Calendar className="w-4 h-4 text-gray-500" />
            <div className="flex items-center gap-2">
              <button
                onClick={() => changeDay(-1)}
                className="text-gray-600 hover:text-gray-800 px-2 py-1 rounded hover:bg-gray-100"
              >
                ←
              </button>
              <p className="text-sm text-gray-600">{formatDate(currentDate)}</p>
              <button
                onClick={() => changeDay(1)}
                className="text-gray-600 hover:text-gray-800 px-2 py-1 rounded hover:bg-gray-100"
              >
                →
              </button>
              {currentDate.toDateString() !== new Date().toDateString() && (
                <button
                  onClick={() => onDateChange(new Date())}
                  className="ml-2 text-xs text-blue-600 hover:text-blue-700 px-2 py-1 rounded bg-blue-50"
                >
                  Today
                </button>
              )}
            </div>
          </div>
        </div>
        <button
          onClick={handleSignOut}
          className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition"
        >
          <LogOut className="w-5 h-5" />
          Sign Out
        </button>
      </div>
    </header>
  );
}

import { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import { supabase, Habit, DailyLog, HabitCategory } from '../lib/supabase';
import DashboardHeader from './DashboardHeader';
import TimelineView from './TimelineView';
import StatsCard from './StatsCard';
import HabitSection from './HabitSection';
import AddHabitModal from './AddHabitModal';

export default function Dashboard() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [habits, setHabits] = useState<Habit[]>([]);
  const [logs, setLogs] = useState<DailyLog[]>([]);
  const [categories, setCategories] = useState<HabitCategory[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, [currentDate]);

  const loadData = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const [habitsRes, logsRes, categoriesRes] = await Promise.all([
        supabase
          .from('habits')
          .select('*')
          .eq('user_id', user.id)
          .eq('is_active', true)
          .order('created_at'),
        supabase
          .from('daily_logs')
          .select('*')
          .eq('user_id', user.id)
          .eq('log_date', currentDate.toISOString().split('T')[0]),
        supabase.from('habit_categories').select('*')
      ]);

      if (habitsRes.data) setHabits(habitsRes.data);
      if (logsRes.data) setLogs(logsRes.data);
      if (categoriesRes.data) setCategories(categoriesRes.data);
    } catch (err) {
      console.error('Error loading data:', err);
    } finally {
      setLoading(false);
    }
  };

  const updateLog = async (habitId: string, value: number) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const logDate = currentDate.toISOString().split('T')[0];
      const existingLog = logs.find(l => l.habit_id === habitId);

      if (existingLog) {
        await supabase
          .from('daily_logs')
          .update({ completed_value: value, completed_at: new Date().toISOString() })
          .eq('id', existingLog.id);
      } else {
        await supabase.from('daily_logs').insert({
          user_id: user.id,
          habit_id: habitId,
          log_date: logDate,
          completed_value: value
        });
      }

      await loadData();
    } catch (err) {
      console.error('Error updating log:', err);
    }
  };

  const morningHabits = habits.filter(h => h.time_slot === 'morning');
  const workHabits = habits.filter(h => h.time_slot === 'work');
  const eveningHabits = habits.filter(h => h.time_slot === 'evening');

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-600">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader currentDate={currentDate} onDateChange={setCurrentDate} />

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-4 gap-6 mb-8">
          <div className="lg:col-span-3 space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-800">Your Daily Program</h2>
              <button
                onClick={() => setShowAddModal(true)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                <Plus className="w-5 h-5" />
                Add Habit
              </button>
            </div>

            <HabitSection
              title="Morning Routine (Before Work)"
              timeSlot="morning"
              habits={morningHabits}
              logs={logs}
              categories={categories}
              bgColor="bg-orange-50"
              onUpdateLog={updateLog}
            />

            <HabitSection
              title="During Work"
              timeSlot="work"
              habits={workHabits}
              logs={logs}
              categories={categories}
              bgColor="bg-blue-50"
              onUpdateLog={updateLog}
            />

            <HabitSection
              title="Evening (After Classes)"
              timeSlot="evening"
              habits={eveningHabits}
              logs={logs}
              categories={categories}
              bgColor="bg-teal-50"
              onUpdateLog={updateLog}
            />
          </div>

          <div className="space-y-6">
            <StatsCard habits={habits} logs={logs} />
            <TimelineView />
          </div>
        </div>
      </main>

      {showAddModal && (
        <AddHabitModal
          categories={categories}
          onClose={() => setShowAddModal(false)}
          onAdd={loadData}
        />
      )}
    </div>
  );
}

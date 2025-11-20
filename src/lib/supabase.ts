import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type HabitCategory = {
  id: string;
  name: string;
  icon: string;
  color: string;
  created_at: string;
};

export type Habit = {
  id: string;
  user_id: string;
  category_id: string;
  name: string;
  description: string;
  target_value: number;
  unit: string;
  time_slot: string;
  is_active: boolean;
  created_at: string;
};

export type DailyLog = {
  id: string;
  user_id: string;
  habit_id: string;
  log_date: string;
  completed_value: number;
  notes: string;
  completed_at: string;
  created_at: string;
};

export type UserSchedule = {
  id: string;
  user_id: string;
  work_end_time: string;
  class_start_time: string;
  class_end_time: string;
  updated_at: string;
};

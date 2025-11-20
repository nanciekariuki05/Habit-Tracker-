/*
  # Personal Development & Habit Tracker Schema

  1. New Tables
    - `habit_categories`
      - `id` (uuid, primary key)
      - `name` (text) - Category name (Health, Career, Learning, etc.)
      - `icon` (text) - Icon name for UI
      - `color` (text) - Color code for category
      - `created_at` (timestamp)
    
    - `habits`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references auth.users)
      - `category_id` (uuid, references habit_categories)
      - `name` (text) - Habit name
      - `description` (text) - Habit details
      - `target_value` (integer) - Daily target (e.g., 8 glasses of water)
      - `unit` (text) - Unit of measurement
      - `time_slot` (text) - morning, work, evening, after_class
      - `is_active` (boolean) - Whether habit is currently being tracked
      - `created_at` (timestamp)
    
    - `daily_logs`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references auth.users)
      - `habit_id` (uuid, references habits)
      - `log_date` (date) - Date of the log
      - `completed_value` (integer) - Amount completed
      - `notes` (text) - Optional notes
      - `completed_at` (timestamp)
      - `created_at` (timestamp)
    
    - `user_schedule`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references auth.users)
      - `work_end_time` (text) - Work end time
      - `class_start_time` (text) - Class start time
      - `class_end_time` (text) - Class end time
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated users to manage their own data
*/

CREATE TABLE IF NOT EXISTS habit_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  icon text NOT NULL,
  color text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE habit_categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view categories"
  ON habit_categories FOR SELECT
  TO authenticated
  USING (true);

CREATE TABLE IF NOT EXISTS habits (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users NOT NULL,
  category_id uuid REFERENCES habit_categories NOT NULL,
  name text NOT NULL,
  description text DEFAULT '',
  target_value integer DEFAULT 1,
  unit text DEFAULT 'times',
  time_slot text DEFAULT 'morning',
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE habits ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own habits"
  ON habits FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own habits"
  ON habits FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own habits"
  ON habits FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own habits"
  ON habits FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE TABLE IF NOT EXISTS daily_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users NOT NULL,
  habit_id uuid REFERENCES habits NOT NULL,
  log_date date NOT NULL,
  completed_value integer DEFAULT 0,
  notes text DEFAULT '',
  completed_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now(),
  UNIQUE(habit_id, log_date)
);

ALTER TABLE daily_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own logs"
  ON daily_logs FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own logs"
  ON daily_logs FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own logs"
  ON daily_logs FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own logs"
  ON daily_logs FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE TABLE IF NOT EXISTS user_schedule (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users NOT NULL UNIQUE,
  work_end_time text DEFAULT '17:00',
  class_start_time text DEFAULT '17:30',
  class_end_time text DEFAULT '21:00',
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE user_schedule ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own schedule"
  ON user_schedule FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own schedule"
  ON user_schedule FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own schedule"
  ON user_schedule FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

INSERT INTO habit_categories (name, icon, color) VALUES
  ('Health', 'heart', '#10b981'),
  ('Nutrition', 'apple', '#f59e0b'),
  ('Career', 'briefcase', '#3b82f6'),
  ('Learning', 'book-open', '#8b5cf6'),
  ('Mindfulness', 'brain', '#ec4899')
ON CONFLICT DO NOTHING;
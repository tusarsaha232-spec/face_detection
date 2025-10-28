import { supabase } from './supabase';

export async function setupDatabase() {
  try {
    await supabase
      .from('profiles')
      .select('id')
      .limit(1);

    console.log('Database tables exist');
    return true;
  } catch (error: any) {
    if (error.message?.includes('relation') || error.code === '42P01') {
      console.error('Database tables not found. Please run the migration script.');
      console.log('Migration SQL needed:');
      console.log(getMigrationSQL());
      return false;
    }
    console.error('Database setup error:', error);
    return false;
  }
}

export function getMigrationSQL() {
  return `
-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users ON DELETE CASCADE,
  email text NOT NULL,
  full_name text,
  is_admin boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Create gesture_types table
CREATE TABLE IF NOT EXISTS gesture_types (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  display_name text NOT NULL,
  action text NOT NULL,
  description text,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE gesture_types ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active gestures"
  ON gesture_types FOR SELECT
  TO authenticated
  USING (is_active = true);

-- Create recognition_logs table
CREATE TABLE IF NOT EXISTS recognition_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  gesture_id uuid REFERENCES gesture_types(id) ON DELETE SET NULL,
  confidence numeric NOT NULL,
  detected_at timestamptz DEFAULT now()
);

ALTER TABLE recognition_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own logs"
  ON recognition_logs FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own logs"
  ON recognition_logs FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Insert default gesture types
INSERT INTO gesture_types (name, display_name, action, description) VALUES
  ('thumbs_up', '👍 Thumbs Up', 'play', 'Play/Resume action'),
  ('peace', '✌️ Peace', 'next', 'Next item/slide'),
  ('stop', '✋ Stop', 'pause', 'Pause/Stop action'),
  ('okay', '👌 Okay', 'confirm', 'Confirm/Accept action'),
  ('fist', '✊ Fist', 'mute', 'Mute/Unmute action')
ON CONFLICT (name) DO NOTHING;

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_recognition_logs_user_id ON recognition_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_recognition_logs_detected_at ON recognition_logs(detected_at DESC);
  `.trim();
}

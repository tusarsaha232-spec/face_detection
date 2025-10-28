# Database Setup Guide

This application requires a Supabase database with specific tables and policies.

## Quick Setup

1. Go to your Supabase project dashboard: https://supabase.com/dashboard/project/tsuanpkeooqfcctevizr

2. Navigate to the SQL Editor

3. Copy and paste the following SQL:

```sql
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

CREATE POLICY "Admins can view all profiles"
  ON profiles FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.is_admin = true
    )
  );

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

CREATE POLICY "Admins can manage gestures"
  ON gesture_types FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.is_admin = true
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.is_admin = true
    )
  );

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

CREATE POLICY "Admins can view all logs"
  ON recognition_logs FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.is_admin = true
    )
  );

-- Create system_stats table
CREATE TABLE IF NOT EXISTS system_stats (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  total_recognitions integer DEFAULT 0,
  average_confidence numeric DEFAULT 0,
  last_updated timestamptz DEFAULT now()
);

ALTER TABLE system_stats ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can view stats"
  ON system_stats FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.is_admin = true
    )
  );

CREATE POLICY "Admins can update stats"
  ON system_stats FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.is_admin = true
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.is_admin = true
    )
  );

-- Insert default gesture types
INSERT INTO gesture_types (name, display_name, action, description) VALUES
  ('thumbs_up', '👍 Thumbs Up', 'play', 'Play/Resume action'),
  ('peace', '✌️ Peace', 'next', 'Next item/slide'),
  ('stop', '✋ Stop', 'pause', 'Pause/Stop action'),
  ('okay', '👌 Okay', 'confirm', 'Confirm/Accept action'),
  ('fist', '✊ Fist', 'mute', 'Mute/Unmute action')
ON CONFLICT (name) DO NOTHING;

-- Initialize system stats
INSERT INTO system_stats (id, total_recognitions, average_confidence)
VALUES (gen_random_uuid(), 0, 0)
ON CONFLICT DO NOTHING;

-- Create function to update profile updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger for profiles table
DROP TRIGGER IF EXISTS update_profiles_updated_at ON profiles;
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_recognition_logs_user_id ON recognition_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_recognition_logs_detected_at ON recognition_logs(detected_at DESC);
CREATE INDEX IF NOT EXISTS idx_gesture_types_active ON gesture_types(is_active);
```

4. Click "Run" to execute the SQL

5. Verify the tables were created by checking the Table Editor

## Making a User an Admin

To grant admin privileges to a user:

1. Go to the Authentication section in Supabase
2. Find the user's ID
3. Go to SQL Editor and run:

```sql
UPDATE profiles SET is_admin = true WHERE id = 'USER_ID_HERE';
```

Replace `USER_ID_HERE` with the actual user ID.

## Tables Created

- **profiles**: User profile information
- **gesture_types**: Available gestures and their actions
- **recognition_logs**: History of detected gestures
- **system_stats**: System-wide statistics (for admin view)

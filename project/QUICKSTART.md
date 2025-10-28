# Quick Start Guide

Get your gesture recognition app running in 5 minutes!

## Step 1: Database Setup (2 minutes)

1. Open your Supabase dashboard: https://supabase.com/dashboard/project/tsuanpkeooqfcctevizr

2. Click on "SQL Editor" in the left sidebar

3. Open the file `DATABASE_SETUP.md` in this project

4. Copy the entire SQL code block from that file

5. Paste it into the SQL Editor in Supabase

6. Click "Run" button

7. Wait for "Success" message

**That's it! Your database is ready.**

## Step 2: Start the App (1 minute)

```bash
npm run dev
```

The app will open at `http://localhost:5173`

## Step 3: Create Your Account (1 minute)

1. Click "Sign Up" button
2. Enter your name, email, and password (min 6 characters)
3. Click "Sign Up"

You're now logged in!

## Step 4: Try Gesture Recognition (1 minute)

1. Click "Start Camera" button
2. Allow camera access when prompted
3. Show your hand to the camera
4. Try these gestures:
   - 👍 Thumbs up
   - ✌️ Peace sign
   - ✋ Open palm (all fingers spread)
   - 👌 OK sign (thumb and index touching)
   - ✊ Closed fist

Watch as the app detects your gestures in real-time!

## Tips for Best Results

- **Lighting**: Make sure your hand is well-lit
- **Distance**: Keep hand 1-2 feet from camera
- **Stability**: Hold each gesture for 1-2 seconds
- **Background**: Plain backgrounds work best

## What's Next?

- Click "Logs" tab to see your gesture history
- Check detection confidence scores
- View timestamps of all recognized gestures

## Need Admin Access?

To become an admin and see system stats:

1. Go to Supabase SQL Editor
2. Run this query with your email:
```sql
UPDATE profiles SET is_admin = true WHERE email = 'your-email@example.com';
```
3. Refresh the app
4. You'll now see the "Admin" tab

## Troubleshooting

**Camera not working?**
- Check browser permissions
- Use Chrome or Edge for best compatibility
- Make sure no other app is using the camera

**Gestures not detected?**
- Improve lighting
- Move hand closer/farther from camera
- Make gestures more pronounced

**Database errors?**
- Make sure you ran the SQL migration from Step 1
- Check the browser console for specific errors

## That's All!

You now have a fully working gesture recognition app. Have fun! 🎉

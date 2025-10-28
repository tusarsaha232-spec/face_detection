# Hand Gesture Recognition Web Application

A fully functional web-based application that performs real-time hand gesture recognition using your device's camera. Built with React, TypeScript, MediaPipe, and Supabase.

## Features

### Core Functionality
- **Real-time Hand Gesture Detection**: Recognizes 5 distinct hand gestures through your webcam
- **User Authentication**: Secure signup/login system with email and password
- **Recognition Logging**: Automatically logs all detected gestures with timestamps and confidence scores
- **Recognition History**: View your complete gesture detection history
- **Admin Dashboard**: System-wide statistics and user management (for admin users)

### Supported Gestures
- 👍 **Thumbs Up** - Play/Resume action
- ✌️ **Peace Sign** - Next item/slide
- ✋ **Stop/Open Palm** - Pause/Stop action
- 👌 **Okay Sign** - Confirm/Accept action
- ✊ **Fist** - Mute/Unmute action

## Technology Stack

### Frontend
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling

### AI/ML
- **MediaPipe Hands** - Hand landmark detection
- **Custom Gesture Classifier** - Gesture recognition algorithm

### Backend & Database
- **Supabase** - Authentication and PostgreSQL database
- **Row Level Security (RLS)** - Secure data access

## Quick Start

### Prerequisites
- Node.js 18+ installed
- Modern web browser with webcam access
- Supabase account (free tier works fine)

### Installation

1. **Clone and Install**
   ```bash
   npm install
   ```

2. **Database Setup**

   The database is already configured with Supabase. You need to run the migration SQL:

   - Open the [DATABASE_SETUP.md](./DATABASE_SETUP.md) file
   - Follow the instructions to run the SQL in your Supabase dashboard
   - This creates all necessary tables and policies

3. **Start Development Server**
   ```bash
   npm run dev
   ```

4. **Open Application**

   Navigate to `http://localhost:5173` in your browser

## Usage Guide

### First Time Setup

1. **Create Account**
   - Click "Sign Up" on the login page
   - Enter your name, email, and password
   - Submit to create your account

2. **Grant Camera Permission**
   - Click "Start Camera" on the dashboard
   - Allow camera access when prompted by your browser

3. **Test Gestures**
   - Position your hand in front of the camera
   - Try different gestures (thumbs up, peace sign, etc.)
   - The app will display the detected gesture and its confidence score

### Features

#### Detection View
- Live webcam feed with hand landmark visualization
- Real-time gesture recognition with confidence scores
- Visual feedback showing which gesture is detected
- List of available gestures with their actions

#### Logs View
- Complete history of all your detected gestures
- Confidence scores for each detection
- Timestamps for when gestures were recognized
- Filterable and sortable table

#### Admin View (Admin Users Only)
- Total number of recognitions across all users
- Average confidence score
- System-wide statistics

### Making a User Admin

To grant admin privileges:

1. Go to your Supabase project dashboard
2. Navigate to SQL Editor
3. Run this query (replace with actual user ID):
   ```sql
   UPDATE profiles SET is_admin = true WHERE email = 'user@example.com';
   ```

## How It Works

### Gesture Recognition Pipeline

1. **Video Capture**: Captures frames from your webcam at 30 FPS
2. **Hand Detection**: MediaPipe Hands detects hand landmarks (21 points per hand)
3. **Gesture Classification**: Custom algorithm analyzes finger positions and orientations
4. **Confidence Scoring**: Calculates detection confidence based on hand stability and pose clarity
5. **Action Mapping**: Maps detected gestures to predefined actions
6. **Logging**: Stores successful detections in the database

### Gesture Recognition Algorithm

The app uses geometric analysis of hand landmarks:

- **Thumbs Up**: Thumb extended upward, other fingers folded
- **Peace**: Index and middle fingers extended, others folded
- **Stop**: All five fingers extended (open palm)
- **Okay**: Thumb and index finger touching, other fingers extended
- **Fist**: All fingers folded close to palm

## Project Structure

```
project/
├── src/
│   ├── components/
│   │   ├── AuthForm.tsx           # Login/Signup UI
│   │   └── Dashboard.tsx          # Main app dashboard
│   ├── contexts/
│   │   └── AuthContext.tsx        # Authentication state
│   ├── lib/
│   │   ├── supabase.ts            # Supabase client
│   │   ├── gestureRecognition.ts  # Gesture detection engine
│   │   └── setupDatabase.ts       # Database utilities
│   ├── App.tsx                    # Root component
│   └── main.tsx                   # Entry point
├── DATABASE_SETUP.md              # Database setup guide
└── README.md                      # This file
```

## Database Schema

### Tables

**profiles**
- User profile information
- Links to auth.users
- Admin flag for privileged access

**gesture_types**
- Predefined gesture definitions
- Display names and actions
- Active/inactive status

**recognition_logs**
- History of all detected gestures
- User ID, gesture ID, confidence score
- Timestamp of detection

**system_stats**
- System-wide statistics
- Total recognitions, average confidence

### Security

All tables use Row Level Security (RLS):
- Users can only access their own data
- Admins have read access to all data
- Policies prevent unauthorized access

## Scripts

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run preview    # Preview production build
npm run lint       # Run ESLint
npm run typecheck  # Check TypeScript types
```

## Browser Compatibility

### Supported Browsers
- Chrome 90+
- Edge 90+
- Firefox 88+
- Safari 14+ (requires HTTPS for camera access)

### Requirements
- WebRTC support for camera access
- WebGL support for MediaPipe
- Modern JavaScript (ES2020+)

## Performance Tips

1. **Good Lighting**: Ensure your hand is well-lit for better detection
2. **Clear Background**: Plain backgrounds improve accuracy
3. **Camera Distance**: Keep your hand 1-2 feet from the camera
4. **Stable Position**: Hold gestures steady for 1-2 seconds
5. **Browser Performance**: Close unnecessary tabs for smoother processing

## Troubleshooting

### Camera Not Working
- Check browser permissions for camera access
- Ensure no other application is using the camera
- Try refreshing the page
- Use HTTPS (required for camera on some browsers)

### Gestures Not Detected
- Ensure good lighting conditions
- Keep hand fully visible in frame
- Try adjusting camera angle
- Ensure hand is 1-2 feet from camera

### Database Errors
- Verify database migration was run successfully
- Check Supabase connection in browser console
- Ensure environment variables are set correctly

### Authentication Issues
- Clear browser cache and cookies
- Check Supabase Auth settings
- Verify email/password meet requirements

## Future Enhancements

Potential features for expansion:
- Custom gesture training
- Multi-hand gesture support
- Gesture-based navigation controls
- Video playback controls via gestures
- Presentation mode with gesture controls
- Mobile app version
- Face recognition integration
- Voice command integration

## Security Considerations

- All authentication handled by Supabase Auth
- Passwords hashed and secured
- Row Level Security enforces data access
- HTTPS recommended for production
- Camera access requires user permission
- No video data stored or transmitted

## License

This project is provided as-is for educational and demonstration purposes.

## Support

For issues, questions, or contributions:
1. Check existing documentation
2. Review browser console for errors
3. Verify database setup is complete
4. Ensure all dependencies are installed

## Credits

Built with:
- MediaPipe by Google
- Supabase for backend services
- React and TypeScript
- Tailwind CSS for styling
- Lucide React for icons

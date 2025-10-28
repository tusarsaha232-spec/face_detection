# Setup and Launch Checklist

Use this checklist to get your gesture recognition app running.

## Pre-Launch Checklist

### 1. Environment Setup
- [ ] Node.js 18+ installed
- [ ] Project dependencies installed (`npm install` completed)
- [ ] `.env` file exists with Supabase credentials
- [ ] Supabase project is active

### 2. Database Setup
- [ ] Opened Supabase dashboard
- [ ] Navigated to SQL Editor
- [ ] Copied SQL from `DATABASE_SETUP.md`
- [ ] Executed SQL successfully
- [ ] Verified tables created in Table Editor
- [ ] Confirmed default gestures inserted

### 3. Build Verification
- [ ] Ran `npm run build` successfully
- [ ] No TypeScript errors
- [ ] No build errors
- [ ] `dist` folder created

---

## First Launch Checklist

### 4. Start Application
- [ ] Ran `npm run dev`
- [ ] Application started without errors
- [ ] Opened browser to `http://localhost:5173`
- [ ] Login page visible

### 5. Create Account
- [ ] Clicked "Sign Up" button
- [ ] Entered full name
- [ ] Entered email address
- [ ] Entered password (min 6 characters)
- [ ] Account created successfully
- [ ] Redirected to dashboard

### 6. Camera Setup
- [ ] Dashboard loaded successfully
- [ ] Clicked "Start Camera" button
- [ ] Granted camera permission in browser
- [ ] Webcam feed appears
- [ ] Can see yourself in video

---

## Testing Checklist

### 7. Gesture Detection
Test each gesture:

- [ ] **Thumbs Up** - thumb extended, fingers folded
  - [ ] Gesture detected
  - [ ] Name displayed
  - [ ] Confidence score shown

- [ ] **Peace Sign** - index + middle fingers extended
  - [ ] Gesture detected
  - [ ] Name displayed
  - [ ] Confidence score shown

- [ ] **Stop/Open Palm** - all fingers extended
  - [ ] Gesture detected
  - [ ] Name displayed
  - [ ] Confidence score shown

- [ ] **Okay Sign** - thumb + index touching
  - [ ] Gesture detected
  - [ ] Name displayed
  - [ ] Confidence score shown

- [ ] **Fist** - all fingers folded
  - [ ] Gesture detected
  - [ ] Name displayed
  - [ ] Confidence score shown

### 8. Recognition Logging
- [ ] Performed several gestures
- [ ] Clicked "Logs" tab
- [ ] Recognition history appears
- [ ] Gestures logged with timestamps
- [ ] Confidence scores visible
- [ ] Can see all past detections

### 9. Hand Visualization
- [ ] Green lines (hand landmarks) visible on video
- [ ] Red dots (joint markers) visible
- [ ] Landmarks track hand movement
- [ ] Visualization updates in real-time

---

## Admin Features Checklist

### 10. Admin Setup (Optional)
- [ ] Opened Supabase SQL Editor
- [ ] Ran admin grant SQL:
  ```sql
  UPDATE profiles SET is_admin = true WHERE email = 'your-email@example.com';
  ```
- [ ] Refreshed application
- [ ] "Admin" tab now visible

### 11. Admin Dashboard (If Admin)
- [ ] Clicked "Admin" tab
- [ ] Total recognitions displayed
- [ ] Average confidence score shown
- [ ] Statistics are accurate
- [ ] Can view system-wide data

---

## Production Checklist

### 12. Pre-Deployment
- [ ] All local tests passing
- [ ] Database migration completed
- [ ] Environment variables configured
- [ ] Build succeeds (`npm run build`)
- [ ] No console errors in browser

### 13. Deployment Setup
- [ ] Chose hosting platform (Netlify/Vercel/Other)
- [ ] Connected repository or uploaded files
- [ ] Set environment variables on platform
- [ ] Configured build settings
- [ ] Set build command: `npm run build`
- [ ] Set publish directory: `dist`

### 14. Post-Deployment
- [ ] Application accessible via URL
- [ ] HTTPS enabled (required for camera)
- [ ] Can create account on production
- [ ] Camera works on production
- [ ] Gestures detect correctly
- [ ] Database logging works

### 15. Supabase Production Config
- [ ] Added production URL to Supabase
- [ ] Site URL: `https://your-domain.com`
- [ ] Redirect URLs configured
- [ ] Authentication working
- [ ] Database queries working

---

## Troubleshooting Checklist

### If Camera Doesn't Work
- [ ] Checked browser permissions
- [ ] Verified HTTPS (required in production)
- [ ] Tried different browser
- [ ] Closed other apps using camera
- [ ] Restarted browser
- [ ] Checked browser console for errors

### If Gestures Don't Detect
- [ ] Improved lighting on hand
- [ ] Moved closer to camera (1-2 feet)
- [ ] Centered hand in frame
- [ ] Made gestures more pronounced
- [ ] Held gesture steady for 2 seconds
- [ ] Reviewed GESTURE_GUIDE.md

### If Authentication Fails
- [ ] Verified database migration ran
- [ ] Checked environment variables
- [ ] Verified Supabase project active
- [ ] Checked browser console
- [ ] Cleared browser cache
- [ ] Tried different email/password

### If Database Errors Occur
- [ ] Confirmed SQL migration ran successfully
- [ ] Checked all tables exist in Supabase
- [ ] Verified RLS policies created
- [ ] Confirmed user profile created
- [ ] Checked Supabase logs for errors

---

## Performance Checklist

### Optimal Performance
- [ ] Using Chrome or Edge browser
- [ ] Good lighting on face/hand
- [ ] Camera lens clean
- [ ] Plain background behind you
- [ ] No other tabs using camera
- [ ] Hardware acceleration enabled
- [ ] Stable internet connection (for auth)

### If Performance Is Slow
- [ ] Close unnecessary browser tabs
- [ ] Disable browser extensions
- [ ] Update graphics drivers
- [ ] Lower video resolution (if option added)
- [ ] Check CPU usage
- [ ] Restart browser

---

## Documentation Checklist

### Files to Read
- [ ] README.md - Full project documentation
- [ ] QUICKSTART.md - 5-minute setup guide
- [ ] DATABASE_SETUP.md - Database migration
- [ ] GESTURE_GUIDE.md - How to perform gestures
- [ ] DEPLOYMENT.md - Production deployment
- [ ] PROJECT_SUMMARY.md - Project overview

### Understanding the System
- [ ] Know all 5 supported gestures
- [ ] Understand confidence scores
- [ ] Know how to view logs
- [ ] Understand admin features
- [ ] Know troubleshooting steps

---

## Success Criteria

Your system is fully operational when:

- ✅ Can create account and login
- ✅ Camera starts without errors
- ✅ All 5 gestures detected correctly
- ✅ Confidence scores are 80%+
- ✅ Gestures logged to database
- ✅ Can view recognition history
- ✅ Hand landmarks visible on video
- ✅ No errors in browser console
- ✅ Logout works correctly
- ✅ Can login again successfully

---

## Support Resources

If you need help:

1. **Check Documentation**
   - README.md for technical details
   - GESTURE_GUIDE.md for gesture help
   - Troubleshooting sections in docs

2. **Browser Console**
   - Open DevTools (F12)
   - Check Console tab for errors
   - Check Network tab for failed requests

3. **Supabase Dashboard**
   - Check database tables exist
   - Review authentication logs
   - Check API usage

4. **Common Issues**
   - Camera permission denied → Grant in browser
   - Database errors → Re-run migration
   - Gestures not working → Check GESTURE_GUIDE.md
   - Poor performance → Close other tabs

---

## Next Steps After Setup

Once everything is working:

1. **Practice Gestures**
   - Try each gesture 10 times
   - Note which ones have high confidence
   - Practice problematic gestures

2. **Explore Features**
   - View recognition history
   - Check confidence scores
   - Try different lighting conditions
   - Test camera distances

3. **Optimize Setup**
   - Find ideal lighting
   - Determine best camera distance
   - Identify optimal background
   - Fine-tune hand positions

4. **Share & Deploy**
   - Follow DEPLOYMENT.md
   - Deploy to production
   - Share with users
   - Collect feedback

---

**Congratulations!** 🎉

If you've checked all items, your gesture recognition application is fully operational!

# Gesture Recognition Guide

This guide shows you how to perform each gesture for optimal detection.

## Supported Gestures

### 1. Thumbs Up 👍
**Action**: Play/Resume

**How to perform**:
- Extend your thumb straight up
- Curl all other fingers into your palm
- Keep your hand upright (thumb pointing to ceiling)
- Hold steady for 1-2 seconds

**Tips**:
- Make sure thumb is fully extended
- Keep other fingers clearly folded
- Hand should be vertical, not horizontal

---

### 2. Peace Sign ✌️
**Action**: Next item/slide

**How to perform**:
- Extend index and middle fingers up
- Keep them separated (V shape)
- Curl remaining fingers into palm
- Palm can face forward or sideways

**Tips**:
- Keep the two fingers clearly separated
- Make sure other fingers are folded
- Works best with palm facing camera

---

### 3. Stop/Open Palm ✋
**Action**: Pause/Stop

**How to perform**:
- Extend all five fingers
- Spread fingers apart slightly
- Keep hand flat and facing camera
- Fingers should be clearly separated

**Tips**:
- Show full palm to camera
- Keep all fingers extended and visible
- Don't curl any fingers

---

### 4. Okay Sign 👌
**Action**: Confirm/Accept

**How to perform**:
- Touch tip of thumb to tip of index finger
- Form a circle with thumb and index
- Extend other three fingers upward
- Keep hand steady

**Tips**:
- Make sure thumb and index clearly touch
- Keep other fingers extended
- Circle should be visible to camera

---

### 5. Fist ✊
**Action**: Mute/Unmute

**How to perform**:
- Curl all fingers into palm
- Make a tight fist
- Thumb can be outside or tucked
- Keep fist closed and compact

**Tips**:
- Ensure all fingers are folded
- Keep fist tight and clear
- Don't extend any fingers

---

## Best Practices for Detection

### Lighting
- ✅ Face a window or light source
- ✅ Avoid backlighting
- ✅ Use consistent, bright lighting
- ❌ Don't use in dark rooms
- ❌ Avoid harsh shadows on hand

### Distance
- ✅ Keep hand 1-2 feet from camera
- ✅ Show full hand in frame
- ✅ Center hand in view
- ❌ Don't get too close
- ❌ Don't move hand too far away

### Background
- ✅ Use plain, simple backgrounds
- ✅ Solid colors work best
- ✅ Good contrast with skin tone
- ❌ Avoid busy/cluttered backgrounds
- ❌ Avoid backgrounds similar to skin tone

### Hand Position
- ✅ Keep hand flat and facing camera
- ✅ Show full palm clearly
- ✅ Keep fingers in view
- ❌ Don't angle hand too much
- ❌ Don't hide fingers behind palm

### Movement
- ✅ Hold gesture steady for 1-2 seconds
- ✅ Make clear, deliberate movements
- ✅ Transition smoothly between gestures
- ❌ Don't move hand rapidly
- ❌ Don't switch gestures too quickly

---

## Confidence Scores

The app shows a confidence score for each detection:

- **90-100%** - Excellent detection, perfect gesture
- **80-89%** - Good detection, gesture clear
- **70-79%** - Fair detection, gesture recognized
- **Below 70%** - Not logged (improve gesture/conditions)

### Improving Confidence

If your confidence scores are low:

1. **Check Lighting**
   - Add more light to your hand
   - Avoid shadows
   - Use diffused lighting

2. **Improve Gesture**
   - Make gesture more pronounced
   - Hold steadier
   - Keep fingers clearly extended/folded

3. **Adjust Position**
   - Move closer/farther from camera
   - Center hand in frame
   - Face palm toward camera

4. **Simplify Background**
   - Use plain wall behind you
   - Remove visual clutter
   - Increase contrast

---

## Common Issues

### Gesture Not Detected

**Problem**: Hand is visible but no gesture detected

**Solutions**:
- Make gesture more exaggerated
- Hold for longer (2-3 seconds)
- Improve lighting conditions
- Center hand in camera view
- Check that hand is fully visible

### Wrong Gesture Detected

**Problem**: App detects different gesture than intended

**Solutions**:
- Review gesture guide above
- Make finger positions clearer
- Ensure no partial curling of fingers
- Keep hand steady
- Face palm directly to camera

### Low Confidence Scores

**Problem**: Gestures detected but confidence below 80%

**Solutions**:
- Improve lighting setup
- Hold gesture more steady
- Make finger positions more distinct
- Clean camera lens
- Reduce hand movement

### Intermittent Detection

**Problem**: Detection works sometimes but not always

**Solutions**:
- Maintain consistent lighting
- Keep same distance from camera
- Use same hand orientation
- Reduce background movement
- Close other camera-using apps

---

## Practice Tips

### Getting Started

1. **Start with Thumbs Up**
   - Easiest gesture to detect
   - Good for testing setup
   - High confidence scores

2. **Try Peace Sign Next**
   - Clear finger positions
   - Easy to hold steady
   - Good for learning system

3. **Practice Stop/Open Palm**
   - Tests all fingers extended
   - Good for calibration
   - Highest confidence when done right

4. **Master Okay Sign**
   - Requires precision
   - Good for fine motor practice
   - Tests circle detection

5. **Finish with Fist**
   - Tests opposite of open palm
   - Good for contrast
   - Easy to hold steady

### Training Your Muscle Memory

Practice each gesture:
- 10 times slowly
- Hold each for 3 seconds
- Watch confidence scores
- Adjust based on feedback

### Ideal Practice Session

1. Start camera
2. Perform each gesture 5 times
3. Check recognition logs
4. Note which gestures have high confidence
5. Practice lower-confidence gestures more
6. Repeat until all gestures are 85%+ confidence

---

## Advanced Tips

### Speed
- System processes 30 frames per second
- Detection happens in ~50ms per frame
- Wait 1 second between gestures for logging

### Accuracy
- Gestures logged only if confidence > 70%
- System prevents duplicate logs (2 second cooldown)
- Check "Logs" tab to see success rate

### Optimization
- Close other tabs using camera
- Disable browser extensions temporarily
- Use Chrome or Edge for best performance
- Ensure good CPU (gesture processing is intensive)

---

## Troubleshooting

### Camera Issues
- Grant camera permissions in browser
- Check no other app is using camera
- Restart browser if camera won't start
- Use HTTPS in production

### Performance Issues
- Close unnecessary browser tabs
- Reduce video quality if laggy
- Update graphics drivers
- Use hardware acceleration

### Detection Issues
- Calibrate by trying all gestures
- Note which ones work best
- Adjust environment accordingly
- Practice problematic gestures more

---

## Success Checklist

Before logging your first gesture:

- ✅ Camera starts successfully
- ✅ Hand landmarks visible on screen (green lines)
- ✅ Good lighting on your hand
- ✅ Clear background visible
- ✅ Hand centered in frame
- ✅ 1-2 feet from camera

During gesture detection:

- ✅ Make clear, distinct gestures
- ✅ Hold each gesture 1-2 seconds
- ✅ Watch for gesture name to appear
- ✅ Check confidence score
- ✅ Verify gesture logged (Logs tab)

---

## Getting Help

If gestures aren't working:

1. Check browser console for errors
2. Verify camera permissions granted
3. Test each gesture individually
4. Review this guide's best practices
5. Check README.md troubleshooting section

---

**Happy Gesturing!** 🎉

Practice makes perfect. The more you use the app, the better you'll get at performing gestures that achieve high confidence scores.

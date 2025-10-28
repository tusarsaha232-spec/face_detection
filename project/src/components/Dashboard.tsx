import React, { useEffect, useRef, useState } from 'react';
import { Camera, LogOut, Settings, Activity, TrendingUp } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { GestureRecognizer, GestureResult, GestureName } from '../lib/gestureRecognition';
import { supabase } from '../lib/supabase';
import { drawConnectors, drawLandmarks } from '@mediapipe/drawing_utils';
import { HAND_CONNECTIONS } from '@mediapipe/hands';

const GESTURE_DISPLAY: Record<GestureName, { emoji: string; name: string; action: string }> = {
  thumbs_up: { emoji: '👍', name: 'Thumbs Up', action: 'Play/Resume' },
  peace: { emoji: '✌️', name: 'Peace', action: 'Next' },
  stop: { emoji: '✋', name: 'Stop', action: 'Pause/Stop' },
  okay: { emoji: '👌', name: 'Okay', action: 'Confirm' },
  fist: { emoji: '✊', name: 'Fist', action: 'Mute/Unmute' },
  unknown: { emoji: '❓', name: 'Unknown', action: 'None' },
};

export const Dashboard: React.FC = () => {
  const { profile, signOut } = useAuth();
  const [cameraActive, setCameraActive] = useState(false);
  const [currentGesture, setCurrentGesture] = useState<GestureResult | null>(null);
  const [recentLogs, setRecentLogs] = useState<any[]>([]);
  const [stats, setStats] = useState({ total: 0, avgConfidence: 0 });
  const [view, setView] = useState<'detection' | 'logs' | 'admin'>('detection');

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const recognizerRef = useRef<GestureRecognizer | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const animationRef = useRef<number | null>(null);
  const lastLoggedGestureRef = useRef<{ gesture: string; time: number } | null>(null);

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  useEffect(() => {
    if (view === 'logs') {
      fetchRecentLogs();
    }
    if (view === 'admin' && profile?.is_admin) {
      fetchStats();
    }
  }, [view]);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 1280, height: 720 },
        audio: false,
      });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;

        videoRef.current.onloadedmetadata = async () => {
          if (videoRef.current) {
            await videoRef.current.play();
            setCameraActive(true);

            recognizerRef.current = new GestureRecognizer();
            await recognizerRef.current.initialize();

            recognizerRef.current.onResults((result) => {
              setCurrentGesture(result);
              if (result && result.gesture !== 'unknown') {
                logGesture(result);
              }
              drawResults(result);
            });

            processFrame();
          }
        };
      }
    } catch (error) {
      console.error('Error accessing camera:', error);
      alert('Could not access camera. Please check permissions.');
    }
  };

  const stopCamera = () => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }

    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }

    if (recognizerRef.current) {
      recognizerRef.current.close();
      recognizerRef.current = null;
    }

    setCameraActive(false);
    setCurrentGesture(null);
  };

  const processFrame = async () => {
    if (videoRef.current && recognizerRef.current && cameraActive) {
      await recognizerRef.current.processFrame(videoRef.current);
      animationRef.current = requestAnimationFrame(processFrame);
    }
  };

  const drawResults = (result: GestureResult | null) => {
    if (!canvasRef.current || !videoRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (result && result.landmarks) {
      drawConnectors(ctx, result.landmarks, HAND_CONNECTIONS, {
        color: '#00FF00',
        lineWidth: 5,
      });
      drawLandmarks(ctx, result.landmarks, {
        color: '#FF0000',
        lineWidth: 2,
        radius: 5,
      });
    }
  };

  const logGesture = async (result: GestureResult) => {
    const now = Date.now();
    const lastLog = lastLoggedGestureRef.current;

    if (lastLog && lastLog.gesture === result.gesture && now - lastLog.time < 2000) {
      return;
    }

    lastLoggedGestureRef.current = { gesture: result.gesture, time: now };

    try {
      const { data: gestureType } = await supabase
        .from('gesture_types')
        .select('id')
        .eq('name', result.gesture)
        .maybeSingle();

      if (gestureType && profile) {
        await supabase.from('recognition_logs').insert({
          user_id: profile.id,
          gesture_id: gestureType.id,
          confidence: result.confidence,
        });
      }
    } catch (error) {
      console.error('Error logging gesture:', error);
    }
  };

  const fetchRecentLogs = async () => {
    try {
      const { data, error } = await supabase
        .from('recognition_logs')
        .select(`
          id,
          confidence,
          detected_at,
          gesture_types (display_name, action)
        `)
        .eq('user_id', profile?.id)
        .order('detected_at', { ascending: false })
        .limit(20);

      if (error) throw error;
      setRecentLogs(data || []);
    } catch (error) {
      console.error('Error fetching logs:', error);
    }
  };

  const fetchStats = async () => {
    try {
      const { count } = await supabase
        .from('recognition_logs')
        .select('*', { count: 'exact', head: true });

      const { data } = await supabase
        .from('recognition_logs')
        .select('confidence');

      const avgConf = data && data.length > 0
        ? data.reduce((sum, log) => sum + log.confidence, 0) / data.length
        : 0;

      setStats({
        total: count || 0,
        avgConfidence: avgConf,
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const handleSignOut = async () => {
    stopCamera();
    await signOut();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <nav className="bg-slate-800/50 backdrop-blur-sm border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                <span className="text-xl">✋</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Gesture Recognition</h1>
                <p className="text-xs text-slate-400">{profile?.email}</p>
              </div>
            </div>
            <button
              onClick={handleSignOut}
              className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setView('detection')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
              view === 'detection'
                ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/25'
                : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
            }`}
          >
            <Camera className="w-4 h-4" />
            Detection
          </button>
          <button
            onClick={() => setView('logs')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
              view === 'logs'
                ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/25'
                : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
            }`}
          >
            <Activity className="w-4 h-4" />
            Logs
          </button>
          {profile?.is_admin && (
            <button
              onClick={() => setView('admin')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                view === 'admin'
                  ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/25'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              <Settings className="w-4 h-4" />
              Admin
            </button>
          )}
        </div>

        {view === 'detection' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700 overflow-hidden">
                <div className="p-4 border-b border-slate-700 flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-white">Live Detection</h2>
                  <button
                    onClick={cameraActive ? stopCamera : startCamera}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                      cameraActive
                        ? 'bg-red-500 hover:bg-red-600 text-white'
                        : 'bg-green-500 hover:bg-green-600 text-white'
                    }`}
                  >
                    {cameraActive ? 'Stop Camera' : 'Start Camera'}
                  </button>
                </div>
                <div className="relative bg-black aspect-video">
                  <video
                    ref={videoRef}
                    className="absolute inset-0 w-full h-full object-contain transform scale-x-[-1]"
                    playsInline
                  />
                  <canvas
                    ref={canvasRef}
                    className="absolute inset-0 w-full h-full object-contain transform scale-x-[-1]"
                  />
                  {!cameraActive && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <Camera className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                        <p className="text-slate-400">Click "Start Camera" to begin</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div>
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700 p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Current Gesture</h3>
                {currentGesture && currentGesture.gesture !== 'unknown' ? (
                  <div className="text-center">
                    <div className="text-6xl mb-4">{GESTURE_DISPLAY[currentGesture.gesture].emoji}</div>
                    <h4 className="text-2xl font-bold text-white mb-2">
                      {GESTURE_DISPLAY[currentGesture.gesture].name}
                    </h4>
                    <p className="text-slate-400 mb-4">
                      Action: {GESTURE_DISPLAY[currentGesture.gesture].action}
                    </p>
                    <div className="bg-slate-900/50 rounded-lg p-3">
                      <p className="text-sm text-slate-300">Confidence</p>
                      <p className="text-2xl font-bold text-green-400">
                        {(currentGesture.confidence * 100).toFixed(1)}%
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <div className="text-4xl text-slate-600 mb-4">✋</div>
                    <p className="text-slate-400">
                      {cameraActive ? 'Show a gesture to the camera' : 'Start camera to detect gestures'}
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-6 bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700 p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Available Gestures</h3>
                <div className="space-y-3">
                  {Object.entries(GESTURE_DISPLAY)
                    .filter(([key]) => key !== 'unknown')
                    .map(([key, gesture]) => (
                      <div key={key} className="flex items-center gap-3 p-3 bg-slate-900/50 rounded-lg">
                        <span className="text-2xl">{gesture.emoji}</span>
                        <div className="flex-1">
                          <p className="text-white font-medium">{gesture.name}</p>
                          <p className="text-xs text-slate-400">{gesture.action}</p>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {view === 'logs' && (
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700">
            <div className="p-6 border-b border-slate-700">
              <h2 className="text-xl font-semibold text-white">Recognition History</h2>
            </div>
            <div className="p-6">
              {recentLogs.length === 0 ? (
                <div className="text-center py-12">
                  <Activity className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                  <p className="text-slate-400">No recognition logs yet</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-slate-700">
                        <th className="text-left py-3 px-4 text-slate-300 font-semibold">Gesture</th>
                        <th className="text-left py-3 px-4 text-slate-300 font-semibold">Action</th>
                        <th className="text-left py-3 px-4 text-slate-300 font-semibold">Confidence</th>
                        <th className="text-left py-3 px-4 text-slate-300 font-semibold">Time</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentLogs.map((log) => (
                        <tr key={log.id} className="border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors">
                          <td className="py-3 px-4 text-white">{log.gesture_types?.display_name}</td>
                          <td className="py-3 px-4 text-slate-400">{log.gesture_types?.action}</td>
                          <td className="py-3 px-4">
                            <span className="text-green-400 font-medium">
                              {(log.confidence * 100).toFixed(1)}%
                            </span>
                          </td>
                          <td className="py-3 px-4 text-slate-400">
                            {new Date(log.detected_at).toLocaleString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {view === 'admin' && profile?.is_admin && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Total Recognitions</p>
                    <p className="text-3xl font-bold text-white">{stats.total}</p>
                  </div>
                </div>
              </div>
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
                    <Activity className="w-6 h-6 text-green-400" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Average Confidence</p>
                    <p className="text-3xl font-bold text-white">{(stats.avgConfidence * 100).toFixed(1)}%</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

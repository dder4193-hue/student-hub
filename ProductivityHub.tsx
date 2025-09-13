import React, { useState, useEffect } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Timer, 
  Target, 
  TrendingUp,
  Coffee,
  Zap,
  Shield,
  Clock
} from 'lucide-react';

export const ProductivityHub: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes in seconds
  const [isActive, setIsActive] = useState(false);
  const [isBreak, setIsBreak] = useState(false);
  const [sessions, setSessions] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(timeLeft => timeLeft - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      if (!isBreak) {
        setSessions(sessions => sessions + 1);
        setIsBreak(true);
        setTimeLeft(5 * 60); // 5-minute break
      } else {
        setIsBreak(false);
        setTimeLeft(25 * 60); // Back to work
      }
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft, isBreak]);

  const toggleTimer = () => {
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    setIsActive(false);
    setIsBreak(false);
    setTimeLeft(25 * 60);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = isBreak 
    ? ((5 * 60 - timeLeft) / (5 * 60)) * 100
    : ((25 * 60 - timeLeft) / (25 * 60)) * 100;

  const todayStats = {
    focusSessions: 6,
    totalFocusTime: '3h 45m',
    streak: 7,
    productivity: 85
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Focus Hub</h1>
          <p className="text-gray-600 mt-1">Stay focused and boost your productivity</p>
        </div>
      </div>

      {/* Pomodoro Timer */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 border border-white/20 text-center">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {isBreak ? 'Break Time!' : 'Focus Session'}
            </h2>
            <p className="text-gray-600">
              {isBreak ? 'Take a well-deserved break' : 'Time to focus and be productive'}
            </p>
          </div>

          {/* Circular Progress */}
          <div className="relative mb-8">
            <div className="w-48 h-48 mx-auto">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="#e5e7eb"
                  strokeWidth="4"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke={isBreak ? "#10b981" : "#3b82f6"}
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 45}`}
                  strokeDashoffset={`${2 * Math.PI * 45 * (1 - progress / 100)}`}
                  className="transition-all duration-1000"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl font-bold text-gray-900">{formatTime(timeLeft)}</div>
                  <div className="text-sm text-gray-500 mt-1">
                    Session {sessions + 1}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Timer Controls */}
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={resetTimer}
              className="p-3 bg-gray-100 hover:bg-gray-200 rounded-full transition-all"
            >
              <RotateCcw className="h-5 w-5 text-gray-600" />
            </button>
            <button
              onClick={toggleTimer}
              className={`p-4 rounded-full transition-all shadow-lg ${
                isActive
                  ? 'bg-red-500 hover:bg-red-600 text-white'
                  : 'bg-gradient-to-r from-blue-500 to-purple-500 hover:shadow-xl text-white'
              }`}
            >
              {isActive ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
            </button>
            <button
              onClick={() => {
                setIsBreak(!isBreak);
                setTimeLeft(isBreak ? 25 * 60 : 5 * 60);
                setIsActive(false);
              }}
              className="p-3 bg-gray-100 hover:bg-gray-200 rounded-full transition-all"
            >
              <Coffee className="h-5 w-5 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Today's Stats */}
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Today's Productivity</h2>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl">
              <div className="p-2 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg w-fit mx-auto mb-2">
                <Target className="h-5 w-5 text-white" />
              </div>
              <div className="text-2xl font-bold text-gray-900">{todayStats.focusSessions}</div>
              <div className="text-sm text-gray-600">Focus Sessions</div>
            </div>
            
            <div className="text-center p-4 bg-gradient-to-br from-green-50 to-teal-50 rounded-xl">
              <div className="p-2 bg-gradient-to-br from-green-500 to-teal-500 rounded-lg w-fit mx-auto mb-2">
                <Clock className="h-5 w-5 text-white" />
              </div>
              <div className="text-2xl font-bold text-gray-900">{todayStats.totalFocusTime}</div>
              <div className="text-sm text-gray-600">Focus Time</div>
            </div>
            
            <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl">
              <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg w-fit mx-auto mb-2">
                <Zap className="h-5 w-5 text-white" />
              </div>
              <div className="text-2xl font-bold text-gray-900">{todayStats.streak}</div>
              <div className="text-sm text-gray-600">Day Streak</div>
            </div>
            
            <div className="text-center p-4 bg-gradient-to-br from-orange-50 to-red-50 rounded-xl">
              <div className="p-2 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg w-fit mx-auto mb-2">
                <TrendingUp className="h-5 w-5 text-white" />
              </div>
              <div className="text-2xl font-bold text-gray-900">{todayStats.productivity}%</div>
              <div className="text-sm text-gray-600">Productivity</div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-4">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Daily Goal Progress</span>
              <span>6/8 sessions</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full" style={{ width: '75%' }}></div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="space-y-3">
            <button className="w-full flex items-center gap-3 p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl hover:shadow-md transition-all">
              <Shield className="h-5 w-5 text-blue-600" />
              <span className="font-medium text-gray-900">Enable Focus Mode</span>
            </button>
            <button className="w-full flex items-center gap-3 p-3 bg-gradient-to-r from-green-50 to-teal-50 rounded-xl hover:shadow-md transition-all">
              <Timer className="h-5 w-5 text-green-600" />
              <span className="font-medium text-gray-900">Custom Timer</span>
            </button>
          </div>
        </div>
      </div>

      {/* Weekly Overview */}
      <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Weekly Focus Overview</h2>
        <div className="grid grid-cols-7 gap-4">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => {
            const sessions = [4, 6, 5, 7, 6, 3, 0][index];
            const isToday = index === 4; // Friday
            
            return (
              <div key={day} className="text-center">
                <div className={`text-xs font-medium mb-2 ${isToday ? 'text-blue-600' : 'text-gray-600'}`}>
                  {day}
                </div>
                <div className={`h-24 rounded-lg flex items-end justify-center p-2 ${
                  isToday ? 'bg-gradient-to-t from-blue-500 to-purple-500' : 'bg-gray-100'
                }`}>
                  <div className={`w-full rounded-sm ${
                    sessions > 0 
                      ? isToday 
                        ? 'bg-white/30' 
                        : 'bg-gradient-to-t from-blue-200 to-purple-200'
                      : 'bg-transparent'
                  }`} style={{ height: `${(sessions / 8) * 100}%` }}>
                  </div>
                </div>
                <div className={`text-xs mt-1 ${isToday ? 'text-blue-600 font-bold' : 'text-gray-600'}`}>
                  {sessions} sessions
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
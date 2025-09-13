import React from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar,
  Award,
  Target,
  TrendingUp,
  Settings,
  Bell,
  Shield,
  Edit
} from 'lucide-react';

export const Profile: React.FC = () => {
  const userStats = {
    totalStudyHours: 342,
    tasksCompleted: 156,
    currentStreak: 15,
    totalAchievements: 23
  };

  const achievements = [
    { name: 'Study Streak Master', description: '15 days consecutive study', icon: '🔥', unlocked: true },
    { name: 'Task Completer', description: 'Completed 100+ tasks', icon: '✅', unlocked: true },
    { name: 'Focus Champion', description: '50 focus sessions', icon: '🎯', unlocked: true },
    { name: 'Knowledge Seeker', description: 'Read 500 pages', icon: '📚', unlocked: false },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Profile</h1>
          <p className="text-gray-600 mt-1">Manage your account and track achievements</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl hover:shadow-lg transition-all duration-200">
          <Edit className="h-4 w-4" />
          Edit Profile
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Info */}
        <div className="lg:col-span-1">
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <div className="text-center mb-6">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-3xl font-bold mx-auto mb-4">
                AS
              </div>
              <h2 className="text-xl font-bold text-gray-900">Wilson Student</h2>
              <p className="text-gray-600">Computer Science Major</p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <Mail className="h-4 w-4 text-gray-600" />
                <span className="text-gray-900">wilsonganesh@gmail.com</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <Phone className="h-4 w-4 text-gray-600" />
                <span className="text-gray-900">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <MapPin className="h-4 w-4 text-gray-600" />
                <span className="text-gray-900">San Francisco, CA</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <Calendar className="h-4 w-4 text-gray-600" />
                <span className="text-gray-900">Joined January 2024</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats & Achievements */}
        <div className="lg:col-span-2 space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { 
                label: 'Study Hours', 
                value: userStats.totalStudyHours, 
                icon: TrendingUp, 
                color: 'blue' 
              },
              { 
                label: 'Tasks Done', 
                value: userStats.tasksCompleted, 
                icon: Target, 
                color: 'green' 
              },
              { 
                label: 'Current Streak', 
                value: `${userStats.currentStreak} days`, 
                icon: Award, 
                color: 'purple' 
              },
              { 
                label: 'Achievements', 
                value: userStats.totalAchievements, 
                icon: Award, 
                color: 'orange' 
              },
            ].map((stat, index) => {
              const Icon = stat.icon;
              const colorClasses = {
                blue: 'from-blue-500 to-blue-600',
                green: 'from-green-500 to-green-600',
                purple: 'from-purple-500 to-purple-600',
                orange: 'from-orange-500 to-orange-600',
              };
              
              return (
                <div key={index} className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-white/20 text-center">
                  <div className={`p-2 bg-gradient-to-br ${colorClasses[stat.color as keyof typeof colorClasses]} rounded-lg w-fit mx-auto mb-2`}>
                    <Icon className="h-4 w-4 text-white" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              );
            })}
          </div>

          {/* Achievements */}
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Achievements</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {achievements.map((achievement, index) => (
                <div 
                  key={index} 
                  className={`p-4 rounded-xl border transition-all ${
                    achievement.unlocked
                      ? 'bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-200'
                      : 'bg-gray-50 border-gray-200 opacity-60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="text-2xl">{achievement.icon}</div>
                    <div>
                      <h3 className={`font-semibold ${
                        achievement.unlocked ? 'text-gray-900' : 'text-gray-500'
                      }`}>
                        {achievement.name}
                      </h3>
                      <p className={`text-sm ${
                        achievement.unlocked ? 'text-gray-600' : 'text-gray-400'
                      }`}>
                        {achievement.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Settings Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Account Settings */}
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg">
              <Settings className="h-5 w-5 text-white" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Account Settings</h2>
          </div>
          
          <div className="space-y-3">
            <button className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
              <span className="font-medium text-gray-900">Change Password</span>
              <span className="text-gray-400">›</span>
            </button>
            <button className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
              <span className="font-medium text-gray-900">Privacy Settings</span>
              <span className="text-gray-400">›</span>
            </button>
            <button className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
              <span className="font-medium text-gray-900">Data Export</span>
              <span className="text-gray-400">›</span>
            </button>
          </div>
        </div>

        {/* Preferences */}
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg">
              <Bell className="h-5 w-5 text-white" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Preferences</h2>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-gray-900">Study Reminders</h3>
                <p className="text-sm text-gray-600">Get notified about study sessions</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-gray-900">Dark Mode</h3>
                <p className="text-sm text-gray-600">Switch to dark theme</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-gray-900">Email Digest</h3>
                <p className="text-sm text-gray-600">Weekly progress summary</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Security Section */}
      <div className="bg-gradient-to-r from-green-500 to-teal-500 rounded-2xl p-6 text-white">
        <div className="flex items-center gap-3 mb-4">
          <Shield className="h-6 w-6" />
          <h2 className="text-xl font-bold">Account Security</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
            <h3 className="font-semibold mb-2">Two-Factor Auth</h3>
            <p className="text-sm opacity-90">Secure your account with 2FA authentication.</p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
            <h3 className="font-semibold mb-2">Login History</h3>
            <p className="text-sm opacity-90">Monitor recent login activity and devices.</p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
            <h3 className="font-semibold mb-2">Data Backup</h3>
            <p className="text-sm opacity-90">Automatically backup your study data.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
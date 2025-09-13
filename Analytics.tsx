import React from 'react';
import { 
  TrendingUp, 
  Calendar, 
  Clock, 
  Target, 
  BookOpen,
  Award,
  Activity,
  PieChart
} from 'lucide-react';

export const Analytics: React.FC = () => {
  const weeklyData = [
    { day: 'Mon', hours: 4.5, tasks: 8 },
    { day: 'Tue', hours: 6.2, tasks: 12 },
    { day: 'Wed', hours: 3.8, tasks: 6 },
    { day: 'Thu', hours: 7.1, tasks: 15 },
    { day: 'Fri', hours: 5.5, tasks: 10 },
    { day: 'Sat', hours: 2.3, tasks: 4 },
    { day: 'Sun', hours: 1.2, tasks: 2 },
  ];

  const subjectProgress = [
    { subject: 'Computer Science', progress: 85, hours: 45, color: 'blue' },
    { subject: 'Mathematics', progress: 72, hours: 38, color: 'green' },
    { subject: 'Physics', progress: 91, hours: 52, color: 'purple' },
    { subject: 'AI/ML', progress: 67, hours: 29, color: 'orange' },
  ];

  const monthlyStats = {
    totalStudyHours: 156.5,
    completedTasks: 89,
    averageScore: 84,
    focusSessions: 42,
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
          <p className="text-gray-600 mt-1">Track your progress and identify improvement areas</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur-sm rounded-xl border border-white/20">
          <Calendar className="h-4 w-4 text-gray-600" />
          <select className="bg-transparent focus:outline-none">
            <option>Last 30 days</option>
            <option>Last 7 days</option>
            <option>Last 3 months</option>
          </select>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { 
            label: 'Study Hours', 
            value: `${monthlyStats.totalStudyHours}h`, 
            change: '+12%', 
            icon: Clock, 
            color: 'blue' 
          },
          { 
            label: 'Tasks Completed', 
            value: monthlyStats.completedTasks, 
            change: '+8%', 
            icon: Target, 
            color: 'green' 
          },
          { 
            label: 'Average Score', 
            value: `${monthlyStats.averageScore}%`, 
            change: '+5%', 
            icon: TrendingUp, 
            color: 'purple' 
          },
          { 
            label: 'Focus Sessions', 
            value: monthlyStats.focusSessions, 
            change: '+15%', 
            icon: Activity, 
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
            <div key={index} className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-medium">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  <p className="text-sm text-green-600 font-medium mt-1">
                    {stat.change} from last month
                  </p>
                </div>
                <div className={`p-3 bg-gradient-to-br ${colorClasses[stat.color as keyof typeof colorClasses]} rounded-xl`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Study Pattern */}
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Weekly Study Pattern</h2>
          
          <div className="space-y-4">
            {weeklyData.map((day, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-3 w-16">
                  <span className="text-sm font-medium text-gray-700">{day.day}</span>
                </div>
                <div className="flex-1 mx-4">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${(day.hours / 8) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-sm text-gray-600 w-12 text-right">{day.hours}h</span>
                  </div>
                </div>
                <div className="w-16 text-right">
                  <span className="text-sm text-gray-500">{day.tasks} tasks</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Subject Progress */}
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Subject Progress</h2>
          
          <div className="space-y-4">
            {subjectProgress.map((subject, index) => {
              const colorClasses = {
                blue: 'from-blue-500 to-blue-600',
                green: 'from-green-500 to-green-600',
                purple: 'from-purple-500 to-purple-600',
                orange: 'from-orange-500 to-orange-600',
              };
              
              return (
                <div key={index} className="p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-900">{subject.subject}</h3>
                    <div className="text-right text-sm">
                      <div className="font-bold text-gray-900">{subject.progress}%</div>
                      <div className="text-gray-500">{subject.hours}h total</div>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`bg-gradient-to-r h-2 rounded-full transition-all duration-500 ${colorClasses[subject.color as keyof typeof colorClasses]}`}
                      style={{ width: `${subject.progress}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Performance Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Study Consistency */}
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-gradient-to-br from-green-500 to-teal-500 rounded-lg">
              <Award className="h-5 w-5 text-white" />
            </div>
            <h2 className="text-lg font-bold text-gray-900">Study Consistency</h2>
          </div>
          <div className="text-center py-6">
            <div className="text-4xl font-bold text-green-600 mb-2">87%</div>
            <p className="text-gray-600">You've been consistent with your study schedule</p>
          </div>
        </div>

        {/* Peak Performance */}
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg">
              <TrendingUp className="h-5 w-5 text-white" />
            </div>
            <h2 className="text-lg font-bold text-gray-900">Peak Hours</h2>
          </div>
          <div className="text-center py-6">
            <div className="text-2xl font-bold text-purple-600 mb-2">2-4 PM</div>
            <p className="text-gray-600">Your most productive time of day</p>
          </div>
        </div>

        {/* Improvement Area */}
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg">
              <BookOpen className="h-5 w-5 text-white" />
            </div>
            <h2 className="text-lg font-bold text-gray-900">Focus Area</h2>
          </div>
          <div className="text-center py-6">
            <div className="text-xl font-bold text-orange-600 mb-2">Mathematics</div>
            <p className="text-gray-600">Needs more attention this week</p>
          </div>
        </div>
      </div>

      {/* Detailed Charts Section */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl p-6 text-white">
        <div className="flex items-center gap-3 mb-4">
          <PieChart className="h-6 w-6" />
          <h2 className="text-xl font-bold">Study Time Distribution</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {subjectProgress.map((subject, index) => (
            <div key={index} className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center">
              <h3 className="font-semibold mb-2">{subject.subject}</h3>
              <div className="text-2xl font-bold mb-1">{subject.hours}h</div>
              <div className="text-sm opacity-90">{Math.round((subject.hours / 164) * 100)}% of total time</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
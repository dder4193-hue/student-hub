import React from 'react';
import { 
  BookOpen, 
  Calendar, 
  Clock, 
  TrendingUp, 
  Target,
  CheckCircle,
  AlertCircle,
  Brain
} from 'lucide-react';

export const Dashboard: React.FC = () => {
  const upcomingExams = [
    { subject: 'Data Structures', date: '2025-01-25', daysLeft: 12 },
    { subject: 'Machine Learning', date: '2025-02-02', daysLeft: 20 },
    { subject: 'Database Systems', date: '2025-02-10', daysLeft: 28 },
  ];

  const todaysTasks = [
    { task: 'Complete Algorithm Assignment', completed: false, priority: 'high' },
    { task: 'Review Linear Algebra Notes', completed: true, priority: 'medium' },
    { task: 'Practice Coding Problems', completed: false, priority: 'high' },
    { task: 'Read Research Paper on AI', completed: false, priority: 'low' },
  ];

  const stats = [
    { label: 'Study Hours Today', value: '4.5h', change: '+12%', icon: Clock, color: 'blue' },
    { label: 'Tasks Completed', value: '8/12', change: '67%', icon: CheckCircle, color: 'green' },
    { label: 'Focus Sessions', value: '6', change: '+2', icon: Target, color: 'purple' },
    { label: 'Career Score', value: '78%', change: '+5%', icon: TrendingUp, color: 'orange' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Welcome back, Wilson! 👋</h1>
          <p className="text-gray-600 mt-1">Ready to crush your goals today?</p>
        </div>
        <div className="text-right">
          <div className="text-sm text-gray-500">Today's Date</div>
          <div className="text-lg font-semibold text-gray-900">September 13, 2025</div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          const colorClasses = {
            blue: 'from-blue-500 to-blue-600',
            green: 'from-green-500 to-green-600',
            purple: 'from-purple-500 to-purple-600',
            orange: 'from-orange-500 to-orange-600',
          };
          
          return (
            <div key={index} className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:shadow-lg transition-all duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-medium">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  <p className="text-xs text-green-600 font-medium mt-1">{stat.change}</p>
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
        {/* Upcoming Exams */}
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-gradient-to-br from-red-500 to-pink-500 rounded-lg">
              <AlertCircle className="h-5 w-5 text-white" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Upcoming Exams</h2>
          </div>
          <div className="space-y-3">
            {upcomingExams.map((exam, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                <div>
                  <h3 className="font-semibold text-gray-900">{exam.subject}</h3>
                  <p className="text-sm text-gray-600">{exam.date}</p>
                </div>
                <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                  exam.daysLeft <= 14 ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                }`}>
                  {exam.daysLeft} days left
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Today's Tasks */}
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg">
              <BookOpen className="h-5 w-5 text-white" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Today's Tasks</h2>
          </div>
          <div className="space-y-3">
            {todaysTasks.map((task, index) => (
              <div key={index} className={`flex items-center gap-3 p-3 rounded-xl transition-all ${
                task.completed ? 'bg-green-50' : 'bg-gray-50 hover:bg-gray-100'
              }`}>
                <input
                  type="checkbox"
                  checked={task.completed}
                  className="w-4 h-4 text-blue-600 rounded"
                  onChange={() => {}}
                />
                <div className="flex-1">
                  <p className={`font-medium ${task.completed ? 'text-gray-500 line-through' : 'text-gray-900'}`}>
                    {task.task}
                  </p>
                  <div className={`inline-block px-2 py-1 rounded-full text-xs font-medium mt-1 ${
                    task.priority === 'high' ? 'bg-red-100 text-red-700' :
                    task.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {task.priority} priority
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI Insights */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-6 text-white">
        <div className="flex items-center gap-3 mb-4">
          <Brain className="h-6 w-6" />
          <h2 className="text-xl font-bold">AI Study Insights</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
            <h3 className="font-semibold mb-2">Peak Performance</h3>
            <p className="text-sm opacity-90">Your focus is highest between 2-4 PM. Schedule challenging tasks during this window.</p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
            <h3 className="font-semibold mb-2">Study Recommendation</h3>
            <p className="text-sm opacity-90">Consider reviewing Data Structures concepts more frequently based on your exam schedule.</p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
            <h3 className="font-semibold mb-2">Motivation Boost</h3>
            <p className="text-sm opacity-90">"Success is the sum of small efforts repeated day in and day out." - Keep going!</p>
          </div>
        </div>
      </div>
    </div>
  );
};
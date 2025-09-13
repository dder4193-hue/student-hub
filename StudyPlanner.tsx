import React, { useState } from 'react';
import { 
  Plus, 
  Calendar, 
  Clock, 
  Flag, 
  Search,
  Filter,
  BookOpen,
  AlertTriangle
} from 'lucide-react';

export const StudyPlanner: React.FC = () => {
  const [activeView, setActiveView] = useState('today');
  const [showAddTask, setShowAddTask] = useState(false);
  const [newTask, setNewTask] = useState({
    title: '',
    subject: '',
    priority: 'medium',
    dueDate: '',
    timeEstimate: '',
    type: 'assignment'
  });
  
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: 'Complete Data Structures Assignment',
      subject: 'Computer Science',
      priority: 'high',
      dueDate: '2025-01-15',
      timeEstimate: '3h',
      completed: false,
      type: 'assignment'
    },
    {
      id: 2,
      title: 'Review Machine Learning Chapter 5',
      subject: 'AI/ML',
      priority: 'medium',
      dueDate: '2025-01-16',
      timeEstimate: '2h',
      completed: true,
      type: 'study'
    },
    {
      id: 3,
      title: 'Prepare for Database Quiz',
      subject: 'Database Systems',
      priority: 'high',
      dueDate: '2025-01-17',
      timeEstimate: '1.5h',
      completed: false,
      type: 'exam'
    },
  ]);

  const handleAddTask = () => {
    if (newTask.title.trim() === '') return;
    
    const task = {
      id: Date.now(),
      title: newTask.title,
      subject: newTask.subject || 'General',
      priority: newTask.priority,
      dueDate: newTask.dueDate || new Date().toISOString().split('T')[0],
      timeEstimate: newTask.timeEstimate || '1h',
      completed: false,
      type: newTask.type
    };
    
    setTasks([...tasks, task]);
    setNewTask({
      title: '',
      subject: '',
      priority: 'medium',
      dueDate: '',
      timeEstimate: '',
      type: 'assignment'
    });
    setShowAddTask(false);
  };

  const toggleTaskCompletion = (taskId: number) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
  };

  const upcomingExams = [
    { subject: 'Data Structures', date: '2025-01-25', type: 'Final Exam' },
    { subject: 'Machine Learning', date: '2025-02-02', type: 'Mid-term' },
    { subject: 'Database Systems', date: '2025-02-10', type: 'Quiz' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Study Planner</h1>
          <p className="text-gray-600 mt-1">Organize your academic schedule and track progress</p>
        </div>
        <button
          onClick={() => setShowAddTask(true)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl hover:shadow-lg transition-all duration-200"
        >
          <Plus className="h-4 w-4" />
          Add Task
        </button>
      </div>

      {/* View Toggle */}
      <div className="flex items-center gap-4">
        <div className="flex bg-white/60 backdrop-blur-sm rounded-xl p-1 border border-white/20">
          {['today', 'week', 'month'].map((view) => (
            <button
              key={view}
              onClick={() => setActiveView(view)}
              className={`px-4 py-2 rounded-lg transition-all duration-200 capitalize ${
                activeView === view
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              {view}
            </button>
          ))}
        </div>
        
        <div className="flex items-center gap-2 ml-auto">
          <div className="relative">
            <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search tasks..."
              className="pl-10 pr-4 py-2 bg-white/60 backdrop-blur-sm rounded-xl border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            />
          </div>
          <button className="p-2 bg-white/60 backdrop-blur-sm rounded-xl border border-white/20 hover:bg-white/80 transition-all">
            <Filter className="h-4 w-4 text-gray-600" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Tasks List */}
        <div className="lg:col-span-2">
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Today's Tasks</h2>
            <div className="space-y-3">
              {tasks.map((task) => (
                <div
                  key={task.id}
                  className={`p-4 rounded-xl border transition-all duration-200 hover:shadow-md ${
                    task.completed
                      ? 'bg-green-50 border-green-200'
                      : task.priority === 'high'
                      ? 'bg-red-50 border-red-200'
                      : 'bg-gray-50 border-gray-200'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={task.completed}
                      className="w-5 h-5 text-blue-600 rounded mt-1"
                      onChange={() => toggleTaskCompletion(task.id)}
                    />
                    <div className="flex-1">
                      <h3 className={`font-semibold ${task.completed ? 'text-gray-500 line-through' : 'text-gray-900'}`}>
                        {task.title}
                      </h3>
                      <p className="text-sm text-gray-600 mt-1">{task.subject}</p>
                      <div className="flex items-center gap-4 mt-2">
                        <div className="flex items-center gap-1 text-xs text-gray-500">
                          <Calendar className="h-3 w-3" />
                          {task.dueDate}
                        </div>
                        <div className="flex items-center gap-1 text-xs text-gray-500">
                          <Clock className="h-3 w-3" />
                          {task.timeEstimate}
                        </div>
                        <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                          task.priority === 'high' ? 'bg-red-100 text-red-700' :
                          task.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>
                          <Flag className="h-3 w-3 inline mr-1" />
                          {task.priority}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Exam Countdown */}
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-gradient-to-br from-red-500 to-pink-500 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-white" />
              </div>
              <h2 className="text-lg font-bold text-gray-900">Exam Countdown</h2>
            </div>
            <div className="space-y-3">
              {upcomingExams.map((exam, index) => (
                <div key={index} className="p-3 bg-gradient-to-r from-red-50 to-pink-50 rounded-xl border border-red-100">
                  <h3 className="font-semibold text-gray-900">{exam.subject}</h3>
                  <p className="text-sm text-gray-600">{exam.type}</p>
                  <p className="text-xs text-red-600 font-medium mt-1">{exam.date}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Study Schedule */}
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg">
                <BookOpen className="h-5 w-5 text-white" />
              </div>
              <h2 className="text-lg font-bold text-gray-900">Auto Schedule</h2>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-600">9:00 AM - 10:30 AM</span>
                <span className="font-medium">Data Structures</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-600">11:00 AM - 12:00 PM</span>
                <span className="font-medium">Break & Review</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-600">2:00 PM - 4:00 PM</span>
                <span className="font-medium">ML Assignment</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-gray-600">4:30 PM - 5:30 PM</span>
                <span className="font-medium">Database Quiz Prep</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Add Task Modal - Simplified for MVP */}
      {showAddTask && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md mx-4">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Add New Task</h3>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Task title..."
                value={newTask.title}
                onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              />
              <input
                type="text"
                placeholder="Subject (optional)..."
                value={newTask.subject}
                onChange={(e) => setNewTask({...newTask, subject: e.target.value})}
                className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              />
              <select 
                value={newTask.priority}
                onChange={(e) => setNewTask({...newTask, priority: e.target.value})}
                className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              >
                <option value="low">Low Priority</option>
                <option value="medium">Medium Priority</option>
                <option value="high">High Priority</option>
              </select>
              <input
                type="date"
                value={newTask.dueDate}
                onChange={(e) => setNewTask({...newTask, dueDate: e.target.value})}
                className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              />
              <input
                type="text"
                placeholder="Time estimate (e.g., 2h, 30min)..."
                value={newTask.timeEstimate}
                onChange={(e) => setNewTask({...newTask, timeEstimate: e.target.value})}
                className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              />
              <select 
                value={newTask.type}
                onChange={(e) => setNewTask({...newTask, type: e.target.value})}
                className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              >
                <option value="assignment">Assignment</option>
                <option value="study">Study Session</option>
                <option value="exam">Exam Preparation</option>
                <option value="project">Project Work</option>
              </select>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowAddTask(false)}
                className="flex-1 px-4 py-2 text-gray-600 border border-gray-200 rounded-xl hover:bg-gray-50 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleAddTask}
                className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl hover:shadow-lg transition-all"
              >
                Add Task
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
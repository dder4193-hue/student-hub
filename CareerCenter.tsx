import React, { useState } from 'react';
import { 
  Briefcase, 
  FileText, 
  Award, 
  TrendingUp, 
  Target,
  CheckCircle,
  Clock,
  Users,
  BookOpen,
  Star
} from 'lucide-react';

export const CareerCenter: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const careerScore = 78;
  const completedModules = 12;
  const totalModules = 18;

  const mockTests = [
    { name: 'Aptitude Test', score: 85, completed: true, time: '45 min' },
    { name: 'Logical Reasoning', score: 92, completed: true, time: '30 min' },
    { name: 'Technical Skills', score: null, completed: false, time: '60 min' },
    { name: 'Communication', score: null, completed: false, time: '25 min' },
  ];

  const companies = [
    { name: 'Google', tests: 3, difficulty: 'Hard' },
    { name: 'Microsoft', tests: 2, difficulty: 'Medium' },
    { name: 'Amazon', tests: 4, difficulty: 'Hard' },
    { name: 'Flipkart', tests: 2, difficulty: 'Medium' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Career Center</h1>
          <p className="text-gray-600 mt-1">Prepare for your dream job and track your progress</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-100 to-teal-100 rounded-xl border border-green-200">
          <Star className="h-4 w-4 text-green-600" />
          <span className="text-green-800 font-medium">Career Score: {careerScore}%</span>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex bg-white/60 backdrop-blur-sm rounded-xl p-1 border border-white/20 w-fit">
        {[
          { id: 'overview', label: 'Overview' },
          { id: 'tests', label: 'Practice Tests' },
          { id: 'resume', label: 'Resume Builder' },
          { id: 'interview', label: 'Interview Prep' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-lg transition-all duration-200 ${
              activeTab === tab.id
                ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-md'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Career Progress */}
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Career Readiness Progress</h2>
            
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium text-gray-900">Overall Progress</span>
                <span className="text-orange-600 font-bold">{Math.round((completedModules / totalModules) * 100)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className="bg-gradient-to-r from-orange-500 to-red-500 h-3 rounded-full transition-all duration-500" 
                  style={{ width: `${(completedModules / totalModules) * 100}%` }}
                ></div>
              </div>
              <div className="text-sm text-gray-600 mt-1">{completedModules} of {totalModules} modules completed</div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl">
                <div className="p-2 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg w-fit mx-auto mb-2">
                  <Award className="h-5 w-5 text-white" />
                </div>
                <div className="text-2xl font-bold text-gray-900">15</div>
                <div className="text-sm text-gray-600">Skills Learned</div>
              </div>
              
              <div className="text-center p-4 bg-gradient-to-br from-green-50 to-teal-50 rounded-xl">
                <div className="p-2 bg-gradient-to-br from-green-500 to-teal-500 rounded-lg w-fit mx-auto mb-2">
                  <Target className="h-5 w-5 text-white" />
                </div>
                <div className="text-2xl font-bold text-gray-900">8</div>
                <div className="text-sm text-gray-600">Tests Passed</div>
              </div>
            </div>
          </div>

          {/* Skill Assessment */}
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Skill Assessment</h2>
            
            <div className="space-y-4">
              {[
                { skill: 'Technical Skills', level: 85, color: 'blue' },
                { skill: 'Communication', level: 72, color: 'green' },
                { skill: 'Problem Solving', level: 90, color: 'purple' },
                { skill: 'Leadership', level: 65, color: 'orange' },
              ].map((item, index) => (
                <div key={index}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-medium text-gray-900">{item.skill}</span>
                    <span className="text-sm font-bold text-gray-700">{item.level}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`bg-gradient-to-r h-2 rounded-full transition-all duration-500 ${
                        item.color === 'blue' ? 'from-blue-500 to-blue-600' :
                        item.color === 'green' ? 'from-green-500 to-green-600' :
                        item.color === 'purple' ? 'from-purple-500 to-purple-600' :
                        'from-orange-500 to-orange-600'
                      }`}
                      style={{ width: `${item.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'tests' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Practice Tests */}
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Practice Tests</h2>
            
            <div className="space-y-4">
              {mockTests.map((test, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${
                      test.completed 
                        ? 'bg-green-100 text-green-600' 
                        : 'bg-blue-100 text-blue-600'
                    }`}>
                      {test.completed ? 
                        <CheckCircle className="h-5 w-5" /> : 
                        <Clock className="h-5 w-5" />
                      }
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{test.name}</h3>
                      <p className="text-sm text-gray-600">{test.time} • {test.completed ? 'Completed' : 'Not Started'}</p>
                    </div>
                  </div>
                  {test.completed ? (
                    <div className="text-right">
                      <div className="font-bold text-green-600">{test.score}%</div>
                      <div className="text-xs text-gray-500">Score</div>
                    </div>
                  ) : (
                    <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg hover:shadow-md transition-all">
                      Start Test
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Company-specific Tests */}
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Company Preparation</h2>
            
            <div className="space-y-4">
              {companies.map((company, index) => (
                <div key={index} className="p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-900">{company.name}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      company.difficulty === 'Hard' 
                        ? 'bg-red-100 text-red-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {company.difficulty}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">{company.tests} practice tests</span>
                    <button className="px-3 py-1 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg text-sm hover:shadow-md transition-all">
                      Practice Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'resume' && (
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
          <div className="text-center py-12">
            <div className="p-4 bg-gradient-to-br from-orange-500 to-red-500 rounded-full w-fit mx-auto mb-4">
              <FileText className="h-8 w-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Resume Builder</h2>
            <p className="text-gray-600 mb-6">Create a professional resume with our AI-powered builder</p>
            <button className="px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl hover:shadow-lg transition-all">
              Start Building Resume
            </button>
          </div>
        </div>
      )}

      {activeTab === 'interview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Interview Topics</h2>
            <div className="space-y-3">
              {[
                'Data Structures & Algorithms',
                'System Design Basics',
                'Behavioral Questions',
                'Technical Problem Solving',
                'Company Culture Fit'
              ].map((topic, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <BookOpen className="h-4 w-4 text-blue-600" />
                    <span className="font-medium text-gray-900">{topic}</span>
                  </div>
                  <button className="text-blue-600 text-sm font-medium hover:text-blue-700">
                    Study
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Mock Interviews</h2>
            <div className="text-center py-8">
              <div className="p-4 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full w-fit mx-auto mb-4">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">AI Mock Interview</h3>
              <p className="text-gray-600 mb-4">Practice with our AI interviewer and get instant feedback</p>
              <button className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:shadow-lg transition-all">
                Start Mock Interview
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Career Insights */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-6 text-white">
        <div className="flex items-center gap-3 mb-4">
          <TrendingUp className="h-6 w-6" />
          <h2 className="text-xl font-bold">Career Insights</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
            <h3 className="font-semibold mb-2">Job Market Trends</h3>
            <p className="text-sm opacity-90">AI/ML and Data Science roles are seeing 40% growth this year.</p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
            <h3 className="font-semibold mb-2">Skill Recommendation</h3>
            <p className="text-sm opacity-90">Focus on cloud technologies and system design for better opportunities.</p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
            <h3 className="font-semibold mb-2">Interview Tips</h3>
            <p className="text-sm opacity-90">Practice behavioral questions - they account for 30% of final decisions.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
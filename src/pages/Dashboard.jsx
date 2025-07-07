import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, BookOpen, FileText, Settings, TrendingUp, Edit, Trash2, GraduationCap, Star, Users } from 'lucide-react';
import { subjectsAPI, questionsAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      fetchSubjects();
    }
  }, [user]);

  const fetchSubjects = async () => {
    try {
      const subjectsData = await subjectsAPI.getAll(user.id);
      
      // Get question counts for each subject
      const subjectsWithCounts = await Promise.all(
        subjectsData.map(async (subject) => {
          const questions = await questionsAPI.getBySubjectId(subject.id);
          return {
            ...subject,
            questionCount: questions.length,
            questions16M: questions.filter(q => q.marks === 16).length,
            highImportanceQuestions: questions.filter(q => q.importance >= 4).length
          };
        })
      );

      setSubjects(subjectsWithCounts);
    } catch (error) {
      console.error('Error fetching subjects:', error);
      toast.error('Failed to load subjects');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteSubject = async (id) => {
    if (!confirm('Are you sure you want to delete this subject? All questions will also be deleted.')) {
      return;
    }

    try {
      await subjectsAPI.delete(id);
      setSubjects(subjects.filter(s => s.id !== id));
      toast.success('Subject deleted successfully');
    } catch (error) {
      console.error('Error deleting subject:', error);
      toast.error('Failed to delete subject');
    }
  };

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="loading-dots">
          <div></div>
          <div></div>
          <div></div>
        </div>
      </div>
    );
  }

  const totalQuestions = subjects.reduce((total, subject) => total + subject.questionCount, 0);
  const total16MQuestions = subjects.reduce((total, subject) => total + subject.questions16M, 0);
  const totalHighImportance = subjects.reduce((total, subject) => total + subject.highImportanceQuestions, 0);

  return (
    <div className="h-screen overflow-y-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 page-transition">
        <div className="mb-6 animate-slide-up">
          <div className="flex items-center space-x-4 mb-4">
            <div className="p-3 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl animate-glow">
              <GraduationCap className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold gradient-text">Dashboard</h1>
              <p className="text-gray-400 mt-1">Welcome back, {user?.name}! Manage your question banks and generate professional papers.</p>
            </div>
          </div>
        </div>

        {/* Enhanced Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="card animate-scale-in" style={{ animationDelay: '0.1s' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-400">Total Subjects</p>
                <p className="text-2xl font-bold text-gray-100">{subjects.length}</p>
              </div>
              <div className="p-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl">
                <BookOpen className="h-5 w-5 text-white" />
              </div>
            </div>
          </div>

          <div className="card animate-scale-in" style={{ animationDelay: '0.2s' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-400">Total Questions</p>
                <p className="text-2xl font-bold text-gray-100">{totalQuestions}</p>
              </div>
              <div className="p-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl">
                <FileText className="h-5 w-5 text-white" />
              </div>
            </div>
          </div>

          <div className="card animate-scale-in" style={{ animationDelay: '0.3s' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-400">Essay Questions</p>
                <p className="text-2xl font-bold text-gray-100">{total16MQuestions}</p>
                <span className="inline-block mt-1 px-2 py-1 bg-purple-500/20 text-purple-300 text-xs rounded-full">
                  16 Mark Questions
                </span>
              </div>
              <div className="p-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl">
                <TrendingUp className="h-5 w-5 text-white" />
              </div>
            </div>
          </div>

          <div className="card animate-scale-in" style={{ animationDelay: '0.4s' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-400">High Importance</p>
                <p className="text-2xl font-bold text-gray-100">{totalHighImportance}</p>
              </div>
              <div className="p-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl">
                <Star className="h-5 w-5 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <Link
            to="/subjects/new"
            className="group relative overflow-hidden bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 text-white hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl animate-scale-in"
            style={{ animationDelay: '0.5s' }}
          >
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center">
              <div className="p-3 bg-white/20 rounded-2xl mr-4 group-hover:rotate-12 transition-transform duration-300">
                <Plus className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-1">Create New Subject</h3>
                <p className="text-indigo-100 text-sm">Add a new subject to organize your questions</p>
              </div>
            </div>
          </Link>

          <Link
            to="/generate"
            className="group relative overflow-hidden bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl p-6 text-white hover:from-emerald-700 hover:to-teal-700 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl animate-scale-in"
            style={{ animationDelay: '0.6s' }}
          >
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center">
              <div className="p-3 bg-white/20 rounded-2xl mr-4 group-hover:rotate-12 transition-transform duration-300">
                <FileText className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-1">Generate Question Paper</h3>
                <p className="text-emerald-100 text-sm">Create professional question papers with smart distribution</p>
              </div>
            </div>
          </Link>
        </div>

        {/* Enhanced Subjects List */}
        <div className="card-dark animate-slide-up" style={{ animationDelay: '0.7s' }}>
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-700/50">
            <h2 className="text-xl font-bold text-gray-100">Your Subjects</h2>
            <div className="flex items-center space-x-2 text-sm text-gray-400">
              <Users className="h-4 w-4 text-indigo-400" />
              <span>Professional question management</span>
            </div>
          </div>

          {subjects.length === 0 ? (
            <div className="p-8 text-center">
              <div className="animate-float">
                <BookOpen className="h-12 w-12 text-gray-500 mx-auto mb-4" />
              </div>
              <h3 className="text-lg font-medium text-gray-100 mb-2">No subjects yet</h3>
              <p className="text-gray-400 mb-6">Create your first subject to start building professional question banks.</p>
              <Link
                to="/subjects/new"
                className="btn-primary inline-flex items-center"
              >
                <Plus className="h-4 w-4 mr-2" />
                Create Subject
              </Link>
            </div>
          ) : (
            <div className="max-h-96 overflow-y-auto">
              <div className="divide-y divide-gray-700/50">
                {subjects.map((subject, index) => (
                  <div 
                    key={subject.id} 
                    className="p-4 hover:bg-gray-700/30 transition-all duration-300 group card-transition"
                    style={{ animationDelay: `${0.8 + index * 0.1}s` }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-bold text-gray-100 group-hover:gradient-text transition-all duration-300">
                            {subject.name}
                          </h3>
                          {subject.questions16M > 0 && (
                            <span className="px-2 py-1 bg-purple-500/20 text-purple-300 text-xs rounded-full border border-purple-500/30">
                              {subject.questions16M} Essay Questions
                            </span>
                          )}
                        </div>
                        <p className="text-gray-300 mb-2 text-sm">{subject.description}</p>
                        <div className="flex items-center space-x-4 text-xs">
                          <div className="flex items-center space-x-1">
                            <FileText className="h-3 w-3 text-blue-400" />
                            <span className="text-gray-300">{subject.questionCount} questions</span>
                          </div>
                          {subject.questions16M > 0 && (
                            <div className="flex items-center space-x-1">
                              <TrendingUp className="h-3 w-3 text-purple-400" />
                              <span className="text-purple-300">{subject.questions16M} × 16M</span>
                            </div>
                          )}
                          {subject.highImportanceQuestions > 0 && (
                            <div className="flex items-center space-x-1">
                              <Star className="h-3 w-3 text-indigo-400" />
                              <span className="text-indigo-300">{subject.highImportanceQuestions} high importance</span>
                            </div>
                          )}
                          <span className="text-gray-500">
                            Created {new Date(subject.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Link
                          to={`/subjects/${subject.id}/questions`}
                          className="btn-secondary text-xs px-3 py-2"
                        >
                          Manage Questions
                        </Link>
                        <Link
                          to={`/subjects/${subject.id}/edit`}
                          className="p-2 text-gray-400 hover:text-blue-400 hover:bg-blue-500/10 rounded-xl transition-all duration-300"
                        >
                          <Edit className="h-4 w-4" />
                        </Link>
                        <button
                          onClick={() => handleDeleteSubject(subject.id)}
                          className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-all duration-300"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
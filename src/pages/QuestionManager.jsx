import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Plus, Edit, Trash2, Search, Filter, Star, Sparkles } from 'lucide-react';
import { questionsAPI, subjectsAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';

const QuestionManager = () => {
  const [questions, setQuestions] = useState([]);
  const [subject, setSubject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterMarks, setFilterMarks] = useState('');
  const [filterImportance, setFilterImportance] = useState('');
  const { subjectId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    if (subjectId) {
      fetchData();
    }
  }, [subjectId]);

  const fetchData = async () => {
    try {
      const [subjectData, questionsData] = await Promise.all([
        subjectsAPI.getById(subjectId),
        questionsAPI.getBySubjectId(subjectId)
      ]);

      setSubject(subjectData);
      setQuestions(questionsData);
    } catch (error) {
      console.error('Error fetching data:', error);
      toast.error('Failed to load questions');
      navigate('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteQuestion = async (id) => {
    if (!confirm('Are you sure you want to delete this question?')) {
      return;
    }

    try {
      await questionsAPI.delete(id);
      setQuestions(questions.filter(q => q.id !== id));
      toast.success('Question deleted successfully');
    } catch (error) {
      console.error('Error deleting question:', error);
      toast.error('Failed to delete question');
    }
  };

  const filteredQuestions = questions.filter(question => {
    const matchesSearch = question.question.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesMarks = filterMarks === '' || question.marks === Number(filterMarks);
    const matchesImportance = filterImportance === '' || question.importance === Number(filterImportance);
    
    return matchesSearch && matchesMarks && matchesImportance;
  });

  const getImportanceColor = (importance) => {
    switch (importance) {
      case 1:
      case 2:
        return 'importance-1';
      case 3:
        return 'importance-3';
      case 4:
        return 'importance-4';
      case 5:
        return 'importance-5';
      default:
        return 'importance-1';
    }
  };

  const getMarksColor = (marks) => {
    switch (marks) {
      case 2:
        return 'bg-green-500/20 text-green-300 border-green-500/30';
      case 4:
        return 'bg-blue-500/20 text-blue-300 border-blue-500/30';
      case 8:
        return 'bg-purple-500/20 text-purple-300 border-purple-500/30';
      case 16:
        return 'bg-gradient-to-r from-yellow-500/20 to-orange-500/20 text-yellow-300 border-yellow-500/30';
      default:
        return 'bg-gray-500/20 text-gray-300 border-gray-500/30';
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

  const questions16M = questions.filter(q => q.marks === 16).length;
  const highImportanceQuestions = questions.filter(q => q.importance >= 4).length;

  return (
    <div className="h-screen overflow-y-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 animate-fade-in">
        <div className="mb-6 animate-slide-up">
          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center text-gray-400 hover:text-white transition-colors mb-4 text-sm"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </button>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold gradient-text">{subject?.name} Questions</h1>
                <div className="flex items-center space-x-4 mt-1 text-sm">
                  <span className="text-gray-300">{questions.length} total questions</span>
                  {questions16M > 0 && (
                    <div className="flex items-center space-x-1">
                      <span className="text-yellow-300">{questions16M} essay questions</span>
                    </div>
                  )}
                  {highImportanceQuestions > 0 && (
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 text-purple-400" />
                      <span className="text-purple-300">{highImportanceQuestions} high importance</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
            <Link
              to={`/subjects/${subjectId}/questions/new`}
              className="btn-primary flex items-center"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Questions
            </Link>
          </div>
        </div>

        {/* Enhanced Filters */}
        <div className="glass rounded-2xl p-4 mb-6 animate-scale-in" style={{ animationDelay: '0.2s' }}>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Search questions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2.5 rounded-xl"
              />
            </div>
            
            <select
              value={filterMarks}
              onChange={(e) => setFilterMarks(e.target.value)}
              className="px-3 py-2.5 rounded-xl"
            >
              <option value="">All Marks</option>
              <option value="2">2 Marks</option>
              <option value="4">4 Marks</option>
              <option value="8">8 Marks</option>
              <option value="16">16 Marks</option>
            </select>

            <select
              value={filterImportance}
              onChange={(e) => setFilterImportance(e.target.value)}
              className="px-3 py-2.5 rounded-xl"
            >
              <option value="">All Importance</option>
              <option value="1">Importance 1</option>
              <option value="2">Importance 2</option>
              <option value="3">Importance 3</option>
              <option value="4">Importance 4</option>
              <option value="5">Importance 5</option>
            </select>

            <div className="flex items-center text-sm text-gray-400">
              <Filter className="h-4 w-4 mr-2" />
              {filteredQuestions.length} of {questions.length} questions
            </div>
          </div>
        </div>

        {/* Enhanced Questions List */}
        <div className="glass-dark rounded-2xl animate-slide-up" style={{ animationDelay: '0.3s' }}>
          {filteredQuestions.length === 0 ? (
            <div className="p-8 text-center">
              <div className="animate-float">
                <Sparkles className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              </div>
              <h3 className="text-lg font-medium text-white mb-2">
                {questions.length === 0 ? 'No questions yet' : 'No questions match your filters'}
              </h3>
              <p className="text-gray-400 mb-6">
                {questions.length === 0 
                  ? 'Start building your intelligent question bank by adding your first question.'
                  : 'Try adjusting your search or filter criteria.'
                }
              </p>
              {questions.length === 0 && (
                <Link
                  to={`/subjects/${subjectId}/questions/new`}
                  className="btn-primary inline-flex items-center"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add First Question
                </Link>
              )}
            </div>
          ) : (
            <div className="max-h-96 overflow-y-auto">
              <div className="divide-y divide-white/10">
                {filteredQuestions.map((question, index) => (
                  <div 
                    key={question.id} 
                    className="p-4 hover:bg-white/5 transition-all duration-300 group animate-slide-up"
                    style={{ animationDelay: `${0.4 + index * 0.05}s` }}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <span className={`px-2 py-1 rounded-full text-xs font-bold border ${getMarksColor(question.marks)}`}>
                            {question.marks}M
                          </span>
                          <span className={`px-2 py-1 rounded-full text-xs font-bold text-white ${getImportanceColor(question.importance)}`}>
                            Importance {question.importance}
                            {question.importance >= 4 && (
                              <Star className="inline h-3 w-3 ml-1" />
                            )}
                          </span>
                          {question.marks === 16 && (
                            <span className="px-2 py-1 bg-indigo-500/20 text-indigo-300 text-xs rounded-full border border-indigo-500/30">
                              Auto-Subdivided
                            </span>
                          )}
                        </div>
                        <p className="text-white mb-2 leading-relaxed group-hover:text-gray-100 transition-colors text-sm">
                          {question.question}
                        </p>
                        <div className="flex items-center space-x-4 text-xs text-gray-400">
                          <span>Added {new Date(question.createdAt).toLocaleDateString()}</span>
                          {question.marks === 16 && (
                            <span className="text-yellow-400">
                              • Will be subdivided based on importance in question papers
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 ml-4">
                        <Link
                          to={`/subjects/${subjectId}/questions/${question.id}/edit`}
                          className="p-2 text-gray-400 hover:text-blue-400 hover:bg-blue-500/10 rounded-xl transition-all duration-300"
                        >
                          <Edit className="h-4 w-4" />
                        </Link>
                        <button
                          onClick={() => handleDeleteQuestion(question.id)}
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

export default QuestionManager;
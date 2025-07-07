import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm, useFieldArray } from 'react-hook-form';
import { ArrowLeft, Save, Plus, Trash2, BookOpen, Star, Sparkles } from 'lucide-react';
import { questionsAPI, subjectsAPI } from '../services/api';
import toast from 'react-hot-toast';

const QuestionForm = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [subject, setSubject] = useState(null);
  const { subjectId, questionId } = useParams();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors }, control, setValue, watch } = useForm({
    defaultValues: {
      questions: [{ question: '', marks: '', importance: '' }]
    }
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'questions'
  });

  const watchedQuestions = watch('questions');

  useEffect(() => {
    if (subjectId) {
      fetchSubject();
    }
    if (questionId) {
      setIsEditing(true);
      fetchQuestion();
    }
  }, [subjectId, questionId]);

  const fetchSubject = async () => {
    try {
      const subjectData = await subjectsAPI.getById(subjectId);
      setSubject(subjectData);
    } catch (error) {
      console.error('Error fetching subject:', error);
      toast.error('Failed to load subject');
      navigate('/dashboard');
    }
  };

  const fetchQuestion = async () => {
    try {
      const questions = await questionsAPI.getBySubjectId(subjectId);
      const question = questions.find(q => q.id === questionId);
      
      if (!question) {
        throw new Error('Question not found');
      }

      setValue('questions', [{
        question: question.question,
        marks: question.marks,
        importance: question.importance
      }]);
    } catch (error) {
      console.error('Error fetching question:', error);
      toast.error('Failed to load question');
      navigate(`/subjects/${subjectId}/questions`);
    }
  };

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      if (isEditing) {
        const questionData = data.questions[0];
        await questionsAPI.update(questionId, questionData);
        toast.success('Question updated successfully!');
      } else {
        // Create multiple questions
        const promises = data.questions.map(questionData => 
          questionsAPI.create({
            ...questionData,
            subjectId: subjectId,
            marks: Number(questionData.marks),
            importance: Number(questionData.importance)
          })
        );
        
        await Promise.all(promises);
        toast.success(`${data.questions.length} question(s) created successfully!`);
      }

      navigate(`/subjects/${subjectId}/questions`);
    } catch (error) {
      console.error('Error saving question:', error);
      toast.error(error.message || 'Failed to save question');
    } finally {
      setIsLoading(false);
    }
  };

  const addQuestion = () => {
    append({ question: '', marks: '', importance: '' });
  };

  const removeQuestion = (index) => {
    if (fields.length > 1) {
      remove(index);
    }
  };

  const getImportanceInfo = (importance, marks) => {
    if (marks !== '16') return '';
    
    switch (importance) {
      case '5':
      case '4':
        return 'High importance - Will remain as single 16M question';
      case '3':
      case '2':
      case '1':
        return 'Lower importance - Will be subdivided into 8M + 8M parts';
      default:
        return '';
    }
  };

  return (
    <div className="h-screen overflow-y-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 animate-fade-in">
        <div className="mb-6 animate-slide-up">
          <button
            onClick={() => navigate(`/subjects/${subjectId}/questions`)}
            className="flex items-center text-gray-400 hover:text-white transition-colors mb-3 text-sm"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to Questions
          </button>
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl">
              <BookOpen className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold gradient-text">
                {isEditing ? 'Edit Question' : 'Add Questions'}
              </h1>
              <p className="text-sm text-gray-400">
                {isEditing ? 'Update question details' : `Add questions to ${subject?.name}`}
              </p>
            </div>
          </div>
        </div>

        <div className="glass rounded-2xl p-6 animate-scale-in" style={{ animationDelay: '0.2s' }}>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Header Row */}
            <div className="grid grid-cols-12 gap-3 text-xs font-medium text-gray-400 uppercase tracking-wide pb-2 border-b border-white/10">
              <div className="col-span-6">Question</div>
              <div className="col-span-2">Marks</div>
              <div className="col-span-2">Importance</div>
              <div className="col-span-2">Actions</div>
            </div>

            {/* Question Rows */}
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {fields.map((field, index) => {
                const currentQuestion = watchedQuestions?.[index] || {};
                
                return (
                  <div 
                    key={field.id} 
                    className="grid grid-cols-12 gap-3 items-start p-4 glass-dark rounded-xl hover:bg-white/10 transition-all duration-300 animate-slide-up"
                    style={{ animationDelay: `${0.3 + index * 0.1}s` }}
                  >
                    <div className="col-span-6">
                      <textarea
                        {...register(`questions.${index}.question`, { required: 'Question is required' })}
                        rows={3}
                        className="w-full px-3 py-2 text-sm rounded-lg resize-none"
                        placeholder="Enter your question..."
                      />
                      {errors.questions?.[index]?.question && (
                        <p className="mt-1 text-xs text-red-400">{errors.questions[index].question.message}</p>
                      )}
                    </div>

                    <div className="col-span-2">
                      <select
                        {...register(`questions.${index}.marks`, { required: 'Marks required' })}
                        className="w-full px-3 py-2 text-sm rounded-lg"
                      >
                        <option value="">Select</option>
                        <option value="2">2M</option>
                        <option value="4">4M</option>
                        <option value="8">8M</option>
                        <option value="16">16M</option>
                      </select>
                      {errors.questions?.[index]?.marks && (
                        <p className="mt-1 text-xs text-red-400">{errors.questions[index].marks.message}</p>
                      )}
                    </div>

                    <div className="col-span-2">
                      <select
                        {...register(`questions.${index}.importance`, { required: 'Importance required' })}
                        className="w-full px-3 py-2 text-sm rounded-lg"
                      >
                        <option value="">Select</option>
                        <option value="1">1 - Low</option>
                        <option value="2">2 - Below Avg</option>
                        <option value="3">3 - Average</option>
                        <option value="4">4 - High</option>
                        <option value="5">5 - Very High</option>
                      </select>
                      {currentQuestion.marks === '16' && currentQuestion.importance && (
                        <p className="text-xs text-yellow-400 mt-1">
                          {getImportanceInfo(currentQuestion.importance, currentQuestion.marks)}
                        </p>
                      )}
                      {errors.questions?.[index]?.importance && (
                        <p className="mt-1 text-xs text-red-400">{errors.questions[index].importance.message}</p>
                      )}
                    </div>

                    <div className="col-span-2 flex items-center space-x-2">
                      {!isEditing && (
                        <button
                          type="button"
                          onClick={addQuestion}
                          className="p-2 text-blue-400 hover:bg-blue-500/10 rounded-lg transition-all duration-300 group"
                          title="Add question"
                        >
                          <Plus className="h-4 w-4 group-hover:scale-110 transition-transform duration-300" />
                        </button>
                      )}
                      {fields.length > 1 && !isEditing && (
                        <button
                          type="button"
                          onClick={() => removeQuestion(index)}
                          className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-all duration-300 group"
                          title="Remove question"
                        >
                          <Trash2 className="h-4 w-4 group-hover:scale-110 transition-transform duration-300" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Enhanced Importance Guide */}
            <div className="glass-dark rounded-xl p-4 mt-6 animate-slide-up" style={{ animationDelay: '0.5s' }}>
              <div className="flex items-center space-x-2 mb-3">
                <Sparkles className="h-4 w-4 text-purple-400" />
                <h4 className="text-sm font-semibold text-white">Smart Question System</h4>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="text-xs font-medium text-gray-300 mb-2">Importance Levels:</h5>
                  <div className="space-y-1 text-xs">
                    <div className="flex items-center space-x-2">
                      <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
                      <span className="text-gray-400"><strong>1-2:</strong> Basic concepts, rarely asked</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
                      <span className="text-blue-300"><strong>3:</strong> Standard questions, moderate frequency</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="w-2 h-2 bg-purple-400 rounded-full"></span>
                      <span className="text-purple-300"><strong>4:</strong> Important topics, frequently asked</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="w-2 h-2 bg-yellow-400 rounded-full"></span>
                      <span className="text-yellow-300"><strong>5:</strong> Critical concepts, always in exams</span>
                    </div>
                  </div>
                </div>
                <div>
                  <h5 className="text-xs font-medium text-gray-300 mb-2">16M Question Intelligence:</h5>
                  <div className="space-y-1 text-xs text-gray-400">
                    <p>• <strong className="text-yellow-400">High importance (4-5):</strong> Kept as single 16M questions</p>
                    <p>• <strong className="text-blue-400">Lower importance (1-3):</strong> Split into 8M + 8M parts</p>
                    <p>• <strong className="text-green-400">Smart formatting:</strong> Subdivisions shown as i), ii) in Word export</p>
                    <p>• <strong className="text-purple-400">No repetition:</strong> Each question used only once</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-between pt-4 border-t border-white/10 animate-slide-up" style={{ animationDelay: '0.6s' }}>
              <button
                type="button"
                onClick={() => navigate(`/subjects/${subjectId}/questions`)}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="btn-primary flex items-center"
              >
                {isLoading ? (
                  <div className="loading-dots mr-2">
                    <div></div>
                    <div></div>
                    <div></div>
                  </div>
                ) : (
                  <Save className="h-4 w-4 mr-2" />
                )}
                {isEditing ? 'Update Question' : `Save ${fields.length} Question${fields.length > 1 ? 's' : ''}`}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default QuestionForm;
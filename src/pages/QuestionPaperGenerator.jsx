import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { ArrowLeft, FileText, Download, Eye, GraduationCap, Calculator, Info, Copy } from 'lucide-react';
import { subjectsAPI, questionsAPI, questionPapersAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import { exportToWord, exportMultipleSetsToWord } from '../utils/wordExport';
import toast from 'react-hot-toast';

const QuestionPaperGenerator = () => {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [generatedPapers, setGeneratedPapers] = useState([]);
  const [selectedPaperIndex, setSelectedPaperIndex] = useState(0);
  const { user } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors }, watch, setValue } = useForm();

  const watchedValues = watch();

  useEffect(() => {
    if (user) {
      fetchSubjects();
    }
  }, [user]);

  useEffect(() => {
    // Auto-calculate total marks
    const marks2 = Number(watchedValues.marks2) || 0;
    const marks16 = Number(watchedValues.marks16) || 0;
    
    const total = (marks2 * 2) + (marks16 * 16);
    setValue('totalMarks', total);
  }, [watchedValues.marks2, watchedValues.marks16, setValue]);

  const fetchSubjects = async () => {
    try {
      const subjectsData = await subjectsAPI.getAll(user.id);
      setSubjects(subjectsData);
    } catch (error) {
      console.error('Error fetching subjects:', error);
      toast.error('Failed to load subjects');
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data) => {
    setGenerating(true);
    try {
      const numberOfSets = Number(data.numberOfSets) || 1;
      
      // Validate that selected subjects have enough questions for multiple sets
      const validationErrors = await validateQuestionAvailability(data, numberOfSets);
      if (validationErrors.length > 0) {
        validationErrors.forEach(error => toast.error(error));
        setGenerating(false);
        return;
      }

      const papers = [];
      for (let i = 0; i < numberOfSets; i++) {
        const paper = await questionPapersAPI.generate({
          title: `${data.title} - Set ${String.fromCharCode(65 + i)}`, // A, B, C, etc.
          subjectIds: data.subjectIds,
          totalMarks: Number(data.totalMarks),
          markDistribution: {
            marks2: Number(data.marks2) || 0,
            marks4: 0,
            marks8: 0,
            marks16: Number(data.marks16) || 0
          },
          setNumber: i + 1,
          totalSets: numberOfSets
        });
        papers.push(paper);
      }

      setGeneratedPapers(papers);
      setSelectedPaperIndex(0);
      toast.success(`${numberOfSets} question paper set(s) generated successfully!`);
    } catch (error) {
      console.error('Error generating papers:', error);
      toast.error(error.message || 'Failed to generate question papers');
    } finally {
      setGenerating(false);
    }
  };

  const validateQuestionAvailability = async (data, numberOfSets) => {
    const errors = [];
    
    for (const subjectId of data.subjectIds) {
      const questions = await questionsAPI.getBySubjectId(subjectId);
      const subject = subjects.find(s => s.id === subjectId);
      
      const available = {
        marks2: questions.filter(q => q.marks === 2).length,
        marks16: questions.filter(q => q.marks === 16).length
      };

      const requiredPerSet = {
        marks2: Math.ceil((Number(data.marks2) || 0) / data.subjectIds.length),
        marks16: Math.ceil((Number(data.marks16) || 0) / data.subjectIds.length)
      };

      const totalRequired = {
        marks2: requiredPerSet.marks2 * numberOfSets,
        marks16: requiredPerSet.marks16 * numberOfSets
      };

      if (totalRequired.marks2 > available.marks2) {
        errors.push(`${subject?.name}: Need ${totalRequired.marks2} questions of 2 marks for ${numberOfSets} sets, but only ${available.marks2} available`);
      }
      
      if (totalRequired.marks16 > available.marks16) {
        errors.push(`${subject?.name}: Need ${totalRequired.marks16} questions of 16 marks for ${numberOfSets} sets, but only ${available.marks16} available`);
      }
    }

    return errors;
  };

  const handleExportSingle = () => {
    if (generatedPapers.length > 0) {
      exportToWord(generatedPapers[selectedPaperIndex], subjects);
      toast.success('Question paper exported to Word document!');
    }
  };

  const handleExportAll = () => {
    if (generatedPapers.length > 0) {
      exportMultipleSetsToWord(generatedPapers, subjects);
      toast.success(`All ${generatedPapers.length} sets exported to Word document!`);
    }
  };

  const getSubdivisionInfo = (marks16Count) => {
    if (marks16Count === 0) return null;
    
    return (
      <div className="glass-dark rounded-lg p-4 animate-slide-up" style={{ animationDelay: '0.3s' }}>
        <h4 className="text-sm font-medium text-gray-100 mb-2 flex items-center">
          <Info className="h-4 w-4 mr-1 text-indigo-400" />
          16M Question Intelligence:
        </h4>
        <div className="text-xs text-gray-300 space-y-1">
          <div><strong className="text-indigo-400">High Importance (4-5):</strong> Kept as single 16M questions</div>
          <div><strong className="text-blue-400">Lower Importance (1-3):</strong> Split into 8M + 8M parts</div>
          <div><strong className="text-emerald-400">Smart Export:</strong> Subdivisions shown as i), ii) in Word</div>
          <div><strong className="text-purple-400">Multiple Sets:</strong> No question repetition across sets</div>
        </div>
      </div>
    );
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

  const currentPaper = generatedPapers[selectedPaperIndex];

  return (
    <div className="h-screen overflow-y-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 page-transition">
        <div className="mb-6 animate-slide-up">
          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center text-gray-400 hover:text-gray-100 transition-colors mb-3 text-sm"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to Dashboard
          </button>
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl animate-glow">
              <GraduationCap className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold gradient-text">Professional Question Paper Generator</h1>
              <p className="text-sm text-gray-400">Generate multiple sets with intelligent question distribution</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Configuration Form */}
          <div className="lg:col-span-2 glass rounded-xl p-6 animate-scale-in" style={{ animationDelay: '0.2s' }}>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-100 mb-2">
                  Paper Title
                </label>
                <input
                  {...register('title', { required: 'Paper title is required' })}
                  type="text"
                  className="w-full px-3 py-2 rounded-lg"
                  placeholder="e.g., Mid-term Examination 2024"
                />
                {errors.title && (
                  <p className="mt-1 text-xs text-red-400">{errors.title.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-100 mb-2">
                  Number of Sets
                </label>
                <select
                  {...register('numberOfSets')}
                  className="w-full px-3 py-2 rounded-lg"
                >
                  <option value="1">1 Set</option>
                  <option value="2">2 Sets (A, B)</option>
                  <option value="3">3 Sets (A, B, C)</option>
                  <option value="4">4 Sets (A, B, C, D)</option>
                  <option value="5">5 Sets (A, B, C, D, E)</option>
                </select>
                <p className="text-xs text-gray-400 mt-1">Higher importance questions may repeat across sets</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-100 mb-2">
                  Select Subjects
                </label>
                <div className="grid grid-cols-2 gap-2 max-h-32 overflow-y-auto glass-dark rounded-lg p-3">
                  {subjects.map((subject) => (
                    <label key={subject.id} className="flex items-center text-sm">
                      <input
                        {...register('subjectIds', { required: 'At least one subject must be selected' })}
                        type="checkbox"
                        value={subject.id}
                        className="rounded border-gray-600/50 bg-gray-800/60 text-indigo-600 focus:ring-indigo-500 mr-2"
                      />
                      <span className="text-gray-200">{subject.name}</span>
                    </label>
                  ))}
                </div>
                {errors.subjectIds && (
                  <p className="mt-1 text-xs text-red-400">{errors.subjectIds.message}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-100 mb-2">
                    2 Mark Questions
                  </label>
                  <input
                    {...register('marks2', { min: 0 })}
                    type="number"
                    min="0"
                    className="w-full px-3 py-2 rounded-lg"
                    placeholder="0"
                  />
                  <p className="text-xs text-gray-400 mt-1">Direct 2M questions</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-100 mb-2">
                    16 Mark Questions
                  </label>
                  <input
                    {...register('marks16', { min: 0 })}
                    type="number"
                    min="0"
                    className="w-full px-3 py-2 rounded-lg"
                    placeholder="0"
                  />
                  <p className="text-xs text-gray-400 mt-1">Auto-subdivided based on importance</p>
                </div>
              </div>

              {/* Subdivision Information */}
              {watchedValues.marks16 > 0 && getSubdivisionInfo(watchedValues.marks16)}

              <div className="glass-dark rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-100">Total Marks per Set:</span>
                  <span className="text-xl font-bold text-indigo-400">{watchedValues.totalMarks || 0}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={generating || subjects.length === 0}
                className="w-full btn-primary"
              >
                {generating ? (
                  <div className="loading-dots mr-2">
                    <div></div>
                    <div></div>
                    <div></div>
                  </div>
                ) : (
                  <Copy className="h-4 w-4 mr-2" />
                )}
                {generating ? 'Generating...' : `Generate ${watchedValues.numberOfSets || 1} Set(s)`}
              </button>
            </form>
          </div>

          {/* Preview Panel */}
          <div className="glass rounded-xl p-6 animate-scale-in" style={{ animationDelay: '0.4s' }}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <Eye className="h-4 w-4 text-emerald-400 mr-2" />
                <h2 className="text-lg font-semibold text-gray-100">Preview</h2>
              </div>
              {generatedPapers.length > 0 && (
                <div className="flex items-center space-x-2">
                  <button
                    onClick={handleExportSingle}
                    className="flex items-center px-3 py-1 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 transition-colors"
                  >
                    <Download className="h-3 w-3 mr-1" />
                    Export Set
                  </button>
                  {generatedPapers.length > 1 && (
                    <button
                      onClick={handleExportAll}
                      className="flex items-center px-3 py-1 bg-emerald-600 text-white text-sm rounded-lg hover:bg-emerald-700 transition-colors"
                    >
                      <Download className="h-3 w-3 mr-1" />
                      Export All
                    </button>
                  )}
                </div>
              )}
            </div>

            {generatedPapers.length === 0 ? (
              <div className="text-center py-8">
                <FileText className="h-8 w-8 text-gray-500 mx-auto mb-3" />
                <p className="text-sm text-gray-400">Generate papers to see smart subdivisions</p>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Set Selector */}
                {generatedPapers.length > 1 && (
                  <div className="flex items-center space-x-2 mb-4">
                    <span className="text-sm text-gray-300">View Set:</span>
                    <div className="flex space-x-1">
                      {generatedPapers.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setSelectedPaperIndex(index)}
                          className={`px-3 py-1 text-sm rounded-lg transition-colors ${
                            selectedPaperIndex === index
                              ? 'bg-indigo-600 text-white'
                              : 'bg-gray-700/60 text-gray-300 hover:bg-gray-600/70'
                          }`}
                        >
                          {String.fromCharCode(65 + index)}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="text-center border-b border-gray-700/50 pb-3">
                  <h3 className="font-bold text-gray-100">{currentPaper?.title}</h3>
                  <p className="text-xs text-gray-400 mt-1">Total: {currentPaper?.totalMarks} marks</p>
                </div>

                <div className="question-preview space-y-3 max-h-96 overflow-y-auto">
                  {[2, 4, 8, 16].map((marks) => {
                    const questionsForMarks = currentPaper?.questions.filter(q => q.marks === marks) || [];
                    if (questionsForMarks.length === 0) return null;

                    return (
                      <div key={marks} className="glass-dark rounded-lg p-3">
                        <h4 className="text-sm font-semibold text-gray-100 mb-2 flex items-center">
                          <span className={`marks-indicator marks-${marks} mr-2`}>
                            {marks}M
                          </span>
                          Questions ({questionsForMarks.length})
                          {questionsForMarks.some(q => q.isSubdivision) && (
                            <span className="ml-2 px-2 py-1 bg-indigo-500/20 text-indigo-300 text-xs rounded-full">
                              Auto-subdivided
                            </span>
                          )}
                        </h4>
                        <div className="space-y-2">
                          {questionsForMarks.map((question, index) => (
                            <div key={question.id} className="text-xs text-gray-300 p-2 bg-gray-800/30 rounded">
                              <div className="font-medium text-gray-200 mb-1">
                                {index + 1}. {question.question}
                              </div>
                              {question.isSubdivision && (
                                <div className="text-indigo-400 text-xs">
                                  Part {question.subdivisionIndex} of {question.totalSubdivisions}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuestionPaperGenerator;

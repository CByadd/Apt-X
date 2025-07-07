import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { ArrowLeft, Save, BookOpen } from 'lucide-react';
import { subjectsAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';

const SubjectForm = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { register, handleSubmit, formState: { errors }, setValue } = useForm();

  useEffect(() => {
    if (id) {
      setIsEditing(true);
      fetchSubject();
    }
  }, [id]);

  const fetchSubject = async () => {
    try {
      const subject = await subjectsAPI.getById(id);
      setValue('name', subject.name);
      setValue('description', subject.description);
    } catch (error) {
      console.error('Error fetching subject:', error);
      toast.error('Failed to load subject');
      navigate('/dashboard');
    }
  };

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      if (isEditing) {
        await subjectsAPI.update(id, data);
        toast.success('Subject updated successfully!');
      } else {
        await subjectsAPI.create({
          ...data,
          userId: user.id
        });
        toast.success('Subject created successfully!');
      }

      navigate('/dashboard');
    } catch (error) {
      console.error('Error saving subject:', error);
      toast.error(error.message || 'Failed to save subject');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 page-transition">
      <div className="max-w-2xl w-full">
        <div className="mb-6 animate-slide-up">
          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center text-gray-400 hover:text-white transition-colors mb-4 text-sm"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </button>
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl">
              <BookOpen className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold gradient-text">
                {isEditing ? 'Edit Subject' : 'Create New Subject'}
              </h1>
              <p className="text-gray-400 text-sm">
                {isEditing ? 'Update your subject details' : 'Add a new subject to organize your questions'}
              </p>
            </div>
          </div>
        </div>

        <div className="glass rounded-2xl p-6 animate-scale-in" style={{ animationDelay: '0.2s' }}>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                Subject Name *
              </label>
              <input
                {...register('name', { required: 'Subject name is required' })}
                type="text"
                className="block w-full px-3 py-3 rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all duration-300"
                placeholder="Enter subject name (e.g., Mathematics, Physics)"
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-400">{errors.name.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-300 mb-2">
                Description
              </label>
              <textarea
                {...register('description')}
                rows={4}
                className="block w-full px-3 py-3 rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all duration-300"
                placeholder="Enter a brief description of the subject"
              />
            </div>

            <div className="flex items-center justify-end space-x-4 pt-6 border-t border-gray-700/50">
              <button
                type="button"
                onClick={() => navigate('/dashboard')}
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
                {isEditing ? 'Update Subject' : 'Create Subject'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SubjectForm;
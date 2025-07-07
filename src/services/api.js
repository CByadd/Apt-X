// API service layer - easily switchable between localStorage and backend
import axios from 'axios';
import { populateSampleData } from '../utils/sampleData';

// Configuration
const API_BASE_URL = 'http://localhost:3001/api'; // Change this when switching to backend
const USE_LOCAL_STORAGE = true; // Set to false when switching to backend

// LocalStorage keys
const STORAGE_KEYS = {
  USERS: 'qpg_users',
  CURRENT_USER: 'qpg_current_user',
  SUBJECTS: 'qpg_subjects',
  QUESTIONS: 'qpg_questions',
  QUESTION_PAPERS: 'qpg_question_papers',
  USED_QUESTIONS: 'qpg_used_questions' // Track used questions across sets
};

// Initialize sample data on first load
const initializeSampleData = () => {
  const hasInitialized = localStorage.getItem('qpg_initialized');
  if (!hasInitialized) {
    populateSampleData();
    localStorage.setItem('qpg_initialized', 'true');
  }
};

// Initialize sample data when the module loads
initializeSampleData();

// Utility functions for localStorage
const getFromStorage = (key) => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : [];
};

const saveToStorage = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// Auth API
export const authAPI = {
  async login(email, password) {
    if (USE_LOCAL_STORAGE) {
      const users = getFromStorage(STORAGE_KEYS.USERS);
      const user = users.find(u => u.email === email && u.password === password);
      
      if (!user) {
        throw new Error('Invalid email or password');
      }

      const { password: _, ...userWithoutPassword } = user;
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(userWithoutPassword));
      return userWithoutPassword;
    } else {
      const response = await axios.post(`${API_BASE_URL}/auth/login`, { email, password });
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(response.data.user));
      return response.data.user;
    }
  },

  async register(email, password, name) {
    if (USE_LOCAL_STORAGE) {
      const users = getFromStorage(STORAGE_KEYS.USERS);
      
      if (users.find(u => u.email === email)) {
        throw new Error('User already exists');
      }

      const newUser = {
        id: generateId(),
        email,
        password,
        name,
        createdAt: new Date().toISOString()
      };

      users.push(newUser);
      saveToStorage(STORAGE_KEYS.USERS, users);

      const { password: _, ...userWithoutPassword } = newUser;
      return userWithoutPassword;
    } else {
      const response = await axios.post(`${API_BASE_URL}/auth/register`, { email, password, name });
      return response.data.user;
    }
  },

  async getCurrentUser() {
    const userData = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return userData ? JSON.parse(userData) : null;
  },

  async logout() {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    if (!USE_LOCAL_STORAGE) {
      await axios.post(`${API_BASE_URL}/auth/logout`);
    }
  }
};

// Subjects API
export const subjectsAPI = {
  async getAll(userId) {
    if (USE_LOCAL_STORAGE) {
      const subjects = getFromStorage(STORAGE_KEYS.SUBJECTS);
      // Return all subjects for demo user, or user-specific subjects for others
      if (userId === 'sample_user') {
        return subjects.filter(s => s.userId === 'sample_user');
      }
      return subjects.filter(s => s.userId === userId || s.userId === 'sample_user');
    } else {
      const response = await axios.get(`${API_BASE_URL}/subjects`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      return response.data;
    }
  },

  async getById(id) {
    if (USE_LOCAL_STORAGE) {
      const subjects = getFromStorage(STORAGE_KEYS.SUBJECTS);
      const subject = subjects.find(s => s.id === id);
      if (!subject) throw new Error('Subject not found');
      return subject;
    } else {
      const response = await axios.get(`${API_BASE_URL}/subjects/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      return response.data;
    }
  },

  async create(data) {
    if (USE_LOCAL_STORAGE) {
      const subjects = getFromStorage(STORAGE_KEYS.SUBJECTS);
      const newSubject = {
        ...data,
        id: generateId(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      subjects.push(newSubject);
      saveToStorage(STORAGE_KEYS.SUBJECTS, subjects);
      return newSubject;
    } else {
      const response = await axios.post(`${API_BASE_URL}/subjects`, data, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      return response.data;
    }
  },

  async update(id, data) {
    if (USE_LOCAL_STORAGE) {
      const subjects = getFromStorage(STORAGE_KEYS.SUBJECTS);
      const index = subjects.findIndex(s => s.id === id);
      if (index === -1) throw new Error('Subject not found');
      
      subjects[index] = {
        ...subjects[index],
        ...data,
        updatedAt: new Date().toISOString()
      };
      saveToStorage(STORAGE_KEYS.SUBJECTS, subjects);
      return subjects[index];
    } else {
      const response = await axios.put(`${API_BASE_URL}/subjects/${id}`, data, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      return response.data;
    }
  },

  async delete(id) {
    if (USE_LOCAL_STORAGE) {
      const subjects = getFromStorage(STORAGE_KEYS.SUBJECTS);
      const filteredSubjects = subjects.filter(s => s.id !== id);
      saveToStorage(STORAGE_KEYS.SUBJECTS, filteredSubjects);
      
      // Also delete related questions
      const questions = getFromStorage(STORAGE_KEYS.QUESTIONS);
      const filteredQuestions = questions.filter(q => q.subjectId !== id);
      saveToStorage(STORAGE_KEYS.QUESTIONS, filteredQuestions);
    } else {
      await axios.delete(`${API_BASE_URL}/subjects/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
    }
  }
};

// Questions API
export const questionsAPI = {
  async getBySubjectId(subjectId) {
    if (USE_LOCAL_STORAGE) {
      const questions = getFromStorage(STORAGE_KEYS.QUESTIONS);
      return questions.filter(q => q.subjectId === subjectId);
    } else {
      const response = await axios.get(`${API_BASE_URL}/subjects/${subjectId}/questions`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      return response.data;
    }
  },

  async create(data) {
    if (USE_LOCAL_STORAGE) {
      const questions = getFromStorage(STORAGE_KEYS.QUESTIONS);
      const newQuestion = {
        ...data,
        id: generateId(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      questions.push(newQuestion);
      saveToStorage(STORAGE_KEYS.QUESTIONS, questions);
      return newQuestion;
    } else {
      const response = await axios.post(`${API_BASE_URL}/questions`, data, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      return response.data;
    }
  },

  async update(id, data) {
    if (USE_LOCAL_STORAGE) {
      const questions = getFromStorage(STORAGE_KEYS.QUESTIONS);
      const index = questions.findIndex(q => q.id === id);
      if (index === -1) throw new Error('Question not found');
      
      questions[index] = {
        ...questions[index],
        ...data,
        updatedAt: new Date().toISOString()
      };
      saveToStorage(STORAGE_KEYS.QUESTIONS, questions);
      return questions[index];
    } else {
      const response = await axios.put(`${API_BASE_URL}/questions/${id}`, data, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      return response.data;
    }
  },

  async delete(id) {
    if (USE_LOCAL_STORAGE) {
      const questions = getFromStorage(STORAGE_KEYS.QUESTIONS);
      const filteredQuestions = questions.filter(q => q.id !== id);
      saveToStorage(STORAGE_KEYS.QUESTIONS, filteredQuestions);
    } else {
      await axios.delete(`${API_BASE_URL}/questions/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
    }
  }
};

// Question Papers API
export const questionPapersAPI = {
  async generate(config) {
    if (USE_LOCAL_STORAGE) {
      const allQuestions = getFromStorage(STORAGE_KEYS.QUESTIONS);
      const subjectQuestions = allQuestions.filter(q => config.subjectIds.includes(q.subjectId));
      
      // Get or initialize used questions tracker
      let usedQuestions = getFromStorage(STORAGE_KEYS.USED_QUESTIONS);
      
      // Reset used questions if this is the first set of a new generation
      if (config.setNumber === 1) {
        usedQuestions = [];
      }
      
      // Generate question paper using intelligent selection with 16M subdivisions
      const selectedQuestions = selectQuestionsForPaper(
        subjectQuestions, 
        config.markDistribution, 
        usedQuestions,
        config.setNumber || 1
      );
      
      // Update used questions tracker
      selectedQuestions.forEach(q => {
        if (!usedQuestions.includes(q.id) && !q.isSubdivision) {
          usedQuestions.push(q.id);
        }
      });
      saveToStorage(STORAGE_KEYS.USED_QUESTIONS, usedQuestions);
      
      const questionPaper = {
        id: generateId(),
        title: config.title,
        subjectIds: config.subjectIds,
        totalMarks: config.totalMarks,
        markDistribution: config.markDistribution,
        questions: selectedQuestions,
        setNumber: config.setNumber || 1,
        totalSets: config.totalSets || 1,
        createdAt: new Date().toISOString()
      };

      const papers = getFromStorage(STORAGE_KEYS.QUESTION_PAPERS);
      papers.push(questionPaper);
      saveToStorage(STORAGE_KEYS.QUESTION_PAPERS, papers);
      
      return questionPaper;
    } else {
      const response = await axios.post(`${API_BASE_URL}/question-papers/generate`, config, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      return response.data;
    }
  },

  async getAll(userId) {
    if (USE_LOCAL_STORAGE) {
      const papers = getFromStorage(STORAGE_KEYS.QUESTION_PAPERS);
      // Filter by user's subjects
      const userSubjects = getFromStorage(STORAGE_KEYS.SUBJECTS).filter(s => s.userId === userId);
      const userSubjectIds = userSubjects.map(s => s.id);
      
      return papers.filter(paper => 
        paper.subjectIds.some(id => userSubjectIds.includes(id))
      );
    } else {
      const response = await axios.get(`${API_BASE_URL}/question-papers`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      return response.data;
    }
  }
};

// Intelligent question selection algorithm with 16M subdivisions and no repetition across sets
function selectQuestionsForPaper(questions, distribution, usedQuestions = [], setNumber = 1) {
  const selected = [];
  
  // Separate questions by marks
  const questionsByMarks = {
    2: questions.filter(q => q.marks === 2),
    4: questions.filter(q => q.marks === 4),
    8: questions.filter(q => q.marks === 8),
    16: questions.filter(q => q.marks === 16)
  };

  // Sort by importance (higher importance first)
  Object.keys(questionsByMarks).forEach(marks => {
    questionsByMarks[marks].sort((a, b) => {
      // For multiple sets, allow high importance questions to be reused
      if (setNumber > 1 && (a.importance >= 4 || b.importance >= 4)) {
        return b.importance - a.importance;
      }
      return b.importance - a.importance;
    });
  });

  // Select 2M questions directly
  if (distribution.marks2 > 0) {
    let availableQuestions = questionsByMarks[2];
    
    // For sets after the first, allow reuse of high importance questions
    if (setNumber > 1) {
      const highImportanceQuestions = availableQuestions.filter(q => q.importance >= 4);
      const unusedQuestions = availableQuestions.filter(q => !usedQuestions.includes(q.id));
      availableQuestions = [...unusedQuestions, ...highImportanceQuestions];
    } else {
      availableQuestions = availableQuestions.filter(q => !usedQuestions.includes(q.id));
    }
    
    const questionsToSelect = Math.min(distribution.marks2, availableQuestions.length);
    
    for (let i = 0; i < questionsToSelect; i++) {
      const question = availableQuestions[i];
      selected.push(question);
    }
  }

  // Handle 16M questions with intelligent subdivision - prefer single 16M questions
  if (distribution.marks16 > 0) {
    let available16M = questionsByMarks[16];
    
    // For sets after the first, allow reuse of high importance questions
    if (setNumber > 1) {
      const highImportanceQuestions = available16M.filter(q => q.importance >= 4);
      const unusedQuestions = available16M.filter(q => !usedQuestions.includes(q.id));
      available16M = [...unusedQuestions, ...highImportanceQuestions];
    } else {
      available16M = available16M.filter(q => !usedQuestions.includes(q.id));
    }
    
    const questionsToSelect = Math.min(distribution.marks16, available16M.length);
    
    for (let i = 0; i < questionsToSelect; i++) {
      const question = available16M[i];
      
      // Prefer single 16M questions for high importance
      if (question.importance >= 4) {
        // Keep as single 16M question
        selected.push({
          ...question,
          isSingle16M: true
        });
      } else {
        // Subdivide for lower importance
        const subdivisions = subdivide16MQuestion(question);
        selected.push(...subdivisions);
      }
    }
  }

  // Select 4M and 8M questions directly if specified
  if (distribution.marks4 > 0) {
    let availableQuestions = questionsByMarks[4];
    
    if (setNumber > 1) {
      const highImportanceQuestions = availableQuestions.filter(q => q.importance >= 4);
      const unusedQuestions = availableQuestions.filter(q => !usedQuestions.includes(q.id));
      availableQuestions = [...unusedQuestions, ...highImportanceQuestions];
    } else {
      availableQuestions = availableQuestions.filter(q => !usedQuestions.includes(q.id));
    }
    
    const questionsToSelect = Math.min(distribution.marks4, availableQuestions.length);
    
    for (let i = 0; i < questionsToSelect; i++) {
      const question = availableQuestions[i];
      selected.push(question);
    }
  }

  if (distribution.marks8 > 0) {
    let availableQuestions = questionsByMarks[8];
    
    if (setNumber > 1) {
      const highImportanceQuestions = availableQuestions.filter(q => q.importance >= 4);
      const unusedQuestions = availableQuestions.filter(q => !usedQuestions.includes(q.id));
      availableQuestions = [...unusedQuestions, ...highImportanceQuestions];
    } else {
      availableQuestions = availableQuestions.filter(q => !usedQuestions.includes(q.id));
    }
    
    const questionsToSelect = Math.min(distribution.marks8, availableQuestions.length);
    
    for (let i = 0; i < questionsToSelect; i++) {
      const question = availableQuestions[i];
      selected.push(question);
    }
  }

  return selected;
}

// Function to subdivide 16M questions based on importance
function subdivide16MQuestion(question) {
  const subdivisions = [];
  const baseId = question.id;
  
  // Subdivision patterns based on importance level - prefer fewer subdivisions
  const subdivisionPatterns = {
    1: [8, 8], // Low importance: 2 parts of 8M each
    2: [8, 8], // Below average: 2 parts of 8M each
    3: [8, 8], // Average: 2 parts of 8M each (simplified)
    4: [16], // High importance: keep as single 16M
    5: [16] // Very high: keep as single 16M
  };

  const pattern = subdivisionPatterns[question.importance] || [8, 8];
  
  // If pattern is [16], return as single question
  if (pattern.length === 1 && pattern[0] === 16) {
    return [{
      ...question,
      isSingle16M: true
    }];
  }
  
  pattern.forEach((marks, index) => {
    subdivisions.push({
      ...question,
      id: `${baseId}_sub_${index + 1}`,
      marks: marks,
      question: question.question,
      isSubdivision: true,
      parentQuestionId: baseId,
      subdivisionIndex: index + 1,
      totalSubdivisions: pattern.length,
      subdivisionLetter: String.fromCharCode(97 + index) // a, b, c, etc.
    });
  });

  return subdivisions;
}
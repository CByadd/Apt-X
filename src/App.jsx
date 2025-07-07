import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './contexts/AuthContext';
import Layout from './components/Layout';
import PrivateRoute from './components/PrivateRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import SubjectForm from './pages/SubjectForm';
import QuestionManager from './pages/QuestionManager';
import QuestionForm from './pages/QuestionForm';
import QuestionPaperGenerator from './pages/QuestionPaperGenerator';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Toaster 
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#363636',
                color: '#fff',
              },
            }}
          />
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route element={<Layout />}>
              <Route path="/dashboard" element={
                <PrivateRoute>
                  <Dashboard />
                </PrivateRoute>
              } />
              <Route path="/subjects/new" element={
                <PrivateRoute>
                  <SubjectForm />
                </PrivateRoute>
              } />
              <Route path="/subjects/:id/edit" element={
                <PrivateRoute>
                  <SubjectForm />
                </PrivateRoute>
              } />
              <Route path="/subjects/:subjectId/questions" element={
                <PrivateRoute>
                  <QuestionManager />
                </PrivateRoute>
              } />
              <Route path="/subjects/:subjectId/questions/new" element={
                <PrivateRoute>
                  <QuestionForm />
                </PrivateRoute>
              } />
              <Route path="/subjects/:subjectId/questions/:questionId/edit" element={
                <PrivateRoute>
                  <QuestionForm />
                </PrivateRoute>
              } />
              <Route path="/generate" element={
                <PrivateRoute>
                  <QuestionPaperGenerator />
                </PrivateRoute>
              } />
            </Route>
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
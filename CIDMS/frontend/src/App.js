import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CaseProvider } from './context/CaseContext';
import { DealProvider } from './context/DealContext';
import { IncidentProvider } from './context/IncidentContext';
import { SidebarProvider } from './context/SidebarContext';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import MainLayout from './components/layouts/MainLayout';
import BankingDashboard from './components/dashboard/BankingDashboard';

// Deal Components
import DealList from './components/deals/DealList';
import DealForm from './components/deals/DealForm';
import DealDetails from './components/deals/DealDetails';

import './components/style/layout.css';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  
  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh' 
      }}>
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-2">Loading...</p>
        </div>
      </div>
    );
  }
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
};

function AppContent() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      
      <Route path="/" element={
        <ProtectedRoute>
          <MainLayout>
            <BankingDashboard />
          </MainLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/dashboard" element={
        <ProtectedRoute>
          <MainLayout>
            <BankingDashboard />
          </MainLayout>
        </ProtectedRoute>
      } />
      
      {/* Deal Routes */}
      <Route path="/deals" element={
        <ProtectedRoute>
          <MainLayout>
            <DealList />
          </MainLayout>
        </ProtectedRoute>
      } />
      <Route path="/deals/new" element={
        <ProtectedRoute>
          <MainLayout>
            <DealForm />
          </MainLayout>
        </ProtectedRoute>
      } />
      <Route path="/deals/:id" element={
        <ProtectedRoute>
          <MainLayout>
            <DealDetails />
          </MainLayout>
        </ProtectedRoute>
      } />
      <Route path="/deals/:id/edit" element={
        <ProtectedRoute>
          <MainLayout>
            <DealForm />
          </MainLayout>
        </ProtectedRoute>
      } />
    </Routes>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <CaseProvider>
          <DealProvider>
            <IncidentProvider>
              <SidebarProvider>
                <AppContent />
              </SidebarProvider>
            </IncidentProvider>
          </DealProvider>
        </CaseProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
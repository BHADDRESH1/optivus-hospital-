import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { EquipmentList, EquipmentRegistration, EquipmentDetail } from './pages/Equipment';
import { MaintenanceTasks, CalendarPage, AiVerificationPage } from './pages/Maintenance';
import { AlertsPage, ReportsPage, PredictiveMaintenance } from './pages/Reports';
import { TechniciansPage, SettingsPage } from './pages/Admin';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Role } from './types';

// Protected Route Component
// Accepts an optional array of allowed roles.
// If the user's role is not in the array, they are redirected to the dashboard.
const ProtectedRoute: React.FC<{ children: React.ReactElement; roles?: Role[] }> = ({ children, roles }) => {
  const { user, isAuthenticated } = useAuth();

  // 1. Check Authentication
  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  // 2. Check Role Authorization
  // If specific roles are required for this route, and the authenticated user
  // does not have one of those roles, redirect them to the dashboard.
  if (roles && user && !roles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

const AppRoutes: React.FC = () => {
  return (
    <Routes>
        {/* Public Route */}
        <Route path="/" element={<Login />} />

        {/* Protected Routes */}
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Layout><Dashboard /></Layout>
          </ProtectedRoute>
        } />
        
        {/* Equipment Routes */}
        <Route path="/equipment" element={
          <ProtectedRoute>
            <Layout><EquipmentList /></Layout>
          </ProtectedRoute>
        } />
        
        {/* Equipment Detail Route */}
        <Route path="/equipment/:id" element={
          <ProtectedRoute>
            <Layout><EquipmentDetail /></Layout>
          </ProtectedRoute>
        } />
        
        {/* Registration - Admin/Supervisor Only */}
        <Route path="/equipment/new" element={
          <ProtectedRoute roles={[Role.ADMIN, Role.SUPERVISOR]}>
            <Layout><EquipmentRegistration /></Layout>
          </ProtectedRoute>
        } />
        
        {/* Maintenance Routes */}
        <Route path="/tasks" element={
          <ProtectedRoute>
            <Layout><MaintenanceTasks /></Layout>
          </ProtectedRoute>
        } />
        <Route path="/calendar" element={
          <ProtectedRoute>
            <Layout><CalendarPage /></Layout>
          </ProtectedRoute>
        } />
        
        {/* AI Verification - Admin/Supervisor Only (Operational) */}
        <Route path="/verification" element={
          <ProtectedRoute roles={[Role.ADMIN, Role.SUPERVISOR]}>
            <Layout><AiVerificationPage /></Layout>
          </ProtectedRoute>
        } />
        
        {/* Alerts & Reports - Admin/Supervisor/Head Only (Technicians Restricted) */}
        <Route path="/alerts" element={
          <ProtectedRoute roles={[Role.ADMIN, Role.HOSPITAL_HEAD, Role.SUPERVISOR]}>
            <Layout><AlertsPage /></Layout>
          </ProtectedRoute>
        } />
        <Route path="/reports" element={
          <ProtectedRoute roles={[Role.ADMIN, Role.HOSPITAL_HEAD, Role.SUPERVISOR]}>
            <Layout><ReportsPage /></Layout>
          </ProtectedRoute>
        } />
        <Route path="/predictive" element={
          <ProtectedRoute roles={[Role.ADMIN, Role.HOSPITAL_HEAD, Role.SUPERVISOR]}>
            <Layout><PredictiveMaintenance /></Layout>
          </ProtectedRoute>
        } />
        
        {/* Admin Management Routes - Read-only for Head */}
        <Route path="/team" element={
          <ProtectedRoute roles={[Role.ADMIN, Role.HOSPITAL_HEAD, Role.SUPERVISOR]}>
            <Layout><TechniciansPage /></Layout>
          </ProtectedRoute>
        } />
        <Route path="/settings" element={
          <ProtectedRoute>
            <Layout><SettingsPage /></Layout>
          </ProtectedRoute>
        } />
        
        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
  );
}

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
};

export default App;
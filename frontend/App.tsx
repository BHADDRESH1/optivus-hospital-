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

const ProtectedRoute: React.FC<{ children: React.ReactElement; roles?: Role[] }> = ({ children, roles }) => {
  const { user, isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/" replace />;
  if (roles && user && !roles.includes(user.role)) return <Navigate to="/dashboard" replace />;
  return children;
};

const AppRoutes: React.FC = () => (
  <Routes>
    <Route path="/" element={<Login />} />
    <Route path="/dashboard" element={<ProtectedRoute><Layout><Dashboard /></Layout></ProtectedRoute>} />
    <Route path="/equipment" element={<ProtectedRoute><Layout><EquipmentList /></Layout></ProtectedRoute>} />
    <Route path="/equipment/:id" element={<ProtectedRoute><Layout><EquipmentDetail /></Layout></ProtectedRoute>} />
    <Route path="/equipment/new" element={<ProtectedRoute roles={[Role.ADMIN, Role.SUPERVISOR]}><Layout><EquipmentRegistration /></Layout></ProtectedRoute>} />
    <Route path="/tasks" element={<ProtectedRoute><Layout><MaintenanceTasks /></Layout></ProtectedRoute>} />
    <Route path="/calendar" element={<ProtectedRoute><Layout><CalendarPage /></Layout></ProtectedRoute>} />
    <Route path="/verification" element={<ProtectedRoute roles={[Role.ADMIN, Role.SUPERVISOR]}><Layout><AiVerificationPage /></Layout></ProtectedRoute>} />
    <Route path="/alerts" element={<ProtectedRoute roles={[Role.ADMIN, Role.HOSPITAL_HEAD, Role.SUPERVISOR]}><Layout><AlertsPage /></Layout></ProtectedRoute>} />
    <Route path="/reports" element={<ProtectedRoute roles={[Role.ADMIN, Role.HOSPITAL_HEAD, Role.SUPERVISOR]}><Layout><ReportsPage /></Layout></ProtectedRoute>} />
    <Route path="/predictive" element={<ProtectedRoute roles={[Role.ADMIN, Role.HOSPITAL_HEAD, Role.SUPERVISOR]}><Layout><PredictiveMaintenance /></Layout></ProtectedRoute>} />
    <Route path="/team" element={<ProtectedRoute roles={[Role.ADMIN, Role.HOSPITAL_HEAD, Role.SUPERVISOR]}><Layout><TechniciansPage /></Layout></ProtectedRoute>} />
    <Route path="/settings" element={<ProtectedRoute><Layout><SettingsPage /></Layout></ProtectedRoute>} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

const App: React.FC = () => (
  <AuthProvider>
    <Router>
      <AppRoutes />
    </Router>
  </AuthProvider>
);

export default App;
import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { Login } from '../pages/Login';
import { Dashboard } from '../pages/Dashboard';
import { EquipmentList, EquipmentRegistration, EquipmentDetail } from '../pages/Equipment';
import { MaintenanceTasks, CalendarPage, AiVerificationPage } from '../pages/Maintenance';
import { AlertsPage, ReportsPage, PredictiveMaintenance } from '../pages/Reports';
import { TechniciansPage, SettingsPage } from '../pages/Admin';
import { AuthProvider, useAuth } from '../context/AuthContext';
import { Role } from '../types';

const ProtectedRoute: React.FC<{ children: React.ReactElement; roles?: Role[] }> = ({ children, roles }) => {
  const { user, isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }
  if (roles && user && !roles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />;
  }
  return children;
};

const AppRoutes: React.FC = () => {
  return (
    <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Layout><Dashboard /></Layout>
          </ProtectedRoute>
        } />
        <Route path="/equipment" element={
          <ProtectedRoute>
            <Layout><EquipmentList /></Layout>
          </ProtectedRoute>
        } />
        <Route path="/equipment/:id" element={
          <ProtectedRoute>
            <Layout><EquipmentDetail /></Layout>
          </ProtectedRoute>
        } />
        <Route path="/equipment/new" element={
          <ProtectedRoute roles={[Role.ADMIN, Role.SUPERVISOR]}>
            <Layout><EquipmentRegistration /></Layout>
          </ProtectedRoute>
        } />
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
        <Route path="/verification" element={
          <ProtectedRoute roles={[Role.ADMIN, Role.SUPERVISOR]}>
            <Layout><AiVerificationPage /></Layout>
          </ProtectedRoute>
        } />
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

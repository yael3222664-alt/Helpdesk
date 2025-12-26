/**
 * src/App.tsx
 */
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { type RootState } from './store/store';
import { ThemeProvider } from './theme/ThemeContext';
import { SnackbarProvider } from './context/SnackbarContext';
import ErrorBoundary from './components/ErrorBoundary';
import { useAuthValidation } from './hooks/useAuthValidation';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import TicketDetails from './pages/TicketDetails';
import UsersManagement from './pages/UsersManagement';
import UserProfile from './pages/UserProfile';
import StatusManagement from './pages/StatusManagement';
import PriorityManagement from './pages/PriorityManagement';
import CreateTicket from './pages/CreateTicket';
import ProtectedRoute from './components/ProtectedRoute';
import MainLayout from './components/layout/MainLayout';
import Register from './pages/Register';
import NotFound from './pages/NotFound';

function AppRoutes() {
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  useAuthValidation(); // Validate token on mount using GET /auth/me

  return (
    <Routes>
      {/* Public routes */}
      <Route path="/register" element={<Register />} />
      <Route 
        path="/login" 
        element={!isAuthenticated ? <Login /> : <Navigate to="/dashboard" replace />} 
      />

      {/* Protected routes with MainLayout */}
      <Route element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/tickets" element={<Dashboard />} />
        <Route path="/tickets/:id" element={<TicketDetails />} />
        <Route 
          path="/tickets/new" 
          element={
            <ProtectedRoute roles={['customer']}>
              <CreateTicket />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin/users" 
          element={
            <ProtectedRoute roles={['admin']}>
              <UsersManagement />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin/users/:id" 
          element={
            <ProtectedRoute roles={['admin']}>
              <UserProfile />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin/statuses" 
          element={
            <ProtectedRoute roles={['admin']}>
              <StatusManagement />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin/priorities" 
          element={
            <ProtectedRoute roles={['admin']}>
              <PriorityManagement />
            </ProtectedRoute>
          } 
        />
      </Route>

      <Route path="/" element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} replace />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <SnackbarProvider>
          <Router>
            <AppRoutes />
          </Router>
        </SnackbarProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
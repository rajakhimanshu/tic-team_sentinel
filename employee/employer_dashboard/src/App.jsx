import { Routes, Route, Navigate } from 'react-router-dom';
import EmployerLogin from './pages/employer/EmployerLogin';
import EmployerRegister from './pages/employer/EmployerRegister';
import EmployerDashboard from './pages/employer/EmployerDashboard';
import PostJob from './pages/employer/PostJob';
import MyJobs from './pages/employer/MyJobs';
import ViewApplicants from './pages/employer/ViewApplicants';
import EmployerProfile from './pages/employer/EmployerProfile';
import EmployerOnboarding from './pages/employer/EmployerOnboarding';
import EmployerProtectedRoute from './components/employer/EmployerProtectedRoute';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/employer/login" replace />} />

      {/* Public */}
      <Route path="/employer/login"      element={<EmployerLogin />} />
      <Route path="/employer/register"   element={<EmployerRegister />} />
      <Route path="/employer/onboarding" element={<EmployerOnboarding />} />

      {/* Protected */}
      <Route path="/employer/dashboard"  element={<EmployerProtectedRoute><EmployerDashboard /></EmployerProtectedRoute>} />
      <Route path="/employer/post-job"   element={<EmployerProtectedRoute><PostJob /></EmployerProtectedRoute>} />
      <Route path="/employer/my-jobs"    element={<EmployerProtectedRoute><MyJobs /></EmployerProtectedRoute>} />
      <Route path="/employer/applicants" element={<EmployerProtectedRoute><ViewApplicants /></EmployerProtectedRoute>} />
      <Route path="/employer/jobs/:jobId/applicants" element={<EmployerProtectedRoute><ViewApplicants /></EmployerProtectedRoute>} />
      <Route path="/employer/profile"    element={<EmployerProtectedRoute><EmployerProfile /></EmployerProtectedRoute>} />
    </Routes>
  );
}

export default App;

import { createBrowserRouter, Navigate } from 'react-router-dom';
import { UserRole } from './types/user.types';

// Layouts
import PublicLayout from './layouts/PublicLayout';
import StakeholderLayout from './layouts/StakeholderLayout';
import EngineerLayout from './layouts/EngineerLayout';

// Public Pages
import HomePage from './pages/public/HomePage';
import AboutPage from './pages/public/AboutPage';
import LoginPage from './pages/public/LoginPage';
import RegisterPage from './pages/public/RegisterPage';
import ForgotPasswordPage from './pages/public/ForgotPasswordPage';
import HelpPage from './pages/public/HelpPage';
import ContactPage from './pages/public/ContactPage';

// Stakeholder Pages
import StakeholderDashboard from './pages/stakeholder/StakeholderDashboard';
import UploadDPRPage from './pages/stakeholder/UploadDPRPage';
import MySubmissionsPage from './pages/stakeholder/MySubmissionsPage';
import DPRDetailsPage from './pages/stakeholder/DPRDetailsPage';
import AIFeedbackReviewPage from './pages/stakeholder/AIFeedbackReviewPage';
import AppealSubmissionPage from './pages/stakeholder/AppealSubmissionPage';
import NotificationsCenterPage from './pages/stakeholder/NotificationsCenterPage';
import ProfilePage from './pages/stakeholder/ProfilePage';

// Engineer Pages
import EngineerDashboard from './pages/engineer/EngineerDashboard';
import PendingReviewsPage from './pages/engineer/PendingReviewsPage';
import DPRReviewPage from './pages/engineer/DPRReviewPage';
import ApprovedProjectsPage from './pages/engineer/ApprovedProjectsPage';
import ProjectTrackingPage from './pages/engineer/ProjectTrackingPage';
import AppealsReviewPage from './pages/engineer/AppealsReviewPage';
import MeetingSchedulerPage from './pages/engineer/MeetingSchedulerPage';
import ReportsAnalyticsPage from './pages/engineer/ReportsAnalyticsPage';

// Shared Pages
import NotFoundPage from './pages/shared/NotFoundPage';

// Protected Route Component
import ProtectedRoute from './components/common/ProtectedRoute';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <PublicLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'login', element: <LoginPage /> },
      { path: 'register', element: <RegisterPage /> },
      { path: 'forgot-password', element: <ForgotPasswordPage /> },
      { path: 'help', element: <HelpPage /> },
      { path: 'contact', element: <ContactPage /> }
    ]
  },
  {
    path: '/stakeholder',
    element: <ProtectedRoute role={UserRole.STAKEHOLDER}><StakeholderLayout /></ProtectedRoute>,
    children: [
      { index: true, element: <StakeholderDashboard /> },
      { path: 'upload', element: <UploadDPRPage /> },
      { path: 'submissions', element: <MySubmissionsPage /> },
      { path: 'submissions/:id', element: <DPRDetailsPage /> },
      { path: 'ai-feedback/:id', element: <AIFeedbackReviewPage /> },
      { path: 'appeal/:id', element: <AppealSubmissionPage /> },
      { path: 'notifications', element: <NotificationsCenterPage /> },
      { path: 'profile', element: <ProfilePage /> }
    ]
  },
  {
    path: '/engineer',
    element: <ProtectedRoute role={UserRole.ENGINEER}><EngineerLayout /></ProtectedRoute>,
    children: [
      { index: true, element: <EngineerDashboard /> },
      { path: 'pending-reviews', element: <PendingReviewsPage /> },
      { path: 'review/:id', element: <DPRReviewPage /> },
      { path: 'approved-projects', element: <ApprovedProjectsPage /> },
      { path: 'project/:id', element: <ProjectTrackingPage /> },
      { path: 'appeals', element: <AppealsReviewPage /> },
      { path: 'schedule-meeting', element: <MeetingSchedulerPage /> },
      { path: 'notifications', element: <NotificationsCenterPage /> },
      { path: 'reports', element: <ReportsAnalyticsPage /> },
      { path: 'profile', element: <ProfilePage /> }
    ]
  },
  {
    path: '*',
    element: <NotFoundPage />
  }
]);

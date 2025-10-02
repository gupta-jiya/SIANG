# MDoNER DPR Review System - Setup Guide

## Project Status

This project has been successfully set up with a complete folder structure, routing, authentication, and UI components. The application is ready for development and testing.

## What's Been Implemented

### ✅ Core Structure
- Complete folder structure following best practices
- TypeScript configuration with path aliases
- Tailwind CSS setup with custom government theme
- Vite build configuration

### ✅ Type Definitions
- `user.types.ts` - User and authentication types
- `dpr.types.ts` - DPR, AI feedback, engineer feedback, appeal, and meeting types
- `notification.types.ts` - Notification system types
- `auth.types.ts` - Authentication context types

### ✅ Context Providers
- **AuthContext** - User authentication and session management
- **NotificationContext** - Notification state management

### ✅ Utility Functions
- `helpers.ts` - Date formatting, currency formatting, file validation, etc.
- `constants.ts` - App-wide constants, status colors, categories, etc.
- `cn.ts` - Tailwind class merging utility

### ✅ Common Components
- **Button** - Reusable button with variants (primary, secondary, outline, success, error)
- **Card** - Card component with hover effects
- **LoadingSpinner** - Loading indicator with sizes
- **StatusBadge** - Status display with icons and colors
- **Header** - Main header with notifications and user menu
- **Sidebar** - Navigation sidebar for authenticated users
- **Footer** - Professional footer with contact information
- **ProtectedRoute** - Route protection based on authentication and role

### ✅ Layouts
- **PublicLayout** - For public pages (home, login, register, etc.)
- **StakeholderLayout** - For stakeholder dashboard and pages
- **EngineerLayout** - For engineer dashboard and pages

### ✅ Pages (All routes created)
**Public Pages:**
- HomePage - Professional landing page with features and CTAs
- LoginPage - Complete login form with validation
- RegisterPage - Placeholder (ready for implementation)
- AboutPage, HelpPage, ContactPage - Placeholders
- ForgotPasswordPage - Placeholder

**Stakeholder Pages:**
- StakeholderDashboard - Placeholder
- UploadDPRPage - Placeholder
- MySubmissionsPage - Placeholder
- DPRDetailsPage - Placeholder
- AIFeedbackReviewPage - Placeholder
- AppealSubmissionPage - Placeholder
- NotificationsCenterPage - Placeholder
- ProfilePage - Placeholder

**Engineer Pages:**
- EngineerDashboard - Placeholder
- PendingReviewsPage - Placeholder
- DPRReviewPage - Placeholder
- ApprovedProjectsPage - Placeholder
- ProjectTrackingPage - Placeholder
- AppealsReviewPage - Placeholder
- MeetingSchedulerPage - Placeholder
- ReportsAnalyticsPage - Placeholder

**Shared Pages:**
- NotFoundPage - Placeholder

### ✅ Routing
- Complete React Router v6 setup
- Protected routes with role-based access control
- Nested routing for authenticated sections

## Installation & Running

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### 3. Build for Production
```bash
npm run build
```

### 4. Preview Production Build
```bash
npm run preview
```

## Demo Credentials

For testing the authentication system:

**Stakeholder Account:**
- Email: stakeholder@example.com
- Password: password123
- Role: Stakeholder

**Engineer Account:**
- Email: engineer@example.com
- Password: password123
- Role: Engineer

## Project Architecture

```
src/
├── components/          # Reusable UI components
│   ├── common/         # Common components (Button, Card, Header, etc.)
│   ├── auth/           # Authentication-related components
│   ├── stakeholder/    # Stakeholder-specific components
│   ├── engineer/       # Engineer-specific components
│   └── shared/         # Shared components across roles
├── pages/              # Page components
│   ├── public/         # Public pages (Home, Login, Register, etc.)
│   ├── stakeholder/    # Stakeholder dashboard and pages
│   ├── engineer/       # Engineer dashboard and pages
│   └── shared/         # Shared pages (404, etc.)
├── layouts/            # Layout components (Public, Stakeholder, Engineer)
├── contexts/           # React Context providers (Auth, Notification)
├── hooks/              # Custom React hooks
├── services/           # API services
├── types/              # TypeScript type definitions
├── utils/              # Utility functions and constants
├── styles/             # Global styles (Tailwind CSS)
├── App.tsx             # Main App component
├── main.tsx            # Entry point
└── router.tsx          # Route configuration
```

## Next Steps for Development

### High Priority
1. **Implement Stakeholder Dashboard**
   - Statistics cards (total submissions, pending, approved, rejected)
   - Recent submissions table
   - Quick actions
   - Status distribution chart

2. **Implement Engineer Dashboard**
   - Pending reviews count
   - Statistics cards
   - Quick actions
   - Charts (weekly trends, status distribution)

3. **Implement DPR Upload Form**
   - Multi-step form with validation
   - File uploader component with drag-and-drop
   - Progress indicator
   - Save as draft functionality

4. **Implement My Submissions Page**
   - Data table with all submissions
   - Status badges
   - Search and filter functionality
   - Pagination

5. **Create Mock Data**
   - Sample DPRs with different statuses
   - Sample AI feedback
   - Sample notifications
   - Mock API responses

### Medium Priority
6. **Implement DPR Review Page (Engineer)**
   - Two-panel layout (document viewer + review form)
   - AI feedback summary
   - Review form with validation
   - Approve/reject functionality

7. **Implement Pending Reviews Page (Engineer)**
   - List of pending DPRs
   - Filter by AI recommendation
   - Sort functionality

8. **Implement Profile Pages**
   - Personal information display and edit
   - Change password form
   - Notification preferences

9. **Implement Notifications System**
   - Real-time notifications
   - Mark as read functionality
   - Filter options

10. **Add Shared Components**
    - Timeline component for status tracking
    - FileUploader with drag-and-drop
    - DataTable with sorting and pagination
    - Modal component
    - SearchBar component
    - FilterPanel component

### Low Priority
11. **Implement Remaining Pages**
    - About, Help, Contact pages
    - Register page with validation
    - Forgot password flow
    - AI Feedback Review page
    - Appeal submission page
    - Meeting scheduler
    - Reports & Analytics

12. **API Integration**
    - Replace mock authentication with real API calls
    - Implement all API service methods
    - Error handling
    - Loading states

13. **Testing**
    - Unit tests for utility functions
    - Component tests
    - Integration tests
    - E2E tests

14. **Performance Optimization**
    - Lazy loading for routes
    - Image optimization
    - Code splitting

## Design System

### Colors
- **Primary Blue:** `#1E40AF` - Government blue for primary actions
- **Success Green:** `#10B981` - Approved status
- **Warning Amber:** `#F59E0B` - Pending status
- **Error Red:** `#EF4444` - Rejected status
- **Info Blue:** `#3B82F6` - Under review
- **Appeal Purple:** `#8B5CF6` - Appeal status

### Typography
- Font Family: Inter (system fallback)
- Headings: Semibold
- Body: Regular

### Components
All components follow Tailwind CSS utility-first approach with custom classes defined in `globals.css`.

## Key Features to Implement

1. **AI-Powered DPR Evaluation**
   - Risk scoring
   - Compliance checks
   - Budget analysis
   - Feasibility assessment

2. **Engineer Review System**
   - Review workflow
   - Checklist functionality
   - Comments and feedback
   - Approval/rejection

3. **Appeal System**
   - Stakeholder views submission
   - Supporting documents upload
   - Engineer appeal review
   - Meeting scheduling

4. **Meeting Scheduler**
   - Calendar integration
   - Virtual/in-person mode
   - Email invitations
   - Meeting notes

5. **Project Tracking**
   - Milestone tracking
   - Progress updates
   - Financial monitoring
   - Status updates

6. **Reports & Analytics**
   - Dashboard charts
   - Performance metrics
   - Export functionality
   - Custom date ranges

## Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_ENABLE_MOCK_API=true
```

## Troubleshooting

### Port Already in Use
If port 5173 is already in use, Vite will automatically try the next available port. You can also specify a custom port:

```json
// vite.config.ts
export default defineConfig({
  server: {
    port: 3000
  }
})
```

### Build Errors
If you encounter TypeScript errors during build:
```bash
npm run build -- --mode development
```

### Dependencies Issues
If dependencies fail to install:
```bash
rm -rf node_modules package-lock.json
npm install
```

## Resources

- [React Documentation](https://react.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [React Router Documentation](https://reactrouter.com/)
- [Vite Documentation](https://vitejs.dev/)

## Support

For any issues or questions, please refer to:
- Project README.md
- GitHub Issues (if repository is set up)
- Contact the development team

---

**Note:** This is a complete setup ready for development. All placeholder pages need to be implemented with actual functionality based on the requirements document.

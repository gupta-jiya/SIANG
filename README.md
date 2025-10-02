# MDoNER DPR Review System

A professional government website for the Ministry of Development of North Eastern Region (MDoNER) for managing Detailed Project Reports (DPRs) with AI-powered evaluation and engineer review system.

## Tech Stack

- **Frontend:** React.js with TypeScript
- **Styling:** Tailwind CSS
- **Routing:** React Router v6
- **State Management:** React Context API
- **Form Handling:** React Hook Form with Zod validation
- **Icons:** Lucide React
- **Charts:** Recharts
- **Date Handling:** date-fns
- **Notifications:** React Hot Toast

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Front
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_ENABLE_MOCK_API=true
```

4. Add the MDoNER logo:
   - Place your logo image as `public/assets/images/mdoner-logo.png`
   - Recommended format: PNG with transparent background
   - See `public/assets/images/README.md` for details

5. Start the development server:
```bash
npm run dev
```

5. Open your browser and navigate to `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── common/         # Common components (Header, Footer, etc.)
│   ├── auth/           # Authentication components
│   ├── stakeholder/    # Stakeholder-specific components
│   ├── engineer/       # Engineer-specific components
│   └── shared/         # Shared components across roles
├── pages/              # Page components
│   ├── public/         # Public pages (Home, About, Login, etc.)
│   ├── stakeholder/    # Stakeholder pages
│   ├── engineer/       # Engineer pages
│   └── shared/         # Shared pages
├── layouts/            # Layout components
├── contexts/           # React Context providers
├── hooks/              # Custom React hooks
├── services/           # API services
├── types/              # TypeScript type definitions
├── utils/              # Utility functions
├── styles/             # Global styles
├── App.tsx             # Main App component
├── main.tsx            # Entry point
└── router.tsx          # Route configuration
```

## User Roles

### Stakeholder
- Upload DPR documents
- View submission status
- Review AI feedback
- Submit appeals
- Track project progress

### Engineer
- Review DPR submissions
- Evaluate AI recommendations
- Approve/reject projects
- Handle appeals
- Schedule meetings with stakeholders
- Monitor project progress
- Generate reports and analytics

## Features

- **AI-Powered Evaluation:** Automatic initial assessment of DPRs
- **Multi-Stage Review:** AI evaluation followed by engineer review
- **Appeal System:** Stakeholders can challenge AI decisions
- **Meeting Scheduler:** Built-in system for stakeholder-engineer meetings
- **Real-time Notifications:** Stay updated on application status
- **Document Management:** Secure upload and storage of DPRs
- **Analytics Dashboard:** Comprehensive reports for engineers
- **Project Tracking:** Monitor approved projects
- **Responsive Design:** Works on desktop, tablet, and mobile devices

## Default Test Users

### Stakeholder Account
- Email: stakeholder@example.com
- Password: password123
- Role: Stakeholder

### Engineer Account
- Email: engineer@example.com
- Password: password123
- Role: Engineer

## Color Palette

- **Primary Blue:** #1E40AF
- **Success Green:** #10B981
- **Warning Amber:** #F59E0B
- **Error Red:** #EF4444
- **Info Blue:** #3B82F6
- **Appeal Purple:** #8B5CF6

## Contributing

This project is part of the Smart India Hackathon 2024. For any queries or contributions, please contact the development team.

## License

Copyright © 2024 Ministry of Development of North Eastern Region (MDoNER)

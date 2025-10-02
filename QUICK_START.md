# ⚡ Quick Start Guide - MDoNER DPR System

## 🚀 Get Running in 5 Minutes

### Step 1: Install Dependencies (2-3 minutes)
```bash
npm install
```

### Step 2: Add Logo (30 seconds)
Place your logo at: `public/assets/images/mdoner-logo.png`

### Step 3: Create Environment File (15 seconds)
```bash
# Copy the example file
cp .env.example .env
```

Or create `.env` manually:
```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_ENABLE_MOCK_API=true
```

### Step 4: Start Development Server (1 minute)
```bash
npm run dev
```

### Step 5: Open in Browser
Navigate to: **http://localhost:5173**

---

## 🎯 Test the Application

### 1. View Homepage
- URL: `http://localhost:5173`
- Should see: Professional landing page with MDoNER logo
- Features section, stats, process flow

### 2. Test Login
- Click "Login" button
- Use demo credentials:

**Stakeholder:**
```
Email: stakeholder@example.com
Password: password123
```

**Engineer:**
```
Email: engineer@example.com
Password: password123
```

### 3. Check Dashboard
- After login, you'll be redirected to role-based dashboard
- Sidebar navigation should appear
- Header with logo and user menu

---

## 📋 Checklist for First Run

- [ ] Node.js installed (v18+)
- [ ] Dependencies installed (`npm install`)
- [ ] Logo added to `public/assets/images/mdoner-logo.png`
- [ ] `.env` file created
- [ ] Dev server running (`npm run dev`)
- [ ] Homepage loads successfully
- [ ] Logo displays correctly
- [ ] Login works with demo credentials
- [ ] Dashboard accessible after login

---

## 🎨 What You'll See

### Homepage
- Professional hero section with MDoNER branding
- Statistics showcase
- Features overview
- Process flow
- Call-to-action buttons

### Login Page
- MDoNER logo at top
- Email and password fields
- Role selection (Stakeholder/Engineer)
- Demo credentials displayed
- Form validation

### After Login (Stakeholder)
- Dashboard with sidebar navigation
- Header with notifications bell
- User profile menu
- Footer

### After Login (Engineer)
- Dashboard with sidebar navigation
- Engineer-specific menu items
- Notifications and profile access

---

## 🛠️ Common Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

---

## 📂 Important Files

| File | Purpose |
|------|---------|
| `package.json` | Dependencies and scripts |
| `.env` | Environment configuration |
| `src/router.tsx` | All routes |
| `src/App.tsx` | Main app component |
| `tailwind.config.js` | Theme colors |
| `src/components/common/Header.tsx` | Navigation header |
| `src/contexts/AuthContext.tsx` | Authentication logic |

---

## 🐛 Troubleshooting

### Logo Not Showing?
```bash
# Check if file exists
ls public/assets/images/mdoner-logo.png

# Check filename (case-sensitive)
# Must be exactly: mdoner-logo.png

# Hard refresh browser
# Windows/Linux: Ctrl + Shift + R
# Mac: Cmd + Shift + R
```

### Dependencies Won't Install?
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Port Already in Use?
Vite will automatically use the next available port.
Or specify a custom port in `vite.config.ts`:
```ts
export default defineConfig({
  server: { port: 3000 }
})
```

### Build Errors?
```bash
# Check TypeScript errors
npm run build

# If errors persist, check tsconfig.json
```

---

## 📚 Next Steps

### For Development:
1. ✅ Application is running
2. 📝 Implement Stakeholder Dashboard (`src/pages/stakeholder/StakeholderDashboard.tsx`)
3. 📝 Implement DPR Upload Form (`src/pages/stakeholder/UploadDPRPage.tsx`)
4. 📝 Implement Engineer Dashboard (`src/pages/engineer/EngineerDashboard.tsx`)
5. 📝 Create mock data service (`src/services/mockData.ts`)

### For Design:
1. ✅ Logo integrated
2. 🎨 Customize colors in `tailwind.config.js`
3. 🎨 Modify global styles in `src/styles/globals.css`
4. 🎨 Update component styles as needed

### For Documentation:
1. ✅ Basic docs complete
2. 📖 Read `SETUP_GUIDE.md` for detailed info
3. 📖 Read `PROJECT_STATUS.md` for progress tracking
4. 📖 Read `LOGO_SETUP.md` for logo details

---

## 🎓 Learn the Codebase

### 5-Minute Tour:

1. **Start Here:** `src/main.tsx`
   - Application entry point
   - Renders `<App />`

2. **Main App:** `src/App.tsx`
   - Wraps app with providers (Auth, Notification)
   - Renders router

3. **Routes:** `src/router.tsx`
   - All routes defined
   - Public, Stakeholder, Engineer sections
   - Protected routes

4. **Auth:** `src/contexts/AuthContext.tsx`
   - Login/logout logic
   - User state management
   - Currently uses mock authentication

5. **Components:** `src/components/common/`
   - Reusable UI elements
   - Button, Card, Header, Sidebar, etc.

6. **Pages:** `src/pages/`
   - Homepage: `public/HomePage.tsx` ✅
   - Login: `public/LoginPage.tsx` ✅
   - Dashboards: Need implementation

7. **Styling:** `src/styles/globals.css`
   - Global styles
   - Tailwind utilities
   - Custom component classes

---

## 💡 Tips

### Hot Reload
- Changes to code automatically refresh browser
- No need to restart server

### TypeScript
- Full type safety throughout
- Check types in `src/types/`
- VS Code will show type errors

### Tailwind CSS
- Utility-first CSS framework
- Use classes like `bg-primary`, `text-white`
- Custom colors defined in `tailwind.config.js`

### React Router
- Use `<Link to="/path">` for navigation
- Use `useNavigate()` for programmatic navigation
- Protected routes automatically redirect

---

## 🎉 You're Ready!

The application is fully set up and ready for development.

**Current Status:**
- ✅ Core structure complete
- ✅ Authentication working
- ✅ Logo integrated
- ✅ Homepage and login functional
- ⏳ Dashboard pages need implementation

**Start building the dashboard pages next!**

---

## 📞 Help & Documentation

- **Setup Issues:** `SETUP_GUIDE.md`
- **Logo Issues:** `LOGO_SETUP.md`
- **Project Status:** `PROJECT_STATUS.md`
- **File Structure:** `PROJECT_STRUCTURE.txt`
- **Main Docs:** `README.md`

---

**Happy Coding! 🚀**

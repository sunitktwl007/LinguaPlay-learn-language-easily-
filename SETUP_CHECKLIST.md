# 🎯 SETUP CHECKLIST & PROJECT OVERVIEW

## ✅ PRE-SETUP CHECKLIST

Before you start, make sure you have:

- [ ] **Node.js 16+** installed (`node --version`)
- [ ] **npm** installed (`npm --version`)
- [ ] **MongoDB** (local or Atlas account)
- [ ] **Git** (optional, for version control)
- [ ] **Code editor** (VS Code recommended)
- [ ] **Terminal/CMD** access
- [ ] **Stable internet connection**

---

## 📋 INSTALLATION CHECKLIST

### Database Setup
- [ ] MongoDB running (local) OR Atlas cluster created
- [ ] Connection string ready
- [ ] Test connection works

### Backend Setup
- [ ] Navigate to `/server` folder
- [ ] Run `npm install`
- [ ] Copy `.env.example` to `.env`
- [ ] Update `MONGODB_URI` in `.env`
- [ ] Run `npm run dev`
- [ ] Open `http://localhost:5000` - should see health check

### Frontend Setup
- [ ] Navigate to `/client` folder
- [ ] Run `npm install`
- [ ] Copy `.env.example` to `.env` (usually not needed)
- [ ] Run `npm run dev`
- [ ] Open `http://localhost:3000` - should see landing page

---

## 🧪 TESTING CHECKLIST

After setup, verify:

- [ ] **Landing Page** - Loads, shows features
- [ ] **Sign Up** - Create new account with:
  - Username: testuser
  - Email: test@example.com
  - Password: password123
- [ ] **Login** - Login with above credentials
- [ ] **Dashboard** - Shows user stats and XP
- [ ] **Languages** - Shows 5+ languages with flags
- [ ] **Lessons** - Shows lessons with progress bars
- [ ] **Games** - Can select and play games
- [ ] **Quiz** - Can answer questions and get score
- [ ] **Translate** - Can enter text and get translation
- [ ] **Profile** - Shows user info and settings
- [ ] **Dark Mode** - Toggle dark/light mode
- [ ] **Mobile View** - Resize browser, check mobile layout
- [ ] **Logout** - Logout works correctly

---

## 📁 FOLDER STRUCTURE OVERVIEW

```
sunit katuwal/
│
├── 📂 client/                      ← FRONTEND (React)
│   ├── 📂 src/
│   │   ├── 📂 components/         (Navbar, Footer, ProtectedRoute)
│   │   ├── 📂 pages/              (Landing, Login, Dashboard, etc)
│   │   ├── 📂 games/              (Game components)
│   │   ├── 📂 hooks/              (useDarkMode)
│   │   ├── 📂 utils/              (API client, state store)
│   │   ├── App.jsx                (Main app with routing)
│   │   ├── main.jsx               (Entry point)
│   │   └── index.css              (Global styles)
│   ├── index.html                 (Root HTML)
│   ├── vite.config.js             (Vite config)
│   ├── tailwind.config.js         (Tailwind config)
│   ├── postcss.config.js          (PostCSS config)
│   ├── package.json               (Dependencies)
│   ├── .env.example               (Environment template)
│   ├── .gitignore                 (Git ignore rules)
│   └── README.md                  (Frontend docs)
│
├── 📂 server/                      ← BACKEND (Node.js/Express)
│   ├── 📂 controllers/            (Business logic)
│   │   ├── authController.js     (Auth logic)
│   │   ├── userController.js     (User management)
│   │   ├── languageController.js (Languages & lessons)
│   │   ├── gameController.js     (Game scoring)
│   │   └── quizController.js     (Quiz management)
│   ├── 📂 models/                 (MongoDB schemas)
│   │   ├── User.js               (User model)
│   │   ├── Language.js           (Language model)
│   │   ├── Lesson.js             (Lesson model)
│   │   ├── Game.js               (Game model)
│   │   ├── Quiz.js               (Quiz model)
│   │   └── Progress.js           (Progress model)
│   ├── 📂 routes/                 (API endpoints)
│   │   ├── auth.js               (/auth routes)
│   │   ├── users.js              (/users routes)
│   │   ├── languages.js          (/languages routes)
│   │   ├── games.js              (/games routes)
│   │   └── quiz.js               (/quiz routes)
│   ├── 📂 middleware/             (Express middleware)
│   │   ├── auth.js               (JWT verification)
│   │   ├── errorHandler.js       (Error handling)
│   │   └── validation.js         (Input validation)
│   ├── 📂 utils/                  (Helper functions)
│   │   ├── helpers.js            (XP, levels, badges)
│   │   └── translation.js        (Translation logic)
│   ├── index.js                   (Server entry point)
│   ├── package.json               (Dependencies)
│   ├── .env.example               (Environment template)
│   ├── .gitignore                 (Git ignore rules)
│   └── README.md                  (Backend docs)
│
├── 📄 README.md                    (Main project docs)
├── 📄 QUICK_START.md              (5-minute setup)
├── 📄 PROJECT_SUMMARY.md          (Completion summary)
├── 📄 SETUP_CHECKLIST.md          (This file)
├── 📄 index.html                  (Old HTML file)
└── 📄 style.css                   (Old CSS file)

```

---

## 🔄 REQUEST/RESPONSE FLOW

```
USER BROWSER (Client)
        ↓
[React Frontend @ localhost:3000]
        ↓
HTTP/REST API Calls
        ↓
[Node.js Backend @ localhost:5000]
        ↓
MongoDB Database
        ↓
Returns JSON Response
        ↓
Frontend Updates UI
        ↓
User sees result
```

---

## 🚀 QUICK COMMAND REFERENCE

```bash
# Backend Commands
cd server
npm install          # Install dependencies
npm run dev          # Start dev server with hot reload
npm start            # Start production server
npm test             # Run tests (if configured)

# Frontend Commands
cd client
npm install          # Install dependencies
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Check code quality

# MongoDB Commands
mongosh              # Connect to MongoDB
db.getCurrentUser()  # Check current user
show dbs             # List databases
use linguaplay       # Switch to linguaplay DB
db.users.find()      # View all users
```

---

## 🔗 IMPORTANT LINKS & PORTS

```
Frontend:        http://localhost:3000
Backend:         http://localhost:5000
Health Check:    http://localhost:5000/health
MongoDB:         localhost:27017
MongoDB Atlas:   https://www.mongodb.com/cloud/atlas
```

---

## 📊 DATABASE COLLECTIONS

After running the app, MongoDB will have these collections:

```
linguaplay database
├── users          (User accounts with profiles)
├── languages      (Available languages)
├── lessons        (Lesson content)
├── games          (Game scores and stats)
├── quizzes        (Quiz attempts and results)
└── progresses     (User progress tracking)
```

---

## 🔑 DEFAULT TEST ACCOUNT

After signup, use:
```
Email: test@example.com
Password: password123
Username: testuser
```

---

## 📝 COMMON TASKS

### Add a New Language
```js
// POST /languages
{
  "name": "German",
  "code": "de",
  "flag": "🇩🇪",
  "difficulty": "beginner",
  "description": "Learn German basics"
}
```

### Change Color Scheme
Edit `client/tailwind.config.js`:
```js
colors: {
  primary: '#NEW_COLOR',
  secondary: '#NEW_COLOR',
}
```

### Update API URL
Edit `client/.env`:
```env
VITE_API_URL=http://your-backend-url
```

---

## 🆘 TROUBLESHOOTING QUICK LINKS

| Issue | Solution |
|-------|----------|
| MongoDB won't connect | Check if mongod is running |
| Port 3000 in use | Change in `vite.config.js` |
| Port 5000 in use | Change in `server/.env` |
| CORS errors | Check backend CLIENT_URL |
| npm install fails | Delete node_modules, try again |
| API calls fail | Check backend is running |
| Styles not applying | Clear browser cache |
| Dark mode not working | Check useDarkMode hook |

---

## 📚 DOCUMENTATION FILES

Read in this order:
1. **PROJECT_SUMMARY.md** - Overview of what's built
2. **QUICK_START.md** - Get it running fast
3. **README.md** - Main project documentation
4. **server/README.md** - Backend API details
5. **client/README.md** - Frontend architecture
6. **SETUP_CHECKLIST.md** - This file

---

## 🎯 SUCCESS INDICATORS

You'll know everything is working when:

✅ Frontend loads without errors  
✅ Can create account and login  
✅ Dashboard displays user stats  
✅ Can select languages  
✅ Games load and accept input  
✅ Quiz shows questions properly  
✅ Translation page works  
✅ Dark mode toggle works  
✅ API calls show in network tab  
✅ No console errors  

---

## 🚀 YOU'RE READY!

Once you've completed this checklist, you're ready to:

- ✅ Develop new features
- ✅ Customize the design
- ✅ Deploy to production
- ✅ Share with users
- ✅ Gather feedback

---

## 💡 PRO TIPS

1. **Keep terminals open** in separate windows/tabs
2. **Monitor browser console** for errors
3. **Check network tab** for API issues
4. **Use VS Code extensions**: REST Client, MongoDB for VS Code
5. **Commit early and often** if using Git
6. **Document any customizations** you make

---

## ✨ YOU'RE ALL SET!

Everything is ready. Start with:

```bash
# Terminal 1 - Backend
cd server && npm run dev

# Terminal 2 - Frontend (in new terminal)
cd client && npm run dev

# Then visit:
# http://localhost:3000
```

Enjoy building! 🎉

---

**Developed by Sunit Katuwal** 👨‍💻

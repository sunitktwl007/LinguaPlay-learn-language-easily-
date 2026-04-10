# Frontend Setup & Documentation

## 📋 Prerequisites

- Node.js 16+
- npm or yarn
- Modern browser (Chrome, Firefox, Safari, Edge)

## 🚀 Installation

```bash
cd client
npm install
```

## ⚙️ Environment Variables

Create a `.env` file in the client directory:

```env
VITE_API_URL=http://localhost:5000
VITE_APP_NAME=LinguaPlay
```

## 🏃 Running the Application

Development mode:
```bash
npm run dev
```

Build for production:
```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

Application will run on `http://localhost:3000`

---

## 📁 Project Structure

```
client/src/
├── components/
│   ├── Navbar.jsx         # Navigation bar
│   ├── Footer.jsx         # Footer with branding
│   └── ProtectedRoute.jsx # Route protection
│
├── pages/
│   ├── Landing.jsx        # Landing/home page
│   ├── Login.jsx          # Login page
│   ├── Signup.jsx         # Sign up page
│   ├── Dashboard.jsx      # User dashboard
│   ├── LanguageSelection.jsx
│   ├── Lessons.jsx        # Lesson list
│   ├── Games.jsx          # Game selection
│   ├── Quiz.jsx           # Quiz interface
│   ├── Translate.jsx      # Translation tool
│   └── Profile.jsx        # User profile
│
├── games/                 # Game logic (future)
├── context/               # Context API (if used)
│
├── hooks/
│   └── useDarkMode.js     # Dark mode hook
│
├── utils/
│   ├── api.js            # API client with endpoints
│   └── store.js          # Zustand stores
│
├── App.jsx               # Main app component with routing
├── main.jsx              # Entry point
└── index.css             # Global styles
```

---

## 🎨 Styling

The app uses **Tailwind CSS** for styling with custom configuration:

```js
// Colors
primary: '#34CCC4'      // Main color
secondary: '#8FD3F4'    // Accent color
accent: '#FFD36A'       // Highlight
danger: '#FF7EB3'       // Error/destructive
```

### Key CSS Classes

- `.glass` - Glassmorphism effect
- `.gradient-text` - Gradient text color
- `.animate-slide-in-up` - Slide animation
- `.skeleton` - Loading skeleton

---

## 🎬 Animations

Using **Framer Motion** for smooth, interactive animations:

```jsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  Content
</motion.div>
```

---

## 🌐 State Management

Using **Zustand** for simple, effective state management:

```js
// Authentication store
useAuthStore()
  .signup(username, email, password)
  .login(email, password)
  .logout()
  .verifyToken()

// Language store
useLanguageStore()
  .setLanguages(languages)
  .setSelectedLanguage(language)

// Game store
useGameStore()
  .setScore(score)
  .setGameType(gameType)

// Dark mode
useDarkMode()
  .toggle()
  .isDark
```

---

## 🔌 API Integration

All API calls go through `utils/api.js`:

```js
import { authAPI, userAPI, languageAPI, gameAPI, quizAPI } from './utils/api'

// Signup
await authAPI.signup({ username, email, password })

// Get profile
await userAPI.getProfile()

// Get languages
await languageAPI.getAll()

// Save game score
await gameAPI.saveScore(gameData)

// Submit quiz
await quizAPI.submit(quizData)
```

---

## 📱 Responsive Design

The app is mobile-first and responsive:

- **Mobile** (< 640px) - Full width, stacked layout
- **Tablet** (640px - 1024px) - 2-column grid
- **Desktop** (> 1024px) - 3-4 column grid

```jsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
  {/* Responsive grid */}
</div>
```

---

## 🎮 Game Components

Each game is a standalone component:

```jsx
// Word Match Game
<WordMatch 
  words={words}
  onComplete={handleComplete}
  onScore={handleScore}
/>
```

---

## 📝 Pages Overview

### Landing Page
- Hero section with CTA
- Feature highlights
- Statistics
- Call-to-action buttons

### Authentication
- Signup with validation
- Login with error handling
- Password confirmation
- Email verification ready

### Dashboard
- User welcome message
- XP and level display
- Streak counter
- Learning languages list
- Quick action buttons

### Language Selection
- Browse available languages
- Flag icons and difficulty
- Start learning button
- Language stats

### Lessons
- Lesson list by language
- Progress indicators
- XP rewards
- Lesson duration

### Games
- 6 different game types
- Interactive game interface
- Score submission
- XP rewards

### Quiz
- Multiple choice questions
- Progress indicator
- Answer selection
- Score calculation
- Results breakdown

### Translation
- Text input areas
- Language dropdowns
- Real-time translation
- Suggestion phrases

### Profile
- User information
- Avatar and stats
- Achievement badges
- Settings (dark mode, notifications)
- Logout option

---

## 🔐 Authentication Flow

1. **Sign Up**
   - User creates account → Backend stores user → JWT token issued
   - Token saved in localStorage

2. **Login**
   - User enters credentials → Backend validates → JWT issued
   - Token included in all API requests

3. **Protected Routes**
   - ProtectedRoute checks for token
   - Redirects to login if unauthorized

4. **Token Verification**
   - On app load, verify token validity
   - Refresh user data from server

---

## 🌙 Dark Mode

Toggle dark mode with the sun/moon icon in navbar:

```js
const { isDark, toggle } = useDarkMode()

// Apply dark class to HTML element
if (isDark) {
  document.documentElement.classList.add('dark')
}
```

CSS supports dark mode:
```css
.dark {
  @apply bg-gray-950 text-gray-50;
}
```

---

## 🔔 Notifications

Using **React Hot Toast** for notifications:

```js
import toast from 'react-hot-toast'

toast.success('Success message')
toast.error('Error message')
toast.loading('Loading...')
```

---

## 🧪 Development Tips

1. **Debugging**
   - Open browser DevTools (F12)
   - Check Network tab for API calls
   - Use React DevTools extension

2. **Testing API**
   - Check backend is running on port 5000
   - Verify API_URL in .env
   - Check network requests

3. **Performance**
   - Lazy load pages with React.lazy()
   - Optimize images
   - Minimize bundle size

---

## 📦 Building for Production

```bash
npm run build
```

Creates optimized `dist/` folder ready for deployment.

### Deploy to Vercel:
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify:
```bash
npm install -g netlify-cli
netlify deploy
```

---

## 🎯 Feature Highlights

✅ Fully functional authentication  
✅ Multi-page SPA with routing  
✅ Smooth animations throughout  
✅ Responsive design for all devices  
✅ Dark mode support  
✅ Toast notifications  
✅ API integration ready  
✅ Global state management  
✅ Professional UI/UX  
✅ Branding on every page  

---

## 🚀 Next Steps

1. Customize colors in `tailwind.config.js`
2. Add more games in `/games` folder
3. Implement real translation API
4. Add social features (leaderboards, friends)
5. Push notifications
6. Offline mode support

---

**Ready to learn languages? Start the app now!**

```bash
npm run dev
```

Visit `http://localhost:3000` to get started.

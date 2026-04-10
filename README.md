# LinguaPlay - Language Learning Platform

A **full-stack, modern language learning application** with interactive games, quizzes, and gamification built with React, Node.js, and MongoDB.

## 🎯 Features

✅ **User Authentication** - Secure signup/login with JWT  
✅ **Multi-language Support** - English, Japanese, Korean, Hindi, Nepali, Spanish  
✅ **Interactive Games** - Word Match, Memory, Fill the Blank, Speed Challenge  
✅ **Quiz System** - Multiple choice quizzes with score tracking  
✅ **Gamification** - XP system, levels, streaks, and badges  
✅ **Translation Tool** - Real-time translation between languages  
✅ **Progress Tracking** - Dashboard with detailed user statistics  
✅ **Dark Mode** - Complete dark mode support  
✅ **Responsive Design** - Mobile, tablet, and desktop optimized  

---

## 📁 Project Structure

```
linguaplay/
├── client/                    # React frontend (Vite)
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   ├── pages/            # Page components
│   │   ├── games/            # Game logic
│   │   ├── context/          # Context API
│   │   ├── hooks/            # Custom hooks
│   │   ├── utils/            # API client, utilities
│   │   ├── App.jsx           # Main app component
│   │   ├── main.jsx          # Entry point
│   │   └── index.css         # Global styles
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── package.json
│   └── .env.example
│
└── server/                    # Node.js + Express backend
    ├── controllers/          # Business logic
    ├── models/               # MongoDB schemas
    ├── routes/               # API endpoints
    ├── middleware/           # Auth, validation, error handling
    ├── services/             # Reusable services
    ├── utils/                # Helper functions
    ├── index.js              # Server entry point
    ├── package.json
    └── .env.example
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm
- MongoDB (local or MongoDB Atlas)

### 1. Backend Setup

```bash
cd server
cp .env.example .env
npm install
npm run dev
```

The backend will run on `http://localhost:5000`

### 2. Frontend Setup

```bash
cd client
cp .env.example .env
npm install
npm run dev
```

The frontend will run on `http://localhost:3000`

---

## 🔐 Environment Variables

### Backend (.env)

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/linguaplay
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:3000
```

### Frontend (.env)

```env
VITE_API_URL=http://localhost:5000
VITE_APP_NAME=LinguaPlay
```

---

## 📚 API Endpoints

### Authentication
- `POST /auth/signup` - Create new account
- `POST /auth/login` - Login user
- `GET /auth/verify` - Verify JWT token

### Users
- `GET /users/profile` - Get user profile
- `PUT /users/profile` - Update profile
- `GET /users/stats` - Get user statistics
- `POST /users/xp` - Add XP points
- `POST /users/language/start` - Start learning language

### Languages & Lessons
- `GET /languages` - Get all languages
- `GET /languages/:id` - Get language details
- `GET /languages/:languageId/lessons` - Get lessons
- `GET /languages/lesson/:id` - Get lesson details

### Games
- `POST /games/score` - Save game score
- `GET /games/history` - Get game history
- `GET /games/stats/:languageId` - Get game stats

### Quiz
- `POST /quiz/submit` - Submit quiz answers
- `GET /quiz/history` - Get quiz history
- `GET /quiz/stats/:languageId` - Get quiz statistics

---

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Zustand** - State management
- **React Router** - Routing
- **Axios** - HTTP client
- **React Hot Toast** - Notifications

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Joi** - Validation
- **CORS** - Cross-origin middleware

---

## 📖 Usage Guide

### For Users

1. **Sign Up** - Create account with username, email, password
2. **Choose Language** - Select from 5+ available languages
3. **Learn** - Complete lessons and level up
4. **Play Games** - Earn XP through interactive games
5. **Take Quiz** - Test your knowledge
6. **Track Progress** - View XP, streaks, and achievements

### For Developers

- **API Testing** - Use Postman or curl
- **Database Management** - MongoDB Compass
- **Debugging** - React DevTools + Network tab

---

## 🎮 Games Included

1. **Word Match** - Match words with translations
2. **Memory Game** - Flip cards to memorize words
3. **Fill the Blank** - Complete sentences
4. **Speed Challenge** - Race against time
5. **Listening Quiz** - Listen and identify
6. **Dialogue Builder** - Create conversations

---

## 🏆 Gamification System

### XP & Levels
- Each activity awards XP
- 100 XP per level (1st: 100, 2nd: 200, etc.)
- Level up unlocks new features

### Streaks
- Daily practice streak counter
- Max streak tracker
- Bonus XP for long streaks

### Badges
- Unlock achievements
- Week Warrior (7-day streak)
- XP Master (1000+ XP)
- Quick Learner (10+ lessons)

---

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to modify the color palette:
```js
colors: {
  primary: '#34CCC4',
  secondary: '#8FD3F4',
  accent: '#FFD36A',
  danger: '#FF7EB3',
}
```

### Languages
Add new languages:
```bash
POST /languages
{
  "name": "German",
  "code": "de",
  "flag": "🇩🇪",
  "difficulty": "beginner"
}
```

---

## 📝 Important Notes

### Branding
On **every page**, the footer displays:
> "Developed by **Sunit Katuwal**"

This is a required branding element visible throughout the application.

---

## 🚀 Deployment

### Backend (Heroku/Railway)
```bash
npm install
npm start
```

### Frontend (Vercel/Netlify)
```bash
npm run build
npm run preview
```

---

## 🐛 Troubleshooting

### "MongoDB connection failed"
- Check MongoDB is running: `mongosh`
- Verify connection string in `.env`

### "CORS error"
- Ensure `CLIENT_URL` in backend `.env` matches frontend URL
- Check `vite.config.js` proxy settings

### "Token expired"
- Clear localStorage and re-login
- Token expires after 7 days by default

---

## 📄 License

MIT License - Feel free to use this project!

---

## 👨‍💻 Developer

**Sunit Katuwal** - Full-stack Developer

---

## 🤝 Contributing

Contributions welcome! Follow these steps:
1. Fork the repository
2. Create a feature branch
3. Commit changes
4. Push and create Pull Request

---

**Happy Learning! 🌍📚**

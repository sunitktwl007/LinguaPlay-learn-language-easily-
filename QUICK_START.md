# QUICK START GUIDE

## 🚀 Get LinguaPlay Running in 5 Minutes

### Step 1: Database Setup (2 min)

**Option A: Local MongoDB**
```bash
# Install MongoDB Community Edition
# Windows: https://docs.mongodb.com/manual/tutorial/install-mongodb-on-windows/
# macOS: brew install mongodb-community
# Linux: sudo apt-get install mongodb

# Start MongoDB
mongod
# In another terminal
mongosh
```

**Option B: MongoDB Atlas (Cloud)**
1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create free account and cluster
3. Get connection string
4. Use it in `.env` as `MONGODB_URI`

---

### Step 2: Backend Setup (1.5 min)

```bash
# Navigate to server folder
cd server

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your MongoDB URI
# (Windows: code .env, Mac: nano .env)

# Start development server
npm run dev
```

✅ Backend running on `http://localhost:5000`

---

### Step 3: Frontend Setup (1.5 min)

```bash
# In new terminal, navigate to client folder
cd client

# Install dependencies
npm install

# Create .env file (usually not needed, defaults work)
cp .env.example .env

# Start development server
npm run dev
```

✅ Frontend running on `http://localhost:3000`

---

## 🧪 Test the Application

1. **Open Browser**: Visit `http://localhost:3000`

2. **Create Account**
   - Click "Sign Up"
   - Username: `testuser`
   - Email: `test@example.com`
   - Password: `password123`

3. **Explore the App**
   - Dashboard: See your stats
   - Languages: Choose a language
   - Games: Play interactive games
   - Quiz: Take a quiz
   - Translate: Translate text
   - Profile: View your profile

---

## 📱 Features to Try

✅ **Authentication** - Sign up, login, logout  
✅ **Dark Mode** - Click moon icon in navbar  
✅ **Games** - Play games and earn XP  
✅ **Quiz** - Answer questions and get score  
✅ **Translation** - Try: "hello", "goodbye", "thank you"  
✅ **Profile** - View stats and achievements  
✅ **Responsive** - Resize browser to test mobile view  

---

## ⚙️ Configuration

### Change API URL
Edit `client/.env`:
```env
VITE_API_URL=http://localhost:5000
```

### Change MongoDB Connection
Edit `server/.env`:
```env
MONGODB_URI=mongodb://localhost:27017/linguaplay
```

### Change Colors
Edit `client/tailwind.config.js`:
```js
primary: '#34CCC4',      // Change these
secondary: '#8FD3F4',
accent: '#FFD36A',
```

---

## 🐛 Common Issues

### "Cannot connect to MongoDB"
```bash
# Make sure MongoDB is running
mongosh  # Should connect successfully
```

### "Port 3000 already in use"
```bash
# Change port in vite.config.js
server: { port: 3001 }
```

### "Port 5000 already in use"
```bash
# Change in server/.env
PORT=5001
```

### "CORS error"
- Check backend is running on 5000
- Check `CLIENT_URL` in server/.env

---

## 📂 File Structure

```
sunit katuwal/
├── client/                    ← Frontend
│   ├── src/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── README.md
│
├── server/                    ← Backend
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── index.js
│   ├── package.json
│   └── README.md
│
├── index.html                 ← Old HTML
├── style.css                  ← Old CSS
└── README.md                  ← Main docs
```

---

## 📊 Data Models

### User
- username, email, password (hashed)
- xp, level, streak
- badges, achievements
- preferences (dark mode, notifications)

### Language
- name, code (ja, es, hi, etc)
- flag, difficulty
- total lessons

### Lesson
- title, description, level
- content (vocabulary, grammar)
- xp reward, duration

### Game Score
- user ID, game type
- score, max score
- xp earned, difficulty

### Quiz
- questions, answers
- score, percentage
- time spent, xp earned

---

## 🔐 Security

✅ **Passwords**: Hashed with bcryptjs  
✅ **Tokens**: JWT for authentication  
✅ **Validation**: Input validated with Joi  
✅ **CORS**: Protected against cross-origin attacks  
✅ **Environment**: Secrets in `.env` (not in code)  

---

## 🎯 Next Steps

1. ✅ **Setup complete** - App is running
2. 📝 **Customize** - Change colors, add languages
3. 🧪 **Test** - Try all features
4. 🚀 **Deploy** - Use Vercel/Netlify for frontend, Heroku/Railway for backend
5. 📈 **Extend** - Add more games, features

---

## 📝 Useful Commands

```bash
# Frontend
npm run dev      # Start dev server
npm run build    # Build for production
npm run preview  # Preview production build

# Backend
npm start        # Start server
npm run dev      # Start with auto-reload
```

---

## 🌐 Deployment Links

**Frontend**: Vercel + Netlify  
**Backend**: Heroku + Railway  
**Database**: MongoDB Atlas  

---

## 💡 Tips

- Use Postman to test API endpoints
- Use MongoDB Compass to view database
- Check browser console for errors
- Check server terminal for logs
- Use `npm install` if dependencies fail

---

## 📞 Support

- Check README.md files in each folder
- Review API documentation in server/README.md
- Check frontend structure in client/README.md
- Look at example .env files

---

## ✨ You're All Set!

🎉 **LinguaPlay is ready to use!**

**Frontend**: http://localhost:3000  
**Backend**: http://localhost:5000

Enjoy building an amazing language learning platform! 🌍📚

---

**Developed by Sunit Katuwal**

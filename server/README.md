# Backend Setup & Documentation

## 📋 Prerequisites

- Node.js 16+
- MongoDB (local or MongoDB Atlas)
- npm or yarn

## 🚀 Installation

```bash
cd server
npm install
```

## ⚙️ Environment Variables

Create a `.env` file in the server directory:

```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/linguaplay

# JWT
JWT_SECRET=your_super_secret_jwt_key_change_in_production_12345
JWT_EXPIRE=7d

# CORS
CLIENT_URL=http://localhost:3000
```

## 🏃 Running the Server

Development mode with auto-reload:
```bash
npm run dev
```

Production mode:
```bash
npm start
```

Server will run on `http://localhost:5000`

## 📚 API Documentation

### Authentication Routes (`/auth`)

#### Signup
```
POST /auth/signup
Content-Type: application/json

{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "password123"
}

Response:
{
  "message": "Signup successful",
  "token": "eyJhbGc...",
  "user": {
    "id": "...",
    "username": "john_doe",
    "email": "john@example.com",
    "avatar": "https://..."
  }
}
```

#### Login
```
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response:
{
  "message": "Login successful",
  "token": "eyJhbGc...",
  "user": { ... }
}
```

#### Verify Token
```
GET /auth/verify
Authorization: Bearer {token}

Response:
{
  "user": { ... }
}
```

### User Routes (`/users`)

All routes require authentication header: `Authorization: Bearer {token}`

#### Get Profile
```
GET /users/profile

Response:
{
  "user": {
    "id": "...",
    "username": "john_doe",
    "email": "john@example.com",
    "xp": 1500,
    "level": 3,
    "streak": 12,
    "badges": [ ... ]
  }
}
```

#### Update Profile
```
PUT /users/profile
Content-Type: application/json

{
  "username": "new_username",
  "avatar": "https://...",
  "darkMode": true
}

Response:
{
  "message": "Profile updated",
  "user": { ... }
}
```

#### Get Stats
```
GET /users/stats

Response:
{
  "stats": {
    "xp": 1500,
    "level": 3,
    "streak": 12,
    "totalLessonsCompleted": 5,
    "badges": [ ... ]
  }
}
```

#### Add XP
```
POST /users/xp
Content-Type: application/json

{
  "xp": 50
}

Response:
{
  "message": "XP added",
  "user": { ... }
}
```

### Language Routes (`/languages`)

#### Get All Languages
```
GET /languages

Response:
{
  "languages": [
    {
      "_id": "...",
      "name": "Japanese",
      "code": "ja",
      "flag": "🇯🇵",
      "totalLessons": 25,
      "difficulty": "beginner"
    },
    ...
  ]
}
```

#### Get Lessons for Language
```
GET /languages/{languageId}/lessons

Response:
{
  "lessons": [
    {
      "_id": "...",
      "title": "Greetings",
      "description": "Learn basic greetings",
      "level": 1,
      "xpReward": 10,
      "estimatedDuration": 15
    },
    ...
  ]
}
```

### Game Routes (`/games`)

All routes require authentication.

#### Save Game Score
```
POST /games/score
Authorization: Bearer {token}
Content-Type: application/json

{
  "gameType": "wordMatch",
  "languageId": "660000000000000000000001",
  "score": 850,
  "maxScore": 1000,
  "correctAnswers": 8,
  "totalQuestions": 10,
  "duration": 120,
  "difficulty": "medium"
}

Response:
{
  "message": "Game score saved",
  "game": { ... },
  "xpEarned": 42,
  "userStats": {
    "xp": 1542,
    "level": 3,
    "totalGamesPlayed": 5
  }
}
```

#### Get Game History
```
GET /games/history
Authorization: Bearer {token}

Response:
{
  "games": [
    {
      "_id": "...",
      "gameType": "wordMatch",
      "score": 850,
      "maxScore": 1000,
      "xpEarned": 42,
      "completedAt": "2024-01-15T10:30:00Z"
    },
    ...
  ]
}
```

### Quiz Routes (`/quiz`)

#### Submit Quiz
```
POST /quiz/submit
Authorization: Bearer {token}
Content-Type: application/json

{
  "languageId": "660000000000000000000001",
  "questions": [
    {
      "questionId": "1",
      "answer": "correct_option"
    },
    ...
  ],
  "totalTimeSpent": 240
}

Response:
{
  "message": "Quiz submitted",
  "quiz": { ... },
  "userStats": {
    "xp": 1600,
    "totalLessonsCompleted": 6
  }
}
```

---

## 🗄️ Database Schema

### User
- username (unique)
- email (unique)
- password (hashed)
- avatar
- xp
- level
- streak / maxStreak
- totalLessonsCompleted
- totalGamesPlayed
- badges
- preferences (darkMode, soundEnabled, etc.)
- learningLanguages

### Language
- name
- code
- flag
- description
- totalLessons
- difficulty

### Lesson
- languageId (ref)
- title
- description
- level
- content (vocabulary, grammar, dialogue)
- xpReward
- estimatedDuration

### Game
- userId (ref)
- gameType
- languageId (ref)
- score
- maxScore
- xpEarned
- duration
- difficulty

### Quiz
- userId (ref)
- languageId (ref)
- questions (array with answers)
- score
- percentage
- xpEarned

---

## 🔒 Security Features

✅ Password hashing with bcryptjs  
✅ JWT authentication  
✅ Input validation with Joi  
✅ CORS protection  
✅ Error handling middleware  
✅ MongoDB injection protection via Mongoose  

---

## 🧪 Testing Endpoints

Using cURL or Postman:

### Register
```bash
curl -X POST http://localhost:5000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### Get Profile
```bash
curl -X GET http://localhost:5000/users/profile \
  -H "Authorization: Bearer {token}"
```

---

## 🚀 Production Deployment

1. Set `NODE_ENV=production`
2. Use strong JWT_SECRET
3. Set up MongoDB Atlas for production database
4. Configure CLIENT_URL for frontend domain
5. Enable HTTPS
6. Use environment-specific passwords and keys

---

**Need help? Check error logs or open an issue!**

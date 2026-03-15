# 🎮 Learnova — Gamified Programming Learning Platform

## Quick Start

### Prerequisites
- **Node.js** (v18+ recommended)
- **MongoDB** running locally on port 27017

### 1. Install dependencies
```
npm install
```

### 2. Start MongoDB
Make sure MongoDB is running. On Windows, open a terminal and run:
```
mongod
```
Or start it from the MongoDB service manager.

### 3. Seed the leaderboard (optional but recommended)
```
npm run seed
```
This adds 15 demo players so the leaderboard looks populated.

### 4. Start the development server
```
npm run dev
```
Server starts at **http://localhost:5000**

---

## Project Structure
```
learnova/
├── server/             ← Node.js + Express backend
│   ├── index.js        ← Entry point
│   ├── models/         ← Mongoose models (User, Progress)
│   ├── routes/         ← API routes (auth, user, progress, leaderboard)
│   ├── middleware/      ← JWT auth middleware
│   └── seed.js         ← Demo data seeder
├── public/             ← Frontend (HTML + CSS + JS)
│   ├── index.html      ← Home Page
│   ├── login.html      ← Login / Signup
│   ├── dashboard.html  ← User Dashboard
│   ├── languages.html  ← Programming Languages
│   ├── levels.html     ← Level Challenges
│   ├── leaderboard.html← Leaderboard
│   ├── achievements.html← Achievements
│   ├── profile.html    ← Profile
│   ├── css/global.css  ← Design system
│   └── js/             ← Frontend modules
├── .env                ← Environment variables
└── package.json
```

## Environment Variables (.env)
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/learnova
JWT_SECRET=learnova_super_secret_key_2024
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/signup | Create account |
| POST | /api/auth/login | Login |
| GET | /api/auth/me | Get current user |
| GET | /api/user/:id | Get profile |
| PUT | /api/user/:id | Update profile |
| POST | /api/user/xp | Add XP |
| POST | /api/progress/complete | Mark level done |
| GET | /api/progress/:userId | Get user progress |
| GET | /api/leaderboard/global | Global rankings |
| GET | /api/leaderboard/weekly | Weekly rankings |

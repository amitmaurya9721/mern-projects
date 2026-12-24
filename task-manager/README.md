# Task Manager (MERN)

A full stack to-do app with user login.

## Features
- Register and login (JWT, hashed passwords)
- Add, complete and delete tasks
- Each user sees only their own tasks

## Tech Stack
React (Vite), Node.js, Express, MongoDB Atlas

## Screenshot
![Dashboard](screenshots/dashboard.png)

## Run Locally
1. Create `backend/.env` with `PORT=5000`, `MONGO_URI`, `JWT_SECRET`
2. Backend: `cd backend && npm install && node server.js`
3. Frontend (new terminal): `cd frontend && npm install && npm run dev`
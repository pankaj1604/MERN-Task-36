# Task 36: JWT Authentication App

Full-stack authentication app using Express.js, JSON Web Tokens (JWT), and React (Vite).

## Setup & Run

### 1. Backend
```bash
cd backend
npm install
npm start
```
Runs on `http://localhost:5000`.

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
```
Runs on `http://localhost:5173`.

## API Endpoints
- `POST /register` — Register a new user (`{ username, password }`)
- `POST /login` — Authenticate user and receive a JWT (`{ username, password }`)
- `GET /protected` — Protected route requiring `Authorization: Bearer <token>` header

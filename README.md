# 🍦 Scoop & Smile — Ice Cream Shop Feedback

A full-stack feedback collection website for an ice cream shop where customers can rate their experience, pick their favorite flavor, and leave comments.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React (Vite) + Tailwind CSS |
| Backend | Node.js + Express |
| Database | PostgreSQL (Aiven) |

## Quick Start

### 1. Database Setup
1. Create a free PostgreSQL instance on [Aiven](https://aiven.io/)
2. Run the schema SQL from `backend/src/db/schema.sql`
3. Copy the connection string

### 2. Backend
```bash
cd backend
cp .env.example .env
# Edit .env with your DATABASE_URL, ADMIN_TOKEN, etc.
npm install
npm run dev
```
The API will run on `http://localhost:5000`.

### 3. Frontend
```bash
cd frontend
cp .env.example .env
# Edit .env with your backend URL
npm install
npm run dev
```
The app will run on `http://localhost:5173`.

## API Endpoints

| Method | Route | Description |
|---|---|---|
| `POST` | `/api/feedback` | Submit new feedback |
| `GET` | `/api/feedback` | Fetch all feedback (admin, token-protected) |
| `GET` | `/api/feedback/stats` | Aggregate stats (avg rating, top flavor) |
| `GET` | `/api/health` | Health check |

## Deployment

- **Database**: Aiven (PostgreSQL)
- **Backend**: Render — set build command `npm install`, start command `node src/server.js`
- **Frontend**: Vercel — set env var `VITE_API_URL` to your Render backend URL

## Environment Variables

### Backend (`backend/.env`)
```
DATABASE_URL=postgres://user:password@aiven-host:port/dbname?sslmode=require
PORT=5000
ADMIN_TOKEN=your_admin_secret
FRONTEND_URL=https://your-app.vercel.app
```

### Frontend (`frontend/.env`)
```
VITE_API_URL=http://localhost:5000
```

---

Made with 💕 and sprinkles.

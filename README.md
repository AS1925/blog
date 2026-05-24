# Ani Blog

A small full-stack blog application with a Python FastAPI backend and a React + Vite frontend.

## Project structure

- `backend/` — FastAPI backend, SQLite-ready database, JWT auth, CRUD for posts and comments.
- `frontend/` — React frontend with authentication, post creation/editing, comments, and a public feed.

---

## Backend setup

1. Open a terminal in `backend/`
2. Create a virtual environment:
   - Windows PowerShell:
     ```powershell
     python -m venv .venv
     .\.venv\Scripts\Activate.ps1
     ```
   - Windows CMD:
     ```cmd
     python -m venv .venv
     .\.venv\Scripts\activate.bat
     ```
3. Install dependencies:
   ```powershell
   python -m pip install --upgrade pip
   pip install -r requirements.txt
   ```
4. Copy `.env.example` to `.env` and update values if needed:
   ```powershell
   copy .env.example .env
   ```
5. Run the backend server:
   ```powershell
   uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
   ```
6. Verify it is running at:
   - `http://localhost:8000/api/health`

### Default environment variables

The backend uses the following defaults when `.env` is missing:

- `DATABASE_URL=sqlite:///./ani_blog.db`
- `JWT_SECRET_KEY=change-me-in-production`
- `ACCESS_TOKEN_EXPIRE_MINUTES=10080`
- `FRONTEND_ORIGIN=http://localhost:5173`

---

## Frontend setup

1. Open a terminal in `frontend/`
2. Install dependencies:
   ```powershell
   npm install
   ```
3. Start the frontend:
   ```powershell
   npm run dev
   ```
4. Open the app in a browser at:
   - `http://localhost:5173`

### Frontend environment override

To override the backend API base URL, create `frontend/.env` with:

```env
VITE_API_URL=http://localhost:8000/api
```

---

## Notes

- The backend automatically creates the SQLite database file when the app starts.
- Register a new account, then create, edit, delete posts, and comment on posts.
- The `/api/auth/login`, `/api/auth/register`, `/api/posts`, and `/api/posts/{id}` routes are available.

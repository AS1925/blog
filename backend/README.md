# Backend - Ani Blog

## Run locally

1. Create and activate a Python virtual environment.
2. Install dependencies:
   ```powershell
   pip install -r requirements.txt
   ```
3. Copy `.env.example` to `.env` and adjust values as needed.
4. Start the app:
   ```powershell
   uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
   ```

## API endpoints

- `GET /api/health`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/users/me`
- `GET /api/posts`
- `GET /api/posts/{post_id}`
- `POST /api/posts`
- `PUT /api/posts/{post_id}`
- `DELETE /api/posts/{post_id}`
- `POST /api/posts/{post_id}/comments`
- `DELETE /api/posts/{post_id}/comments/{comment_id}`

## Environment variables

- `DATABASE_URL` — Database connection string.
- `JWT_SECRET_KEY` — Secret for signing tokens.
- `ACCESS_TOKEN_EXPIRE_MINUTES` — Token lifetime in minutes.
- `FRONTEND_ORIGIN` — Allowed origin for CORS.

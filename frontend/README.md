# Frontend - Ani Blog

This frontend is a React + Vite application with authentication, a public feed, post creation/editing, and comments.

## Run locally

1. Open a terminal in `frontend/`
2. Install dependencies:
   ```powershell
   npm install
   ```
3. Start the frontend:
   ```powershell
   npm run dev
   ```
4. Open the app in the browser at:
   - `http://localhost:5173`

## Backend API URL

The frontend uses `VITE_API_URL` to call the backend. By default it points to:

```env
VITE_API_URL=http://localhost:8000/api
```

If needed, create `frontend/.env` and override the value.

## Notes

- The app stores auth tokens in `localStorage`.
- Protected pages include create, edit, and my-posts.
- Public pages include feed and individual post views.

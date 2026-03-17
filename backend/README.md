# Backend API

## Setup

1. `cd backend`
2. `npm install`
3. Create `.env` (copy from `.env.example`)
4. `npm run dev` or `npm start`

## Auth

- POST `/api/auth/login`
  - body: `{ "email": "admin@example.com", "password": "admin123" }`
  - returns: `{ token, profile, email }`
- POST `/api/auth/logout`
  - no body
- GET `/api/auth/me`
  - header: `Authorization: Bearer <token>`

## Profile

- GET `/api/profile`
  - auth required
- PUT `/api/profile`
  - auth required
  - body example:
    ```json
    {
      "name": "Your Name",
      "title": "Video Editor",
      "bio": "Short bio",
      "location": "Dhaka",
      "avatarUrl": "https://...",
      "socials": { "instagram": "...", "youtube": "..." }
    }
    ```

## Public Profile

- GET `/api/public/profile`
  - public

## Works (Cloudinary Uploads)

- GET `/api/works`
  - public
- POST `/api/works`
  - auth required
  - `multipart/form-data`
  - fields: `title` (required), `description`, `tags` (comma-separated), `type` (optional)
  - file field: `media` (image or video)
- PUT `/api/works/:id`
  - auth required
  - same fields as POST (file optional)
- DELETE `/api/works/:id`
  - auth required

## Contact

- POST `/api/contact`
  - body: `{ "name": "Jane", "email": "jane@mail.com", "subject": "Project", "message": "Hello" }`

## Security Notes

- `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `MONGO_URI`, and Cloudinary keys are required to start.
- `CORS_ORIGINS` must be set (comma-separated allowed origins).
- Rate limits can be tuned with `AUTH_RATE_LIMIT` and `CONTACT_RATE_LIMIT`.
- SMTP credentials are required for `/api/contact`.

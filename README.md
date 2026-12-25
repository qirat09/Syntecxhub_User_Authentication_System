# User Authentication System

Signup and login API with bcrypt password hashing and JWT-protected routes.
Built with Node.js, Express and MongoDB.

## Requirements

Node.js 20.19.0 or higher.

## Setup

1. `npm install`
2. Copy `.env.example` to `.env` and set `JWT_SECRET` and `MONGO_URI`
3. Start MongoDB (local or Atlas), then `npm start`

## Endpoints

| Method | Route | Body / Header |
|---|---|---|
| POST | /api/auth/signup | `{ "username", "email", "password" }` |
| POST | /api/auth/login | `{ "identifier", "password" }` (username or email) |
| GET | /api/users/me | `Authorization: Bearer <token>` |

## Errors

400 bad input, 401 invalid credentials or invalid/expired token,
404 not found, 409 username or email taken.

To test token expiry, set `JWT_EXPIRES_IN=1m` in `.env`, restart, log in,
wait one minute and call `/api/users/me`. It returns `401 Token expired`.

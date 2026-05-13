# Flutter User Auth Backend

Production-grade Node.js, Express, TypeScript, PostgreSQL, Prisma, JWT, bcrypt, and Zod backend module for Flutter mobile user authentication.

This repository intentionally implements only user and authentication APIs. Product, order, payment, admin, and notification modules are left for future expansion.

## Features

- Email signup and login with bcrypt password hashing
- Mobile OTP send and verify flow with hashed OTP storage
- JWT access and refresh tokens
- PostgreSQL schema managed by Prisma
- Centralized validation, auth, role, and error middleware
- Soft-delete user profile endpoint
- Standard API response format
- Role middleware ready for future `ADMIN` routes

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Copy environment variables:

```bash
cp .env.example .env
```

3. Update `DATABASE_URL`, `JWT_ACCESS_SECRET`, and `JWT_REFRESH_SECRET` in `.env`.

4. Run Prisma migration:

```bash
npm run prisma:migrate
```

5. Start the development server:

```bash
npm run dev
```

The API runs on `http://localhost:4000` by default.

## Docker Setup

Use this option for a fresh setup with PostgreSQL included.

1. Build and start the API and database:

```bash
docker compose up --build
```

2. The API runs on:

```bash
http://localhost:4000
```

3. Stop the containers:

```bash
docker compose down
```

4. Stop containers and remove the PostgreSQL volume data:

```bash
docker compose down -v
```

The Docker setup runs Prisma migrations automatically before starting the API.

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Compile TypeScript to `dist`
- `npm start` - Run compiled server
- `npm run typecheck` - Type-check without emitting files
- `npm run prisma:generate` - Generate Prisma client
- `npm run prisma:migrate` - Create and apply Prisma migrations
- `npm run prisma:studio` - Open Prisma Studio

## Environment Variables

```env
NODE_ENV=development
PORT=4000
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/flutter_auth?schema=public"
JWT_ACCESS_SECRET="replace-with-a-long-random-access-secret"
JWT_REFRESH_SECRET="replace-with-a-long-random-refresh-secret"
JWT_ACCESS_EXPIRES_IN="15m"
JWT_REFRESH_EXPIRES_IN="7d"
BCRYPT_SALT_ROUNDS=12
OTP_EXPIRES_IN_MINUTES=5
OTP_MAX_ATTEMPTS=5
```

## API Response Format

Success:

```json
{
  "success": true,
  "message": "Login successful",
  "data": {}
}
```

Error:

```json
{
  "success": false,
  "message": "Invalid credentials",
  "errors": []
}
```

## API Examples

### Email Signup

`POST /api/v1/auth/signup/email`

```json
{
  "fullName": "Gowrav",
  "email": "test@example.com",
  "password": "StrongPassword@123"
}
```

### Email Login

`POST /api/v1/auth/login/email`

```json
{
  "email": "test@example.com",
  "password": "StrongPassword@123"
}
```

### Send OTP

`POST /api/v1/auth/otp/send`

```json
{
  "mobileNumber": "9876543210",
  "purpose": "LOGIN"
}
```

In development, the generated OTP is returned in the response. In production, the response omits the OTP.

### Verify OTP

`POST /api/v1/auth/otp/verify`

```json
{
  "mobileNumber": "9876543210",
  "otp": "123456",
  "fullName": "Gowrav"
}
```

### Refresh Token

`POST /api/v1/auth/refresh-token`

```json
{
  "refreshToken": "your-refresh-token"
}
```

### Get Logged-In User

`GET /api/v1/users/me`

Header:

```http
Authorization: Bearer your-access-token
```

### Update Logged-In User

`PATCH /api/v1/users/me`

Header:

```http
Authorization: Bearer your-access-token
```

Body:

```json
{
  "fullName": "New Name"
}
```

### Delete Logged-In User

`DELETE /api/v1/users/me`

Header:

```http
Authorization: Bearer your-access-token
```

## Security Notes

- Passwords are always hashed with bcrypt.
- OTPs are always hashed with bcrypt before persistence.
- `password_hash` is never returned by API responses.
- Access tokens use short expiry; refresh tokens use longer expiry.
- OTP route contains explicit placeholders for rate limiting and SMS provider integration.
- User delete is a soft delete using `status = DELETED`.

## Postman

Import `postman_collection.json` into Postman. Set the collection variables:

- `baseUrl`: `http://localhost:4000`
- `accessToken`: set automatically after login/signup examples or manually
- `refreshToken`: set automatically after login/signup examples or manually

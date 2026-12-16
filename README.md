# E-Commerce API

A simple Express.js API with user authentication and JWT-protected product routes.

## Features

- User registration and login
- JWT generation with a one-hour expiry
- JWT stored in an HTTP-only cookie named `jwtToken`
- Protected product API
- Missing, invalid, tampered, and expired tokens return `401 Unauthorized`

## Requirements

- Node.js
- npm

## Installation

```bash
npm install
```

## Run the Server

```bash
npm start
```

The server runs at `http://localhost:3000`.

## API Routes

### Register a User

```http
POST /api/user/register
Content-Type: application/json

{
  "name": "John",
  "email": "john@example.com",
  "password": "password123"
}
```

Example:

```bash
curl -X POST http://localhost:3000/api/user/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com","password":"password123"}'
```

### Login

```http
POST /api/user/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

Example:

```bash
curl -c cookies.txt -X POST http://localhost:3000/api/user/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

A successful login:

- Generates a JWT
- Returns the token in the JSON response
- Stores the token in the `jwtToken` cookie
- Sets the cookie to expire in one hour

A default user is available for testing:

```text
Email: krvivi28@gmail.com
Password: vivek28@
```

### Get Products

This route is protected by JWT authentication.

```http
GET /api/product
```

Using the cookie saved during login:

```bash
curl -b cookies.txt http://localhost:3000/api/product
```

A valid token grants access and returns the product list.

## Authentication Responses

Missing token:

```json
{
  "success": false,
  "msg": "Token missing"
}
```

Invalid or expired token:

```json
{
  "success": false,
  "msg": "Invalid or expired token"
}
```

Both responses use HTTP status `401`.

## Project Structure

```text
index.js                         Express app setup
server.js                        Server entry point
src/
  middlewares/
    jwtAuth.js                   JWT cookie validation middleware
  features/
    user/
      controller/                Register and login controllers
      model/                     In-memory user storage
      routes/                    User routes
    product/
      controller/                Product controllers
      model/                     In-memory product storage
      routes/                    Product routes
```

## Notes

- User and product data are stored in memory. Data resets whenever the server restarts.
- The JWT secret is currently hardcoded as `YOUR_SECRET` for learning purposes.
- For a production application, store the secret in an environment variable and configure secure cookie options such as `secure` and `sameSite`.

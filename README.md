# API Gateway

A lightweight Node.js/Express API gateway with JWT authentication, rate limiting, request logging, and reverse proxying to backend microservices — built stage by stage, with each stage a real, working commit.

**Repo:** https://github.com/Sagarsharmaa1/API-GateWay

## Features

- **JWT authentication** — login route issues a signed token; middleware verifies it on protected routes
- **Reverse proxy** — routes `/api/users` and `/api/products` to separate backend services via `http-proxy-middleware`
- **Rate limiting** — strict IP-based limiting on login to block brute-force attempts, separate user-based limiting on the proxied API
- **Centralized logging** — Winston logs every request (method, route, status code, latency, user) to console and file
- **Security middleware** — Helmet and CORS configured on every request
- **Centralized config** — all environment variables validated and exported from a single module

## Tech Stack

Node.js · Express · JWT (jsonwebtoken) · express-rate-limit · http-proxy-middleware · Winston · Helmet · CORS · dotenv

## Project Structure

```
server/
├── config/
│   └── env.js              # centralized environment config
├── middleware/
│   ├── auth.js              # JWT verification middleware
│   ├── logger.js            # Winston logger + request logging middleware
│   └── rateLimiter.js       # login and API rate limiters
├── routes/
│   ├── authRoutes.js        # POST /auth/login
│   └── proxyRoutes.js       # /api/users, /api/products (proxied, auth-gated)
├── mock-services/
│   ├── userService.js       # mock backend on port 4001
│   └── productService.js    # mock backend on port 4002
├── logs/                    # generated at runtime, gitignored
├── .env.example
└── server.js
```

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm

### Installation

```bash
git clone https://github.com/Sagarsharmaa1/API-GateWay.git
cd API-GateWay/server
npm install
```

### Environment Variables

Copy the example file and fill in your own values:

```bash
cp .env.example .env
```

```env
PORT=3000
JWT_SECRET=replace_this_with_a_long_random_string
JWT_EXPIRES_IN=1h
USER_SERVICE_URL=http://localhost:4001
PRODUCT_SERVICE_URL=http://localhost:4002
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX=100
```

> Set a real, random `JWT_SECRET` before deploying anywhere beyond local development.

### Running

Start the mock backend services (in separate terminals):

```bash
node mock-services/userService.js
node mock-services/productService.js
```

Start the gateway:

```bash
node server.js
```

The gateway runs on `http://localhost:3000` by default.

## API Reference

| Method | Route | Auth required | Description |
|---|---|---|---|
| GET | `/health` | No | Health check |
| POST | `/auth/login` | No | Returns a JWT on valid credentials |
| GET | `/api/users` | Yes | Proxied to user service |
| GET | `/api/users/:id` | Yes | Proxied to user service |
| GET | `/api/products` | Yes | Proxied to product service |
| GET | `/api/products/:id` | Yes | Proxied to product service |

### Example: Login and call a protected route

```bash
TOKEN=$(curl -s -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"demo","password":"password123"}' \
  | python3 -c "import sys,json; print(json.load(sys.stdin)['token'])")

curl http://localhost:3000/api/users -H "Authorization: Bearer $TOKEN"
```

A request without a valid token returns `401 Unauthorized`.

## How It Works

Requests flow through the gateway in this order:

```
Helmet → CORS → JSON parser → Request logger → Auth middleware → Rate limiter → Proxy
```

Auth runs **before** rate limiting on the proxied API so requests can be throttled per authenticated user rather than per IP — while the login route itself is throttled by IP, since there's no user identity yet at that point.

## Known Limitations / Roadmap

This project is still in progress. Known gaps I'm actively working on:

- [ ] Hash user passwords with bcrypt (currently plaintext comparison for the demo user)
- [ ] Add request body validation on `/auth/login`
- [ ] Add automated tests (Jest/Supertest)
- [ ] Add graceful shutdown handling
- [ ] Dockerize the gateway and mock services

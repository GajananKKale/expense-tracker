# Expense Tracker (MERN Stack)

A full-stack expense tracking web application that lets users register, log in, and manage their personal expenses securely.

## What I Built

I built a complete MERN (MongoDB, Express, React, Node.js) application with JWT-based authentication and full CRUD functionality for tracking expenses.

### Backend (Node.js + Express + MongoDB)
- **User authentication**: registration and login endpoints with passwords hashed using `bcryptjs` and session handling via JWT (`jsonwebtoken`).
- **Protected routes**: an auth middleware verifies the JWT from the `Authorization: Bearer <token>` header and attaches the logged-in user to each request.
- **Expense management API**:
  - `POST /api/expenses` — add a new expense
  - `GET /api/expenses` — fetch all expenses
  - `GET /api/expenses/:id` — fetch a single expense
  - `PUT /api/expenses/:id` — update an expense
- **Database models** (Mongoose):
  - `User` — username, email, password (hashed), fullname
  - `Expense` — name, amount, date, description, linked to the user who created it
- **Config**: environment-based configuration (`.env`) for port, MongoDB connection string, JWT secret, and allowed frontend origin (CORS).

### Frontend (React + Vite)
- Built with React 19 and Vite, styled using Bootstrap.
- **Client-side routing** with `react-router-dom`:
  - `/` — Login page
  - `/register` — Registration page
  - `/home` — Expense tracker dashboard (protected)
  - `/expense-list` — List of all expenses (protected)
  - `/add-expense` — Add a new expense (protected)
  - `/update-expense/:id` — Edit an existing expense (protected)
- **Protected routes**: a `ProtectedRoute` component guards authenticated pages so only logged-in users can access them.
- **API communication** via `axios` to talk to the backend.

## Tech Stack
| Layer | Technology |
|---|---|
| Frontend | React 19, Vite, React Router, Bootstrap, Axios |
| Backend | Node.js, Express 5 |
| Database | MongoDB with Mongoose |
| Auth | JWT + bcrypt password hashing |

## Project Structure
```
JFORCETASK/
├── backend/
│   ├── config/         # DB connection
│   ├── controller/      # Route handlers (user, expenses)
│   ├── middleware/       # JWT auth protection
│   ├── model/           # Mongoose schemas (User, Expense)
│   ├── route/           # API routes
│   └── index.js         # Server entry point
└── frontend/
    └── src/
        ├── component/    # Nav, ProtectedRoute
        ├── pages/        # Login, Registration, Dashboard, Expense pages
        └── App.jsx       # App entry point
```

## How to Run It

**Backend**
```bash
cd backend
npm install
npm run dev
```
Requires a `.env` file with:
```
PORT=your_port
MONGO_URL=your_mongodb_connection_string
SECRET_KEY=your_jwt_secret
FRONTENDURL=http://localhost:5173
```

**Frontend**
```bash
cd frontend
npm install
npm run dev
```

## Key Features
- Secure user registration & login with hashed passwords
- JWT-based session authentication
- Full CRUD for personal expenses
- Protected client-side routes so only authenticated users see the dashboard
- Clean separation of concerns between backend (API/DB) and frontend (UI)

## Possible Future Improvements
- Delete expense endpoint/route
- Expense filtering by date range or category
- Charts/analytics for spending summaries
- Server-side input validation library (e.g., Joi/Zod)
- Refresh tokens / logout endpoint
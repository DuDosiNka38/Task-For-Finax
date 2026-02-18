# Todo Fullstack Application

A full-stack Todo application with user authentication, filtering, pagination, and CRUD operations.

The project consists of a Vue 3 frontend and a Node.js + Express backend with SQLite.

---

## Overview

This application allows users to:

* Register and log in
* Manage personal todo items
* Create, edit, delete, and toggle todos
* Filter todos by status (all / completed / uncompleted)
* Browse todos with server-side pagination
* Persist authentication using JWT

Each user has access only to their own todos.

---

## Technologies Used

### Frontend (client)

* Vue 3 (Composition API)
* Vue Router
* Pinia (state management)
* Axios
* Vite

### Backend (server)

* Node.js
* Express
* better-sqlite3 (SQLite database)
* JWT (jsonwebtoken)
* bcryptjs (password hashing)
* dotenv
* CORS

### Tooling

* npm workspaces (monorepo)
* concurrently (run client + server together)

---

## Project Structure

```
Finax/
│
├── app/                 # Vue 3 application
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── stores/
│   │   └── router/
│   └── package.json
│
├── server/                 # Express backend
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── database/
│   └── server.js
│
└── package.json            # Root workspace config
```

---

## Setup Instructions

### 1. Clone the repository

```
git clone <repository-url>
cd Task-For-Finax
```

### 2. Install dependencies

Install all dependencies for both client and server:

```
npm install
```

---

## How to Run the Application

### Development (client + server)

```
npm run dev
```

* Frontend: http://localhost:5173
* Backend: http://localhost:3000

### Run backend only

```
npm run server
```

### Run frontend only

```
npm run app
```

---

## Backend API Documentation

Base URL:

```
http://localhost:3000/api
```

### Authentication

#### Register

```
POST /auth/registration
```

Body:

```json
{
  "name": "John",
  "email": "john@example.com",
  "password": "password"
}
```

Response:

```
{
  success: true,
  data: { token }
}
```

---

#### Login

```
POST /auth/login
```

Body:

```json
{
  "email": "john@example.com",
  "password": "password"
}
```

---

### Todos (Protected)

All endpoints require:

```
Authorization: Bearer <token>
```

---

#### Get Todos (with pagination and filtering)

```
GET /todos?page=1&limit=10&status=completed|uncompleted
```

Query params:

* page (default: 1)
* limit (default: 10)
* status:

  * completed
  * uncompleted
  * omit for all

---

#### Create Todo

```
POST /todos
```

Body:

```json
{
  "title": "Buy milk",
  "description": "Optional"
}
```

---

#### Update Todo

```
PUT /todos/:id
```

---

#### Toggle Todo

```
PATCH /todos/:id/toggle
```

---

#### Delete Todo

```
DELETE /todos/:id
```

---

## Future Improvements

If more time were available:

### Frontend

* Form validation (email, password rules)
* Search
* Loading skeletons
* Toast notifications
* Dark mode
* Better mobile responsiveness
* Unit tests (Vitest)

### Backend

* Input validation (Joi / Zod)
* Rate limiting
* Refresh tokens
* User profile endpoint
* tests

### Architecture

* Docker setup
* Environment configuration for production
* CI/CD pipeline

---



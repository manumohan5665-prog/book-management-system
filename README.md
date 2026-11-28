# Book Management System

A full-stack Book Management System built using the MERN stack (MongoDB, Express.js, React.js, Node.js).

## Features

### Authentication
- User registration and login
- Password hashing with bcrypt
- JWT authentication
- Protected routes
- Role-based authorization (Admin and User)

### Book Management
- Create, read, update and delete books
- User-specific book ownership
- Admin can view all books
- Search by title and author
- Filter by category
- Sort books
- Pagination

### Frontend
- React.js
- React Router
- Axios
- Authentication Context
- Responsive dashboard
- Dashboard statistics

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT
- bcryptjs

## Project Structure

Book-Management-System/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── routes/
│   │   └── services/
│   └── package.json
│
└── README.md

## Installation

### 1. Clone the repository

git clone YOUR_GITHUB_REPOSITORY_URL

### 2. Backend Setup

cd backend
npm install

Create a `.env` file:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

Start backend:

npm run dev

### 3. Frontend Setup

Open another terminal:

cd frontend
npm install
npm run dev

## API Routes

### Authentication

POST /api/auth/signup
POST /api/auth/login

### Books

GET /api/books
POST /api/books
PUT /api/books/:id
DELETE /api/books/:id

Protected routes require a valid JWT token.

## Environment Variables

Never upload your `.env` file or expose database credentials and JWT secrets.

## Author

Manu Mohandas

GitHub: https://github.com/manumohan5665-prog/book-management-system.git

LinkedIn: https://linkedin.com/in/manu-mohandas-dev
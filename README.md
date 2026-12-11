# Student Management System

A full-stack web app to add, view, update and delete student records. Built as Task 2 of the Auspify Technologies Full Stack Development Internship.

**Live demo:** <add your Vercel link>  
**API:** <add your Render link>

## Features
- Add students with name, roll number, department, year, email and phone
- View all students in a table, with live search by name, roll number or department
- View full details of one student
- Edit and delete records (with confirmation)
- Validation on both frontend and backend (unique roll number, valid email, 10-digit phone)
- Responsive layout for mobile and desktop, light and dark mode

## Tech stack
| Layer | Technology |
|---|---|
| Frontend | React (Vite), CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas with Mongoose |

## API endpoints
| Method | Endpoint | Description |
|---|---|---|
| GET | /api/students?search= | Get all students (optional search) |
| GET | /api/students/:id | Get one student |
| POST | /api/students | Create a student |
| PUT | /api/students/:id | Update a student |
| DELETE | /api/students/:id | Delete a student |

## Run locally
```bash
# Backend
cd backend
npm install
cp .env.example .env   # then put your MongoDB connection string in .env
npm run dev

# Frontend (new terminal)
cd frontend
npm install
npm run dev
```

## Screenshots
See the `screenshots/` folder.

## Author
Sai Sanjay Patil

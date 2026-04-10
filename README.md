# Task Manager Frontend (React)

A React application for managing projects and tasks with role-based access control.

## Features

- 🔐 User authentication (Login)
- 📋 Project listing and details
- ✅ Task management with status and priority
- 👥 Role-based access (Admin/User)
- 📱 Responsive UI

## Pages

1. **Login** - User authentication
2. **Projects List** - View all projects
3. **Project Details** - View project tasks
4. **Create Task** - Add new task (Admin only)

## Installation

```bash
cd c:\task-frontend
npm install
```

## Running the App

```bash
npm run dev
```

The app will run on `http://localhost:3000`

## Build for Production

```bash
npm run build
```

## API Integration

The app connects to:
- **Laravel Backend**: `http://127.0.0.1:8000/api`
- **Django Service**: `http://127.0.0.1:8001/api`

## Test Credentials

- **Admin**: admin@example.com / password123
- **User**: user@example.com / password123

## Tech Stack

- React 18
- React Router v6
- Axios
- Vite

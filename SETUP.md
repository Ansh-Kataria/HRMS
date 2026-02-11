# Quick Start - Local Development

## Backend Setup & Run

```bash
# Navigate to backend directory
cd backend

# Create virtual environment (if not already created)
python3 -m venv venv

# Activate virtual environment
# On macOS/Linux:
source venv/bin/activate
# On Windows:
# venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Create .env file (if not exists)
# Copy the example and update DATABASE_URL with your PostgreSQL credentials
# DATABASE_URL=postgresql://user:password@localhost:5432/hrms_db

# Make sure PostgreSQL is running and create the database
createdb hrms_db  # or use psql: CREATE DATABASE hrms_db;

# Run the backend server
uvicorn app.main:app --reload --port 8000
```

The backend API will be available at: `http://localhost:8000`
API documentation: `http://localhost:8000/docs`

## Frontend Setup & Run

```bash
# Navigate to frontend directory (in a new terminal)
cd frontend

# Install dependencies
npm install

# (Optional) Create .env file if backend is on different URL
# VITE_API_BASE_URL=http://localhost:8000

# Run the frontend development server
npm run dev
```

The frontend will be available at: `http://localhost:3000` (or the port shown in terminal)

## Quick Commands Summary

### Backend (Terminal 1)
```bash
cd backend
source venv/bin/activate  # or venv\Scripts\activate on Windows
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

### Frontend (Terminal 2)
```bash
cd frontend
npm install
npm run dev
```

## Prerequisites
- Python 3.11+
- Node.js 18+
- PostgreSQL 14+ (running locally)
- npm or yarn

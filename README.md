# HRMS Lite - Full-Stack Application

A lightweight Human Resource Management System (HRMS) built with React, FastAPI, and PostgreSQL. This application allows administrators to manage employee records and track daily attendance.

## 🚀 Tech Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls

### Backend
- **FastAPI** - Modern Python web framework
- **SQLAlchemy** - SQL toolkit and ORM
- **PostgreSQL** - Relational database
- **Pydantic** - Data validation using Python type annotations
- **Uvicorn** - ASGI server

### Deployment
- **Vercel** - Frontend hosting
- **Render** - Backend hosting and database

## 📋 Features

### Employee Management
- ✅ Add new employees with unique Employee ID
- ✅ View list of all employees
- ✅ Delete employees (with cascade deletion of attendance records)
- ✅ Form validation (required fields, email format, unique employee ID)

### Attendance Management
- ✅ Mark attendance for employees (Present/Absent)
- ✅ View attendance records per employee
- ✅ Date-based attendance tracking
- ✅ Prevent duplicate attendance entries for same employee and date

## 🏗️ Project Structure

```
Assessment-HRMS/
├── frontend/              # React application
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Main pages (Employees, Attendance)
│   │   ├── services/      # API service layer
│   │   ├── utils/         # Utility functions
│   │   ├── App.jsx        # Main app component
│   │   └── main.jsx       # Entry point
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
├── backend/               # FastAPI application
│   ├── app/
│   │   ├── models.py      # SQLAlchemy models
│   │   ├── schemas.py     # Pydantic schemas
│   │   ├── database.py    # Database connection
│   │   ├── routes/        # API routes
│   │   │   ├── employees.py
│   │   │   └── attendance.py
│   │   └── main.py        # FastAPI app entry
│   ├── requirements.txt
│   └── render.yaml        # Render deployment config
├── README.md
└── .gitignore
```

## 🗄️ Database Schema

### Employees Table
- `id` (Primary Key, Auto-increment)
- `employee_id` (String, Unique, Required)
- `full_name` (String, Required)
- `email` (String, Required, Valid Email Format)
- `department` (String, Required)
- `created_at` (Timestamp)

### Attendance Table
- `id` (Primary Key, Auto-increment)
- `employee_id` (Foreign Key → Employees.employee_id)
- `date` (Date, Required)
- `status` (Enum: 'Present' / 'Absent', Required)
- `created_at` (Timestamp)
- Unique constraint: (employee_id, date)

## 🛠️ Local Setup

### Prerequisites
- Python 3.11+
- Node.js 18+
- PostgreSQL 14+
- npm or yarn

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Create a virtual environment:**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Set up environment variables:**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and set your PostgreSQL connection string:
   ```
   DATABASE_URL=postgresql://user:password@localhost:5432/hrms_db
   ```

5. **Create the database:**
   ```bash
   createdb hrms_db  # PostgreSQL command
   ```

6. **Run the backend server:**
   ```bash
   uvicorn app.main:app --reload --port 8000
   ```

   The API will be available at `http://localhost:8000`
   API documentation: `http://localhost:8000/docs`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables (optional for local dev):**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` if your backend is running on a different URL:
   ```
   VITE_API_BASE_URL=http://localhost:8000
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

   The frontend will be available at `http://localhost:3000`

## 📡 API Endpoints

### Employee Management

- `POST /api/employees` - Create a new employee
  - Request body: `{ "employee_id": "EMP001", "full_name": "John Doe", "email": "john@example.com", "department": "Engineering" }`
  - Response: 201 Created

- `GET /api/employees` - Get all employees
  - Response: 200 OK with array of employees

- `DELETE /api/employees/{employee_id}` - Delete an employee
  - Response: 200 OK

### Attendance Management

- `POST /api/attendance` - Mark attendance
  - Request body: `{ "employee_id": "EMP001", "date": "2024-01-15", "status": "Present" }`
  - Response: 201 Created

- `GET /api/attendance/{employee_id}` - Get attendance records for an employee
  - Response: 200 OK with array of attendance records

- `GET /api/attendance` - Get all attendance records
  - Response: 200 OK with array of attendance records

## 🚀 Deployment

### Backend Deployment (Render)

1. **Create a new Web Service on Render:**
   - Connect your GitHub repository
   - Select the `backend` directory as the root directory
   - Build command: `pip install -r requirements.txt`
   - Start command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`

2. **Create a PostgreSQL database on Render:**
   - Create a new PostgreSQL database
   - Copy the internal database URL

3. **Set environment variables:**
   - `DATABASE_URL`: Your PostgreSQL connection string
   - `PYTHON_VERSION`: 3.11.0

4. **Update CORS settings:**
   - In `backend/app/main.py`, update `allow_origins` with your frontend URL

### Frontend Deployment (Vercel)

1. **Create a new project on Vercel:**
   - Connect your GitHub repository
   - Select the `frontend` directory as the root directory
   - Framework preset: Vite

2. **Set environment variables:**
   - `VITE_API_BASE_URL`: Your deployed backend API URL (e.g., `https://hrms-lite-api.onrender.com`)

3. **Deploy:**
   - Vercel will automatically build and deploy your frontend

## ✅ Validation Rules

### Employee
- Employee ID: Required, must be unique
- Full Name: Required, non-empty
- Email: Required, valid email format
- Department: Required, non-empty

### Attendance
- Employee ID: Required, must exist in employees table
- Date: Required, valid date format (YYYY-MM-DD)
- Status: Required, must be 'Present' or 'Absent'
- Unique: One record per employee per date

## 🐛 Error Handling

The application includes comprehensive error handling:

- **400 Bad Request**: Invalid input data, duplicate entries
- **404 Not Found**: Employee or resource not found
- **500 Internal Server Error**: Server-side errors

All errors return meaningful error messages in the response.

## 📝 Assumptions & Limitations

1. **Single Admin User**: No authentication system implemented (as per requirements)
2. **No User Roles**: All users have admin privileges
3. **No Date Range Filtering**: Attendance records are shown per employee (bonus feature could add date filtering)
4. **No Dashboard**: Basic functionality only (dashboard is listed as optional bonus)
5. **CORS**: Currently allows all origins in development; should be restricted to frontend URL in production

## 🎯 Future Enhancements (Bonus Features)

- [ ] Filter attendance records by date range
- [ ] Display total present days per employee
- [ ] Basic dashboard with summary statistics
- [ ] Export attendance data to CSV
- [ ] Employee search and filtering
- [ ] Pagination for large datasets

## 📄 License

This project is created for assessment purposes.

## 👤 Author

Created as part of a full-stack development assessment.

---

**Note**: Make sure to update the CORS settings in production to only allow requests from your deployed frontend URL for security.

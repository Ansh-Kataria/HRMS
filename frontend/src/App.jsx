import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import EmployeesPage from './pages/EmployeesPage';
import AttendancePage from './pages/AttendancePage';

const Navigation = () => {
  const location = useLocation();
  
  const isActive = (path) => {
    return location.pathname === path;
  };
  
  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold text-blue-600">
              HRMS Lite
            </Link>
          </div>
          <div className="flex space-x-4">
            <Link
              to="/employees"
              className={`px-4 py-2 rounded-lg transition-colors ${
                isActive('/employees')
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              Employees
            </Link>
            <Link
              to="/attendance"
              className={`px-4 py-2 rounded-lg transition-colors ${
                isActive('/attendance')
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              Attendance
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

const HomePage = () => {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">Welcome to HRMS Lite</h1>
        <p className="text-xl text-gray-600 mb-8">
          A lightweight Human Resource Management System for managing employees and attendance.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          <Link
            to="/employees"
            className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
          >
            Manage Employees
          </Link>
          <Link
            to="/attendance"
            className="bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition-colors shadow-lg"
          >
            Track Attendance
          </Link>
        </div>
      </div>
    </div>
  );
};

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/employees" element={<EmployeesPage />} />
          <Route path="/attendance" element={<AttendancePage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

import axios from 'axios';
import { API_BASE_URL } from '../utils/constants';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Employee APIs
export const getEmployees = async () => {
  try {
    const response = await api.get('/api/employees');
    return { data: response.data, error: null };
  } catch (error) {
    return {
      data: null,
      error: error.response?.data?.detail || error.message || 'Failed to fetch employees',
    };
  }
};

export const createEmployee = async (employeeData) => {
  try {
    const response = await api.post('/api/employees', employeeData);
    return { data: response.data, error: null };
  } catch (error) {
    return {
      data: null,
      error: error.response?.data?.detail || error.message || 'Failed to create employee',
    };
  }
};

export const deleteEmployee = async (employeeId) => {
  try {
    const response = await api.delete(`/api/employees/${employeeId}`);
    return { data: response.data, error: null };
  } catch (error) {
    return {
      data: null,
      error: error.response?.data?.detail || error.message || 'Failed to delete employee',
    };
  }
};

// Attendance APIs
export const markAttendance = async (attendanceData) => {
  try {
    const response = await api.post('/api/attendance', attendanceData);
    return { data: response.data, error: null };
  } catch (error) {
    return {
      data: null,
      error: error.response?.data?.detail || error.message || 'Failed to mark attendance',
    };
  }
};

export const getAttendanceByEmployee = async (employeeId, startDate = null, endDate = null) => {
  try {
    const params = new URLSearchParams();
    if (startDate) params.append('start_date', startDate);
    if (endDate) params.append('end_date', endDate);
    
    const url = `/api/attendance/${employeeId}${params.toString() ? `?${params.toString()}` : ''}`;
    const response = await api.get(url);
    return { data: response.data, error: null };
  } catch (error) {
    return {
      data: null,
      error: error.response?.data?.detail || error.message || 'Failed to fetch attendance records',
    };
  }
};

export const getAllAttendance = async (startDate = null, endDate = null) => {
  try {
    const params = new URLSearchParams();
    if (startDate) params.append('start_date', startDate);
    if (endDate) params.append('end_date', endDate);
    
    const url = `/api/attendance${params.toString() ? `?${params.toString()}` : ''}`;
    const response = await api.get(url);
    return { data: response.data, error: null };
  } catch (error) {
    return {
      data: null,
      error: error.response?.data?.detail || error.message || 'Failed to fetch attendance records',
    };
  }
};

export const getAttendanceSummary = async (startDate = null, endDate = null) => {
  try {
    const params = new URLSearchParams();
    if (startDate) params.append('start_date', startDate);
    if (endDate) params.append('end_date', endDate);
    
    const url = `/api/attendance/stats/summary${params.toString() ? `?${params.toString()}` : ''}`;
    const response = await api.get(url);
    return { data: response.data, error: null };
  } catch (error) {
    return {
      data: null,
      error: error.response?.data?.detail || error.message || 'Failed to fetch attendance summary',
    };
  }
};

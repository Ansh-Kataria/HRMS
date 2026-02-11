import { useState, useEffect } from 'react';
import Select from './Select';
import Input from './Input';
import Button from './Button';
import ErrorMessage from './ErrorMessage';
import SuccessMessage from './SuccessMessage';
import { getEmployees } from '../services/api';

const AttendanceForm = ({ onSuccess }) => {
  const [employees, setEmployees] = useState([]);
  const [loadingEmployees, setLoadingEmployees] = useState(true);
  const [formData, setFormData] = useState({
    employee_id: '',
    date: new Date().toISOString().split('T')[0],
    status: 'Present',
  });
  
  const [errors, setErrors] = useState({});
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  useEffect(() => {
    const fetchEmployees = async () => {
      setLoadingEmployees(true);
      const result = await getEmployees();
      if (result.data) {
        setEmployees(result.data);
      }
      setLoadingEmployees(false);
    };
    fetchEmployees();
  }, []);
  
  const validate = () => {
    const newErrors = {};
    
    if (!formData.employee_id) {
      newErrors.employee_id = 'Please select an employee';
    }
    
    if (!formData.date) {
      newErrors.date = 'Date is required';
    }
    
    if (!formData.status) {
      newErrors.status = 'Status is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    setErrorMessage('');
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');
    
    if (!validate()) {
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      const { markAttendance } = await import('../services/api');
      const result = await markAttendance(formData);
      
      if (result.error) {
        setErrorMessage(result.error);
      } else {
        setSuccessMessage('Attendance marked successfully!');
        setFormData({
          employee_id: '',
          date: new Date().toISOString().split('T')[0],
          status: 'Present',
        });
        setTimeout(() => {
          if (onSuccess) onSuccess();
        }, 1500);
      }
    } catch (error) {
      setErrorMessage('An unexpected error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };
  
  const employeeOptions = employees.map(emp => ({
    value: emp.employee_id,
    label: `${emp.full_name} (${emp.employee_id})`,
  }));
  
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <ErrorMessage message={errorMessage} onClose={() => setErrorMessage('')} />
      <SuccessMessage message={successMessage} onClose={() => setSuccessMessage('')} />
      
      <Select
        label="Employee"
        name="employee_id"
        value={formData.employee_id}
        onChange={handleChange}
        options={employeeOptions}
        error={errors.employee_id}
        required
        disabled={loadingEmployees}
      />
      
      <Input
        label="Date"
        name="date"
        type="date"
        value={formData.date}
        onChange={handleChange}
        error={errors.date}
        required
      />
      
      <Select
        label="Status"
        name="status"
        value={formData.status}
        onChange={handleChange}
        options={[
          { value: 'Present', label: 'Present' },
          { value: 'Absent', label: 'Absent' },
        ]}
        error={errors.status}
        required
      />
      
      <div className="flex gap-3 justify-end">
        <Button type="submit" disabled={isSubmitting || loadingEmployees}>
          {isSubmitting ? 'Marking...' : 'Mark Attendance'}
        </Button>
      </div>
    </form>
  );
};

export default AttendanceForm;

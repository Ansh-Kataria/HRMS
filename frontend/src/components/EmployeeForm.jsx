import { useState } from 'react';
import Input from './Input';
import Button from './Button';
import ErrorMessage from './ErrorMessage';
import SuccessMessage from './SuccessMessage';

const EmployeeForm = ({ onSuccess, onCancel }) => {
  const [formData, setFormData] = useState({
    employee_id: '',
    full_name: '',
    email: '',
    department: '',
  });
  
  const [errors, setErrors] = useState({});
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };
  
  const validate = () => {
    const newErrors = {};
    
    if (!formData.employee_id.trim()) {
      newErrors.employee_id = 'Employee ID is required';
    }
    
    if (!formData.full_name.trim()) {
      newErrors.full_name = 'Full name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    
    if (!formData.department.trim()) {
      newErrors.department = 'Department is required';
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
      const { createEmployee } = await import('../services/api');
      const result = await createEmployee(formData);
      
      if (result.error) {
        setErrorMessage(result.error);
      } else {
        setSuccessMessage('Employee added successfully!');
        setFormData({
          employee_id: '',
          full_name: '',
          email: '',
          department: '',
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
  
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <ErrorMessage message={errorMessage} onClose={() => setErrorMessage('')} />
      <SuccessMessage message={successMessage} onClose={() => setSuccessMessage('')} />
      
      <Input
        label="Employee ID"
        name="employee_id"
        value={formData.employee_id}
        onChange={handleChange}
        error={errors.employee_id}
        placeholder="e.g., EMP001"
        required
      />
      
      <Input
        label="Full Name"
        name="full_name"
        value={formData.full_name}
        onChange={handleChange}
        error={errors.full_name}
        placeholder="e.g., John Doe"
        required
      />
      
      <Input
        label="Email"
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
        error={errors.email}
        placeholder="e.g., john.doe@example.com"
        required
      />
      
      <Input
        label="Department"
        name="department"
        value={formData.department}
        onChange={handleChange}
        error={errors.department}
        placeholder="e.g., Engineering"
        required
      />
      
      <div className="flex gap-3 justify-end">
        {onCancel && (
          <Button type="button" variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Adding...' : 'Add Employee'}
        </Button>
      </div>
    </form>
  );
};

export default EmployeeForm;

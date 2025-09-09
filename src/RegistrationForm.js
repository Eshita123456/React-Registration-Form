import React, { useState } from 'react';

const RegistrationForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  }

  const validate = () => {
    let tempErrors = {};
    if(!formData.name) tempErrors.name = "Name is required";
    if(!formData.email) tempErrors.email = "Email is required";
    else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      tempErrors.email = "Email is invalid";

    if(!formData.password) tempErrors.password = "Password is required";
    else if(formData.password.length < 6)
      tempErrors.password = "Password must be at least 6 characters";

    if(!formData.confirmPassword) tempErrors.confirmPassword = "Confirm password is required";
    else if(formData.password !== formData.confirmPassword)
      tempErrors.confirmPassword = "Passwords do not match";

    setErrors(tempErrors);

    return Object.keys(tempErrors).length === 0;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if(validate()) {
      alert('Registration Successful!');
      setFormData({ name: '', email: '', password: '', confirmPassword: '' });
      setErrors({});
    }
  }

  return (
    <div className="container">
      <h2>Registration Form</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-control">
          <label>Name</label>
          <input 
            type="text" 
            name="name" 
            value={formData.name} 
            onChange={handleChange} 
            />
          {errors.name && <small>{errors.name}</small>}
        </div>

        <div className="form-control">
          <label>Email</label>
          <input 
            type="email" 
            name="email" 
            value={formData.email} 
            onChange={handleChange} 
          />
          {errors.email && <small>{errors.email}</small>}
        </div>

        <div className="form-control">
          <label>Password</label>
          <input 
            type="password" 
            name="password" 
            value={formData.password} 
            onChange={handleChange} 
          />
          {errors.password && <small>{errors.password}</small>}
        </div>

        <div className="form-control">
          <label>Confirm Password</label>
          <input 
            type="password" 
            name="confirmPassword" 
            value={formData.confirmPassword} 
            onChange={handleChange} 
          />
          {errors.confirmPassword && <small>{errors.confirmPassword}</small>}
        </div>

        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default RegistrationForm;

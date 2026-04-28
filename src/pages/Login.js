import React, { useState } from 'react';
import './login.css';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Logging in with:", formData);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="gold-border"></div>
        <h2>Welcome Back</h2>
        <p className="subtitle">Please enter your credentials</p>
        
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Email</label>
            <input 
              type="email" 
              name="email" 
              placeholder="gold@luxury.com" 
              onChange={handleChange} 
              required 
            />
          </div>
          
          <div className="input-group">
            <label>Password</label>
            <input 
              type="password" 
              name="password" 
              placeholder="••••••••" 
              onChange={handleChange} 
              required 
            />
          </div>
          
          <button type="submit" className="gold-button">
            Sign In
          </button>
        </form>
        
        <div className="footer-links">
          <a href="#">Forgot Password?</a>
          <span>Don't have an account? <a href="#">Sign Up</a></span>
        </div>
      </div>
    </div>
  );
};

export default Login;
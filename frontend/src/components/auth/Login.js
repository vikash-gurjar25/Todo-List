import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../../utils/Api';


const Login = () => {
 
  const [formData, setFormData] = useState({ email: '', password: '' });
  
  const navigate = useNavigate();

  const { email, password } = formData;

  const onChange = e => 
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault(); 
    try {
  
      const res = await api.post('/auth/login', { email, password });

      localStorage.setItem('token', res.data.token);

  
      navigate('/dashboard');
    } catch (err) {
  
      console.error(err.response ? err.response.data : err.message);

      alert('Login failed. Please check your credentials.');
    }
  };

  return (
    <div className="form-container">
      <h2>Welcome Back!</h2>
      <p className="form-text">Sign into your account to continue</p>
      
      <form onSubmit={onSubmit}>
        <div className="form-group">
          <input
            type="email"
            placeholder="Email Address"
            name="email"
            value={email}
            onChange={onChange}
            required
          />
        </div>
        <div className="form-group">
          <input
            type="password"
            placeholder="Password"
            name="password"
            value={password}
            onChange={onChange}
            required
            minLength="6" 
          />
        </div>
        <button type="submit" className="btn">Login</button>
      </form>
      <p>
        Don't have an account? <Link to="/register">Sign Up</Link>
      </p>
    </div>
  );
};

export default Login;

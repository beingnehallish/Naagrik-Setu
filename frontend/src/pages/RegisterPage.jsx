import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FaEye, FaEyeSlash, FaArrowLeft } from 'react-icons/fa';

const RegisterPage = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleRegister = async () => {
    try {
      await axios.post('http://localhost:5000/api/auth/register', { ...form, role: 'citizen' });
      alert('Registered! Now login.');
      navigate('/');
    } catch (err) {
      alert('Registration failed.');
    }
  };

  return (
    
    <div className='register-container'>
      <span className="back-icon" onClick={() => navigate('/')}>
          <i> Back to Login</i>
        </span>
      <div className="register-header">
        
        
      </div>

      <h2 className='register-title'>Registration for Citizens</h2>

      <input
        placeholder="Name"
        onChange={e => setForm({ ...form, name: e.target.value })}
      />
      <input
        placeholder="Email"
        onChange={e => setForm({ ...form, email: e.target.value })}
      />
      <div className="password-input-container">
        <input
          type={showPassword ? 'text' : 'password'}
          placeholder="Password"
          onChange={e => setForm({ ...form, password: e.target.value })}
        />
        <span
          className="password-toggle-icon"
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? <FaEyeSlash /> : <FaEye />}
        </span>
      </div>

      <button className='register-btn' onClick={handleRegister}>Register</button>
    </div>
  );
};

export default RegisterPage;

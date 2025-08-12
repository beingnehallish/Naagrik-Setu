import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const CreateIssue = () => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [address, setAddress] = useState({ latitude: '', longitude: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setAddress({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
        },
        () => {
          setError('Unable to retrieve your location.');
        }
      );
    } else {
      setError('Geolocation is not supported by this browser.');
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/'); // Navigate to login page after logout
  };

  const handleBack = () => {
    navigate(-1); // Navigate to the previous page
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    if (!title || !category || !description || !address.latitude || !address.longitude) {
      setError('All fields are required.');
      return;
    }
  
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
  
      const res = await axios.post(
        'http://localhost:5000/api/issues',
        {
          title,
          category,
          description,
          latitude: address.latitude,
          longitude: address.longitude
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );
  
      setLoading(false);
      if (res.data) {
        alert('Issue created successfully!');
        resetForm();
        navigate('/citizen-dashboard');
      }
    } catch (err) {
      setLoading(false);
      setError('Error creating issue.');
      console.error(err.response?.data || err.message);
    }
  };
  
  const resetForm = () => {
    setTitle('');
    setCategory('');
    setDescription('');
    setAddress({ latitude: '', longitude: '' });
  };

  return (
    <div className="create-issue-container">
      <div className="top-bar">
        <button className="back-btn" onClick={handleBack}>← Back</button>
        <h2>Create a New Issue</h2>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </div>

      <form onSubmit={handleSubmit} className="issue-form">
        {error && <div className="error-message">{error}</div>}

        <label>Title:</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter issue title"
        />

        <label>Category:</label>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">Select category</option>
          <option value="sanitation">Sanitation</option>
          <option value="pothole">Pothole</option>
          <option value="water">Water</option>
          <option value="electricity">Electricity</option>
          <option value="others">Others</option>
        </select>

        <label>Description:</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter issue description"
        />

        <label>Coordinates:</label>
        <div className="coordinates">
          <input
            type="text"
            value={address.latitude}
            placeholder="Latitude"
            readOnly
          />
          <input
            type="text"
            value={address.longitude}
            placeholder="Longitude"
            readOnly
          />
        </div>

        <button type="submit" className="submit-btn" disabled={loading}>
          {loading ? 'Creating...' : 'Create Issue'}
        </button>
      </form>
    </div>
  );
};

export default CreateIssue;

import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const CitizenDashboard = () => {
  const [issues, setIssues] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchIssues = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('http://localhost:5000/api/issues/my', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setIssues(res.data);
      } catch (err) {
        console.error('Error fetching issues:', err);
      }
    };

    fetchIssues();
  }, []);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
  
    return () => clearInterval(timer);
  }, []);
  
  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };
  
  return (
    
    <div className="dashboard-container">
      <button className="logout-button" onClick={handleLogout}>← Logout</button>
  <span className="time-display">
    {currentTime.toLocaleDateString()} {currentTime.toLocaleTimeString()}
  </span>
      <h2 className="dashboard-title">Citizen Dashboard</h2>

      <div className="create-button-container">
        <button className="create-button" onClick={() => navigate('/create-issue')}>
          + Create Issue
        </button>
      </div>

      <table className="issue-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Category</th>
            <th>Description</th>
            <th>Latitude</th>
            <th>Longitude</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {issues.map((issue) => (
            <tr key={issue._id}>
              <td>{issue.title}</td>
              <td>{issue.category}</td>
              <td>{issue.description}</td>
              <td>{issue.address?.latitude}</td>
              <td>{issue.address?.longitude}</td>
              <td>{issue.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CitizenDashboard;

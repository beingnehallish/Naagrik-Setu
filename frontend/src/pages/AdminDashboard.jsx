import React, { useEffect, useState } from 'react';
import axios from 'axios';

const AdminDashboard = () => {
  const [issues, setIssues] = useState([]);
  const [sortByCategory, setSortByCategory] = useState('');
  const [sortByStatus, setSortByStatus] = useState('');
  const [currentDateTime, setCurrentDateTime] = useState('');

  const fetchIssues = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/issues', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setIssues(res.data);
    } catch (err) {
      console.error('Error fetching issues:', err);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const token = localStorage.getItem('token');
      
      // Optimistically update the UI
      setIssues(prev =>
        prev.map(issue =>
          issue._id === id ? { ...issue, status: newStatus } : issue
        )
      );

      // Send status update to the backend
      await axios.put(`http://localhost:5000/api/issues/${id}`, { status: newStatus }, {
        headers: { Authorization: `Bearer ${token}` },
      });
    } catch (err) {
      console.error('Error updating status:', err);
    }
  };

  const sortedIssues = issues
    .filter(issue => {
      return (
        (sortByCategory === '' || issue.category === sortByCategory) &&
        (sortByStatus === '' || issue.status === sortByStatus)
      );
    });

  useEffect(() => {
    fetchIssues();
    
    // Update date and time every second
    const interval = setInterval(() => {
      const current = new Date();
      const dateTimeString = current.toLocaleString();
      setCurrentDateTime(dateTimeString);
    }, 1000);
    
    return () => clearInterval(interval); // Cleanup interval on unmount
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/'; // Redirect to login page
  };

  return (
    <div className="admin-dashboard">
      <div className="header">
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
        <div className="date-time">{currentDateTime}</div>
      </div>

      <h2>All Reported Issues</h2>

      {/* Sorting Controls */}
      <div className="sorting-controls">
        <label>
          Filter by Category <br></br>  
          <select value={sortByCategory} onChange={(e) => setSortByCategory(e.target.value)}>
            <option value="">All</option>
            {[...new Set(issues.map(issue => issue.category))].map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </label>

        <label>
          Filter by Status <br></br>
          <select value={sortByStatus} onChange={(e) => setSortByStatus(e.target.value)}>
            <option value="">All</option>
            <option value="pending">Pending</option>
            <option value="in progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </label>
      </div>

      <div className="issue-cards">
        {sortedIssues.map(issue => (
          <div className="issue-card" key={issue._id}>
            <h3>{issue.title}</h3>
            <p><strong>Category:</strong> {issue.category}</p>
            <p><strong>Description:</strong> {issue.description}</p>
            <p><strong>Coordinates:</strong> {issue.address.latitude}, {issue.address.longitude}</p>
            <label>Status:</label>
            <select
              value={issue.status}
              onChange={(e) => handleStatusChange(issue._id, e.target.value)}
            >
              <option value="pending">Pending</option>
              <option value="in progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;

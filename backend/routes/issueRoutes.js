const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
  getIssuesByUser,
  createIssue,
  getAllIssues,
  updateIssueStatus
} = require('../controllers/issueController');

// Get issues for a specific user (Citizen)
router.get('/my', protect, getIssuesByUser);

// Get all issues (Admin)
router.get('/', protect, getAllIssues);

// Create a new issue (Citizen)
router.post('/', protect, createIssue);

// Update issue status (Admin)
router.put('/:id', protect, updateIssueStatus);

module.exports = router;

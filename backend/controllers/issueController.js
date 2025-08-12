const Issue = require('../models/Issue');

// Get all issues (for Admin)
const getAllIssues = async (req, res) => {
  try {
    const issues = await Issue.find().populate('user', 'name email');
    res.json(issues);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Get issues for a specific citizen
const getIssuesByUser = async (req, res) => {
  try {
    const issues = await Issue.find({ user: req.user._id });
    res.json(issues);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Create a new issue
const createIssue = async (req, res) => {
  const { title, category, description, latitude, longitude } = req.body;

  try {
    const newIssue = new Issue({
      title,
      category,
      description,
      address: {
        latitude,
        longitude
      },
      user: req.user._id
    });

    await newIssue.save();
    res.status(201).json(newIssue);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Update issue status
const updateIssueStatus = async (req, res) => {
  try {
    const issue = await Issue.findById(req.params.id);
    if (!issue) return res.status(404).json({ message: 'Issue not found' });

    issue.status = req.body.status || issue.status;
    await issue.save();

    res.status(200).json({ message: 'Status updated', issue });
  } catch (error) {
    console.error('Error updating issue:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getIssuesByUser,
  createIssue,
  getAllIssues,
  updateIssueStatus
};

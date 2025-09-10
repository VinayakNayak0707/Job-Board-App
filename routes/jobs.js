const express = require('express');
const router = express.Router();
const Job = require('../models/Job');

// GET /api/jobs
router.get('/', async (req, res) => {
  try {
    const jobs = await Job.find().sort({ datePosted: -1 }).limit(6);
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/jobs
router.post('/', async (req, res) => {
  const { title, company, url } = req.body;
  try {
    const newJob = new Job({ title, company, url });
    await newJob.save();
    res.status(201).json(newJob);
  } catch (err) {
    res.status(400).json({ error: 'Invalid data' });
  }
});

module.exports = router; // ✅ This must be router, not { router }

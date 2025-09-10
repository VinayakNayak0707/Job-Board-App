const Job = require('../models/Job');

// GET all jobs
const getJobs = async (req, res) => {
  try {
    const jobs = await Job.find().sort({ postedAt: -1 });
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST new job
const createJob = async (req, res) => {
  const { title, company, location, description } = req.body;
  try {
    const newJob = new Job({ title, company, location, description });
    await newJob.save();
    res.status(201).json(newJob);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

module.exports = { getJobs, createJob };

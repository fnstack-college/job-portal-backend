const express = require("express");
const router = express.Router();
const Job = require("../model/Jobs");

// CREATE JOB
router.post("/", async (req, res) => {
  const job = new Job(req.body);
  const savedJob = await job.save();
  res.json(savedJob);
});

// GET ALL JOBS
router.get("/", async (req, res) => {
  const jobs = await Job.find();
  res.json(jobs);
});

// UPDATE JOB
router.put("/:id", async (req, res) => {
  const job = await Job.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(job);
});

//  DELETE JOB
router.delete("/:id", async (req, res) => {
  await Job.findByIdAndDelete(req.params.id);
  res.json({ message: "Job deleted" });
});

// ➤ FAVORITE JOB
router.put("/favorite/:id", async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    const updatedJob = await Job.findByIdAndUpdate(
      req.params.id,
      { isFavorite: !job.isFavorite },
      { new: true },
    );

    res.json(updatedJob);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


module.exports = router;
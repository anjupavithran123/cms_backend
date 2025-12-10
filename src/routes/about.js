const express = require("express");
const router = express.Router();
const About = require("../models/About");

// GET About
router.get("/", async (req, res) => {
  const about = await About.findOne();
  res.json(about);
});

// UPDATE About
router.put("/:id", async (req, res) => {
  try {
    const updated = await About.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: "Error updating About" });
  }
});

module.exports = router;

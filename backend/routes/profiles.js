const express = require("express");
const router = express.Router();
const User = require("../models/User");
const { authenticateToken } = require("../middleware/auth");

// ✅ Apply authentication middleware
router.use(authenticateToken);

// Save or update profile
router.post("/", async (req, res) => {
  try {
    const { name, education, interests, skills } = req.body;
    const ownerEmail = req.user && req.user.email;
    if (!ownerEmail) return res.status(403).json({ error: "Owner not found" });

    let user = await User.findOne({ email: ownerEmail });
    if (!user) return res.status(404).json({ error: "User not found" });

    user.name = name || user.name;
    user.education = education;
    user.interests = interests;
    user.skills = skills;
    await user.save();

    res.json(user);
  } catch (err) {
    console.error("Profile save error:", err);
    res.status(500).json({ error: err.message });
  }
});

// Get current user profile
router.get("/me", async (req, res) => {
  try {
    const ownerEmail = req.user && req.user.email;
    if (!ownerEmail) return res.status(403).json({ error: "Owner not found" });

    const user = await User.findOne({ email: ownerEmail });
    if (!user || (!user.education && !user.skills)) {
      return res.status(404).json({ error: "No profile found" });
    }

    res.json(user);
  } catch (err) {
    console.error("Profile fetch error:", err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

const express = require("express");
const router = express.Router();

// placeholder routes for future auth
router.get("/", (req, res) => res.json({ msg: "User routes - implement auth" }));

module.exports = router;

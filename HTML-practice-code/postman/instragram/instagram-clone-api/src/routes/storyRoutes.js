const express = require("express");
const router = express.Router();
const {
  getStories,
  getUserStories,
  createStory,
  viewStory,
  deleteStory,
} = require("../controllers/storyController");

router.get("/", getStories);
router.get("/user/:userId", getUserStories);
router.post("/", createStory);
router.post("/:id/view", viewStory);
router.delete("/:id", deleteStory);

module.exports = router;

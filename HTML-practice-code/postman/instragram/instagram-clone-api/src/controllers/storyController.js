const Story = require("../models/Story");
const User = require("../models/User");

// GET /api/stories  (active stories)
exports.getStories = async (req, res) => {
  try {
    const stories = await Story.find({ expiresAt: { $gt: new Date() } })
      .populate("user", "username fullName profilePicture")
      .sort({ createdAt: -1 });

    // Group by user
    const grouped = {};
    stories.forEach((story) => {
      const uid = story.user._id.toString();
      if (!grouped[uid]) {
        grouped[uid] = {
          user: story.user,
          stories: [],
        };
      }
      grouped[uid].stories.push(story);
    });

    res.json({
      success: true,
      count: Object.keys(grouped).length,
      data: Object.values(grouped),
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/stories/user/:userId
exports.getUserStories = async (req, res) => {
  try {
    const stories = await Story.find({
      user: req.params.userId,
      expiresAt: { $gt: new Date() },
    })
      .populate("user", "username fullName profilePicture")
      .sort({ createdAt: 1 });

    res.json({ success: true, count: stories.length, data: stories });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/stories
exports.createStory = async (req, res) => {
  try {
    const { userId, media } = req.body;

    if (!userId || !media || !media.url) {
      return res.status(400).json({
        success: false,
        message: "userId and media.url are required",
      });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    // Story expires after 24 hours
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);

    const story = await Story.create({
      user: userId,
      media,
      expiresAt,
    });

    const populated = await Story.findById(story._id).populate(
      "user",
      "username fullName profilePicture"
    );

    res.status(201).json({ success: true, data: populated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/stories/:id/view
exports.viewStory = async (req, res) => {
  try {
    const { userId } = req.body;
    const story = await Story.findById(req.params.id);

    if (!story) {
      return res.status(404).json({ success: false, message: "Story not found" });
    }

    if (!story.viewers.includes(userId)) {
      story.viewers.push(userId);
      await story.save();
    }

    res.json({
      success: true,
      message: "View recorded",
      viewersCount: story.viewers.length,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// DELETE /api/stories/:id
exports.deleteStory = async (req, res) => {
  try {
    const story = await Story.findByIdAndDelete(req.params.id);
    if (!story) {
      return res.status(404).json({ success: false, message: "Story not found" });
    }
    res.json({ success: true, message: "Story deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

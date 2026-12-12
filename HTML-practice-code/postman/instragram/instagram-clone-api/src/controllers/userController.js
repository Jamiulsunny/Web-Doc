const User = require("../models/User");
const Post = require("../models/Post");

// GET /api/users
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select("-__v")
      .limit(50)
      .sort({ createdAt: -1 });
    res.json({ success: true, count: users.length, data: users });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/users/:idOrUsername
exports.getUser = async (req, res) => {
  try {
    const { idOrUsername } = req.params;
    let user;

    if (idOrUsername.match(/^[0-9a-fA-F]{24}$/)) {
      user = await User.findById(idOrUsername).select("-__v");
    } else {
      user = await User.findOne({ username: idOrUsername.toLowerCase() }).select("-__v");
    }

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const postsCount = await Post.countDocuments({ user: user._id });

    res.json({
      success: true,
      data: {
        ...user.toObject(),
        postsCount,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/users/:id/posts
exports.getUserPosts = async (req, res) => {
  try {
    const posts = await Post.find({ user: req.params.id })
      .populate("user", "username fullName profilePicture")
      .sort({ createdAt: -1 });

    res.json({ success: true, count: posts.length, data: posts });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/users/:id/follow
exports.followUser = async (req, res) => {
  try {
    const { followerId } = req.body; // who is following
    const targetId = req.params.id;

    if (followerId === targetId) {
      return res.status(400).json({ success: false, message: "Cannot follow yourself" });
    }

    const target = await User.findById(targetId);
    const follower = await User.findById(followerId);

    if (!target || !follower) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    if (target.followers.includes(followerId)) {
      return res.status(400).json({ success: false, message: "Already following" });
    }

    target.followers.push(followerId);
    follower.following.push(targetId);

    await target.save();
    await follower.save();

    res.json({ success: true, message: "Followed successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// DELETE /api/users/:id/follow
exports.unfollowUser = async (req, res) => {
  try {
    const { followerId } = req.body;
    const targetId = req.params.id;

    const target = await User.findById(targetId);
    const follower = await User.findById(followerId);

    if (!target || !follower) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    target.followers = target.followers.filter(
      (id) => id.toString() !== followerId
    );
    follower.following = follower.following.filter(
      (id) => id.toString() !== targetId
    );

    await target.save();
    await follower.save();

    res.json({ success: true, message: "Unfollowed successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/users/:id/followers
exports.getFollowers = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).populate(
      "followers",
      "username fullName profilePicture"
    );
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    res.json({ success: true, count: user.followers.length, data: user.followers });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/users/:id/following
exports.getFollowing = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).populate(
      "following",
      "username fullName profilePicture"
    );
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    res.json({ success: true, count: user.following.length, data: user.following });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// PATCH /api/users/:id  (update profile)
exports.updateUser = async (req, res) => {
  try {
    const allowed = ["fullName", "bio", "profilePicture", "website", "isPrivate"];
    const updates = {};
    allowed.forEach((field) => {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    });

    const user = await User.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    }).select("-__v");

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.json({ success: true, data: user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

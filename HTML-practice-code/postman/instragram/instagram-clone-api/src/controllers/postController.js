const Post = require("../models/Post");
const Comment = require("../models/Comment");
const User = require("../models/User");

// GET /api/posts  (explore / all posts)
exports.getAllPosts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 12;
    const skip = (page - 1) * limit;

    const posts = await Post.find()
      .populate("user", "username fullName profilePicture")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Post.countDocuments();

    res.json({
      success: true,
      count: posts.length,
      total,
      page,
      pages: Math.ceil(total / limit),
      data: posts,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/posts/feed/:userId  (posts from people you follow)
exports.getFeed = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const followingIds = [...user.following, user._id]; // include own posts

    const posts = await Post.find({ user: { $in: followingIds } })
      .populate("user", "username fullName profilePicture")
      .sort({ createdAt: -1 })
      .limit(30);

    res.json({ success: true, count: posts.length, data: posts });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/posts/:id
exports.getPost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate("user", "username fullName profilePicture")
      .populate({
        path: "comments",
        populate: { path: "user", select: "username fullName profilePicture" },
      });

    if (!post) {
      return res.status(404).json({ success: false, message: "Post not found" });
    }

    res.json({ success: true, data: post });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/posts
exports.createPost = async (req, res) => {
  try {
    const { userId, caption, media, location, tags } = req.body;

    if (!userId || !media || !Array.isArray(media) || media.length === 0) {
      return res.status(400).json({
        success: false,
        message: "userId and media (array) are required",
      });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const post = await Post.create({
      user: userId,
      caption: caption || "",
      media,
      location: location || "",
      tags: tags || [],
    });

    const populated = await Post.findById(post._id).populate(
      "user",
      "username fullName profilePicture"
    );

    res.status(201).json({ success: true, data: populated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// DELETE /api/posts/:id
exports.deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ success: false, message: "Post not found" });
    }

    // Also delete related comments
    await Comment.deleteMany({ post: post._id });
    await post.deleteOne();

    res.json({ success: true, message: "Post deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/posts/:id/like
exports.likePost = async (req, res) => {
  try {
    const { userId } = req.body;
    if (!userId) {
      return res.status(400).json({ success: false, message: "userId required" });
    }

    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ success: false, message: "Post not found" });
    }

    if (post.likes.includes(userId)) {
      return res.status(400).json({ success: false, message: "Already liked" });
    }

    post.likes.push(userId);
    await post.save();

    res.json({
      success: true,
      message: "Post liked",
      likesCount: post.likes.length,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// DELETE /api/posts/:id/like
exports.unlikePost = async (req, res) => {
  try {
    const { userId } = req.body;
    if (!userId) {
      return res.status(400).json({ success: false, message: "userId required" });
    }

    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ success: false, message: "Post not found" });
    }

    post.likes = post.likes.filter((id) => id.toString() !== userId);
    await post.save();

    res.json({
      success: true,
      message: "Post unliked",
      likesCount: post.likes.length,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/posts/:id/likes
exports.getPostLikes = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate(
      "likes",
      "username fullName profilePicture"
    );
    if (!post) {
      return res.status(404).json({ success: false, message: "Post not found" });
    }
    res.json({ success: true, count: post.likes.length, data: post.likes });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

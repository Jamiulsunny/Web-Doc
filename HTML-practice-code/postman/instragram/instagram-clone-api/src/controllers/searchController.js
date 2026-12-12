const User = require("../models/User");
const Post = require("../models/Post");

// GET /api/search?q=keyword
exports.search = async (req, res) => {
  try {
    const q = (req.query.q || "").trim();
    if (!q) {
      return res.status(400).json({ success: false, message: "Query 'q' is required" });
    }

    const users = await User.find({
      $or: [
        { username: { $regex: q, $options: "i" } },
        { fullName: { $regex: q, $options: "i" } },
      ],
    })
      .select("username fullName profilePicture bio")
      .limit(20);

    const posts = await Post.find({
      $or: [
        { caption: { $regex: q, $options: "i" } },
        { tags: { $regex: q, $options: "i" } },
        { location: { $regex: q, $options: "i" } },
      ],
    })
      .populate("user", "username fullName profilePicture")
      .limit(20)
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: {
        users: { count: users.length, results: users },
        posts: { count: posts.length, results: posts },
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

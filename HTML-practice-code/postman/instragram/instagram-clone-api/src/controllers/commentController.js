const Comment = require("../models/Comment");
const Post = require("../models/Post");

// GET /api/posts/:postId/comments
exports.getComments = async (req, res) => {
  try {
    const comments = await Comment.find({ post: req.params.postId })
      .populate("user", "username fullName profilePicture")
      .sort({ createdAt: -1 });

    res.json({ success: true, count: comments.length, data: comments });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/posts/:postId/comments
exports.createComment = async (req, res) => {
  try {
    const { userId, text } = req.body;
    const { postId } = req.params;

    if (!userId || !text) {
      return res
        .status(400)
        .json({ success: false, message: "userId and text are required" });
    }

    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ success: false, message: "Post not found" });
    }

    const comment = await Comment.create({
      post: postId,
      user: userId,
      text,
    });

    post.comments.push(comment._id);
    await post.save();

    const populated = await Comment.findById(comment._id).populate(
      "user",
      "username fullName profilePicture"
    );

    res.status(201).json({ success: true, data: populated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// DELETE /api/comments/:id
exports.deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment) {
      return res.status(404).json({ success: false, message: "Comment not found" });
    }

    // Remove from post's comments array
    await Post.findByIdAndUpdate(comment.post, {
      $pull: { comments: comment._id },
    });

    await comment.deleteOne();

    res.json({ success: true, message: "Comment deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/comments/:id/like
exports.likeComment = async (req, res) => {
  try {
    const { userId } = req.body;
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({ success: false, message: "Comment not found" });
    }

    if (comment.likes.includes(userId)) {
      return res.status(400).json({ success: false, message: "Already liked" });
    }

    comment.likes.push(userId);
    await comment.save();

    res.json({
      success: true,
      message: "Comment liked",
      likesCount: comment.likes.length,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const express = require("express");
const router = express.Router();
const {
  getAllPosts,
  getFeed,
  getPost,
  createPost,
  deletePost,
  likePost,
  unlikePost,
  getPostLikes,
} = require("../controllers/postController");
const {
  getComments,
  createComment,
} = require("../controllers/commentController");

router.get("/", getAllPosts);
router.get("/feed/:userId", getFeed);
router.get("/:id", getPost);
router.post("/", createPost);
router.delete("/:id", deletePost);

router.post("/:id/like", likePost);
router.delete("/:id/like", unlikePost);
router.get("/:id/likes", getPostLikes);

router.get("/:postId/comments", getComments);
router.post("/:postId/comments", createComment);

module.exports = router;

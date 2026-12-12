const express = require("express");
const router = express.Router();
const {
  deleteComment,
  likeComment,
} = require("../controllers/commentController");

router.delete("/:id", deleteComment);
router.post("/:id/like", likeComment);

module.exports = router;

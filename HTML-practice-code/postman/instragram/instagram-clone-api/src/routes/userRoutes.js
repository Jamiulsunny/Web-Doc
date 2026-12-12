const express = require("express");
const router = express.Router();
const {
  getAllUsers,
  getUser,
  getUserPosts,
  followUser,
  unfollowUser,
  getFollowers,
  getFollowing,
  updateUser,
} = require("../controllers/userController");

router.get("/", getAllUsers);
router.get("/:idOrUsername", getUser);
router.get("/:id/posts", getUserPosts);
router.get("/:id/followers", getFollowers);
router.get("/:id/following", getFollowing);
router.post("/:id/follow", followUser);
router.delete("/:id/follow", unfollowUser);
router.patch("/:id", updateUser);

module.exports = router;

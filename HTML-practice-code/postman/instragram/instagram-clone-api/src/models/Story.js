const mongoose = require("mongoose");

const storySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    media: {
      type: {
        type: String,
        enum: ["image", "video"],
        default: "image",
      },
      url: {
        type: String,
        required: true,
      },
    },
    viewers: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
    expiresAt: {
      type: Date,
      required: true,
      index: { expires: 0 }, // TTL index - auto delete after expiresAt
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Story", storySchema);

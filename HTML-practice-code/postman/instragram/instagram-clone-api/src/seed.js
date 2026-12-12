require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const User = require("./models/User");
const Post = require("./models/Post");
const Comment = require("./models/Comment");
const Story = require("./models/Story");

const seed = async () => {
  try {
    await connectDB();

    // Clear existing data
    await User.deleteMany();
    await Post.deleteMany();
    await Comment.deleteMany();
    await Story.deleteMany();
    console.log("Cleared old data");

    // Create users
    const users = await User.insertMany([
      {
        username: "rahim",
        fullName: "Rahim Ahmed",
        bio: "Photographer | Dhaka",
        profilePicture: "https://i.pravatar.cc/150?u=rahim",
      },
      {
        username: "sara",
        fullName: "Sara Khan",
        bio: "Travel & Food",
        profilePicture: "https://i.pravatar.cc/150?u=sara",
      },
      {
        username: "karim",
        fullName: "Karim Hossain",
        bio: "Developer",
        profilePicture: "https://i.pravatar.cc/150?u=karim",
      },
      {
        username: "nila",
        fullName: "Nila Akter",
        bio: "Artist",
        profilePicture: "https://i.pravatar.cc/150?u=nila",
      },
      {
        username: "tanvir",
        fullName: "Tanvir Islam",
        bio: "Football lover",
        profilePicture: "https://i.pravatar.cc/150?u=tanvir",
      },
    ]);

    console.log("Users created");

    // Follow relationships
    users[0].following.push(users[1]._id, users[2]._id);
    users[1].followers.push(users[0]._id);
    users[2].followers.push(users[0]._id);

    users[1].following.push(users[0]._id, users[3]._id);
    users[0].followers.push(users[1]._id);
    users[3].followers.push(users[1]._id);

    await Promise.all(users.map((u) => u.save()));

    // Create posts
    const posts = await Post.insertMany([
      {
        user: users[0]._id,
        caption: "Beautiful sunset in Cox's Bazar 🌅",
        media: [
          {
            type: "image",
            url: "https://picsum.photos/seed/sunset/800/800",
          },
        ],
        location: "Cox's Bazar",
        tags: ["sunset", "beach", "bangladesh"],
        likes: [users[1]._id, users[2]._id],
      },
      {
        user: users[1]._id,
        caption: "Best biryani in town!",
        media: [
          {
            type: "image",
            url: "https://picsum.photos/seed/food/800/800",
          },
        ],
        location: "Dhaka",
        tags: ["food", "biryani"],
        likes: [users[0]._id],
      },
      {
        user: users[2]._id,
        caption: "New project coming soon...",
        media: [
          {
            type: "image",
            url: "https://picsum.photos/seed/code/800/800",
          },
        ],
        tags: ["coding", "developer"],
        likes: [users[0]._id, users[3]._id, users[4]._id],
      },
      {
        user: users[3]._id,
        caption: "My latest painting 🎨",
        media: [
          {
            type: "image",
            url: "https://picsum.photos/seed/art/800/800",
          },
        ],
        tags: ["art", "painting"],
        likes: [users[1]._id],
      },
      {
        user: users[4]._id,
        caption: "Match day vibes ⚽",
        media: [
          {
            type: "image",
            url: "https://picsum.photos/seed/football/800/800",
          },
        ],
        location: "Bangabandhu Stadium",
        tags: ["football", "sports"],
        likes: [users[0]._id, users[2]._id],
      },
    ]);

    console.log("Posts created");

    // Comments
    const comments = await Comment.insertMany([
      {
        post: posts[0]._id,
        user: users[1]._id,
        text: "Amazing shot!",
        likes: [users[0]._id],
      },
      {
        post: posts[0]._id,
        user: users[2]._id,
        text: "Wish I was there",
      },
      {
        post: posts[1]._id,
        user: users[0]._id,
        text: "Looks delicious 🔥",
      },
      {
        post: posts[2]._id,
        user: users[3]._id,
        text: "Can't wait to see it",
      },
    ]);

    // Link comments to posts
    posts[0].comments.push(comments[0]._id, comments[1]._id);
    posts[1].comments.push(comments[2]._id);
    posts[2].comments.push(comments[3]._id);
    await Promise.all([posts[0].save(), posts[1].save(), posts[2].save()]);

    console.log("Comments created");

    // Stories (expire in 24h)
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);
    await Story.insertMany([
      {
        user: users[0]._id,
        media: { type: "image", url: "https://picsum.photos/seed/story1/400/700" },
        expiresAt,
        viewers: [users[1]._id],
      },
      {
        user: users[1]._id,
        media: { type: "image", url: "https://picsum.photos/seed/story2/400/700" },
        expiresAt,
      },
    ]);

    console.log("Stories created");
    console.log("\n✅ Seed completed successfully!");
    console.log("\nSample user IDs you can use in Postman:");
    users.forEach((u) => {
      console.log(`  ${u.username}: ${u._id}`);
    });
    console.log("\nSample post IDs:");
    posts.forEach((p, i) => {
      console.log(`  Post ${i + 1}: ${p._id}`);
    });

    process.exit(0);
  } catch (err) {
    console.error("Seed error:", err);
    process.exit(1);
  }
};

seed();

# Instagram Clone API (Practice)

Backend practice project – Instagram-style REST API **without authentication**.  
Perfect for testing with **Postman** + **MongoDB**.

-------------------------------------------------------------------------------------------------------------------------------------------------------------

## Features (No Login)

| Resource     |                                    Endpoints                                                  |
|--------------|------------------------------------------------------------------------------------------------|
| **Users**    | Get all, get by id/username, update profile, follow/unfollow, followers, following, user posts |
| **Posts**    | Create, get all (explore), get one, delete, feed, like/unlike, likes list |
| **Comments** | Add, get, delete, like |
| **Stories**  | Create, get active, get by user, view, delete (24h expiry) |
| **Search**   | Search users + posts by keyword |

---

## Quick Start

### 1. Requirements
- Node.js 18+
- MongoDB running locally (or Atlas)

### 2. Install
```bash
cd instagram-clone-api
npm install
```

### 3. Environment
```bash
cp .env.example .env
```
Edit `.env` if needed:
```
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/instagram_clone
```

### 4. Seed sample data
```bash
npm run seed
```
This creates 5 users, 5 posts, comments and stories.  
It also prints the **user IDs** and **post IDs** – copy them for Postman.

### 5. Run server
```bash
npm run dev
# or
npm start
```
Server → `http://localhost:5000`

---

## API Endpoints

Base URL: `http://localhost:5000/api`

### Users
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/users` | All users |
| GET | `/users/:idOrUsername` | Single user (id or username) |
| GET | `/users/:id/posts` | User's posts |
| GET | `/users/:id/followers` | Followers list |
| GET | `/users/:id/following` | Following list |
| POST | `/users/:id/follow` | Follow (body: `{ "followerId": "..." }`) |
| DELETE | `/users/:id/follow` | Unfollow (body: `{ "followerId": "..." }`) |
| PATCH | `/users/:id` | Update profile |

### Posts
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/posts` | All posts (explore) `?page=1&limit=12` |
| GET | `/posts/feed/:userId` | Feed of following + own |
| GET | `/posts/:id` | Single post |
| POST | `/posts` | Create post |
| DELETE | `/posts/:id` | Delete post |
| POST | `/posts/:id/like` | Like (body: `{ "userId": "..." }`) |
| DELETE | `/posts/:id/like` | Unlike (body: `{ "userId": "..." }`) |
| GET | `/posts/:id/likes` | Who liked |
| GET | `/posts/:postId/comments` | Comments of post |
| POST | `/posts/:postId/comments` | Add comment |

### Comments
| Method | Endpoint | Description |
|--------|----------|-------------|
| DELETE | `/comments/:id` | Delete comment |
| POST | `/comments/:id/like` | Like comment |

### Stories
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/stories` | Active stories (grouped by user) |
| GET | `/stories/user/:userId` | Stories of one user |
| POST | `/stories` | Create story |
| POST | `/stories/:id/view` | Mark as viewed |
| DELETE | `/stories/:id` | Delete story |

### Search
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/search?q=keyword` | Search users & posts |

---

## Example Request Bodies

**Create Post**
```json
{
  "userId": "PASTE_USER_ID",
  "caption": "My first post!",
  "media": [
    { "type": "image", "url": "https://picsum.photos/800" }
  ],
  "location": "Dhaka",
  "tags": ["travel", "bd"]
}
```

**Add Comment**
```json
{
  "userId": "PASTE_USER_ID",
  "text": "Nice photo!"
}
```

**Create Story**
```json
{
  "userId": "PASTE_USER_ID",
  "media": {
    "type": "image",
    "url": "https://picsum.photos/400/700"
  }
}
```

**Follow**
```json
{
  "followerId": "PASTE_YOUR_USER_ID"
}
```

---

## Postman

Import the file:
`postman/Instagram_Clone_API.postman_collection.json`

After seeding, replace the sample IDs in the collection variables.

---

## Project Structure
```
instagram-clone-api/
├── src/
│   ├── config/db.js
│   ├── models/     (User, Post, Comment, Story)
│   ├── controllers/
│   ├── routes/
│   ├── server.js
│   └── seed.js
├── postman/
├── .env.example
├── package.json
└── README.md
```

Happy practicing! 🚀

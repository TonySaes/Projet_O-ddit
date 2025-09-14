# SB06 API Documentation

## Introduction
This document provides a comprehensive overview of the Oddit RESTful API, which powers the Oddit project, that is a forum platform. The API allows clients to manage users, posts, comments, themes, and tags. It follows standard REST conventions and returns JSON responses for all endpoints. This documentation covers available endpoints, expected responses, error handling, associations, and technical notes.

## Authentication

All endpoints (except registration and login) require authentication using a JSON Web Token (JWT).

- After logging in, you will receive a JWT token in the response.
- Include this token in the `Authorization` header for all protected requests:
  ```http
  Authorization: Bearer <your-jwt-token>
  ```
- The token must be valid and not expired. Invalid or missing tokens result in a 401 or 403 error.
- Token expiration and refresh: Tokens are valid for a set period (see your backend config). If expired, log in again to obtain a new token.

## Summary

- [Introduction](#introduction): Overview of the Oddit API and its purpose.
- [Authentication](#authentication):
- [Auth & User Endpoints](#auth--user-endpoints):
  - [Register user](#post-authregister)
  - [Login](#post-authlogin)
  - [Get current user](#get-authme)
  - [List users](#get-users)
  - [Get user by ID](#get-usersid)
  - [Update user](#patch-usersid)
  - [Delete user](#delete-usersid)
  - [Request/Response Schemas](#requestresponse-schemas)
- [Post Endpoints](#post-endpoints):
  - [Create post](#post-posts)
  - [List posts](#get-posts)
  - [Get post by ID](#get-postsid)
  - [Update post](#patch-postsid)
  - [Delete post](#delete-postsid)
  - [List posts by theme](#get-poststhemes-themeid)
  - [List posts by user](#get-postsusers-userid)
  - [Pagination](#get-postspagepage)
  - [Request/Response Schemas](#requestresponse-schemas-1)
- [Comment Endpoints](#comment-endpoints):
  - [Create comment](#post-comments)
  - [List comments](#get-comments)
  - [Get comment by ID](#get-commentsid)
  - [Update comment](#patch-commentsid)
  - [Delete comment](#delete-commentsid)
  - [List comments by post](#get-commentsposts-postid)
  - [List comments by user](#get-commentsusers-userid)
  - [Pagination](#get-commentspagepage)
  - [Request/Response Schemas](#requestresponse-schemas-2)
- [Theme Endpoints](#theme-endpoints):
  - [Create theme](#post-themes)
  - [List themes](#get-themes)
  - [Get theme by ID](#get-themesid)
  - [Update theme](#patch-themesid)
  - [Delete theme](#delete-themesid)
  - [Get themes with posts/comments](#get-themesexpand)
  - [Request/Response Schemas](#requestresponse-schemas-3)
- [Tag Endpoints](#tag-endpoints):
  - [Create tag](#post-tags)
  - [List tags](#get-tags)
  - [Get tag by ID](#get-tagsid)
  - [Update tag](#patch-tagsid)
  - [Delete tag](#delete-tagsid)
  - [Request/Response Schemas](#requestresponse-schemas-4)
- [Error Reference](#error-reference):
- [API Usage Examples](#api-usage-examples):
- [Database Associations](#database-associations):
- [Technical Notes](#technical-notes):

----

## Auth & User Endpoints

### POST /auth/register
Register a new user.
- **Status:** 201 Created
- **Response:**
```json
{
	"message": "User created successfully",
	"user": { ... }
}
```
- **Errors:**
	- 400 Bad Request: Validation error
	- 409 Conflict: Email already exists
	- 409 Conflict: Username already exists

### POST /auth/login
Authenticate a user and return a JWT token.
- **Status:** 200 OK
- **Response:**
```json
{
    "token": "<jwt>",
    "user": { ... }
}
```
- **Errors:**
	- 400 Bad Request: Invalid credentials
	- 401 Unauthorized: Missing or invalid token

### GET /auth/me
Get the authenticated user's information.
- **Status:** 200 OK
- **Response:**
```json
{
	"id": 1,
	"username": "...",
	"email": "..."
}
```
- **Errors:**
	- 403 Forbidden: Missing or invalid token, User not authenticated

### GET /users
Get all users (admin only).
- **Status:** 200 OK
- **Response:**
```json
[
	{ "id": 1, "username": "...", "email": "..." },
	...
]
```
- **Errors:**
	- 403 Forbidden: Missing or invalid token, User not authenticated

### GET /users/:id
Get user by ID (admin only).
- **Status:** 200 OK
- **Response:**
```json
{
	"id": 1,
	"username": "...",
	"email": "..."
}
```
- **Errors:**
	- 404 Not Found: User does not exist
	- 403 Forbidden: Missing or invalid token, User not authenticated

### DELETE /users/:id
Delete user by ID (admin only).
- **Status:** 204 No Content
- **Response:**
```json
{}
```
- **Errors:**
	- 404 Not Found: User does not exist
	- 403 Forbidden: Missing or invalid token, User not authenticated

### PATCH /users/:id
Update user by ID (user only).
- **Status:** 200 OK
- **Response:**
```json
{
	"id": 1,
	"username": "...",
	"email": "..."
}
```
- **Errors:**
	- 404 Not Found: User does not exist
	- 403 Forbidden: Missing or invalid token, User not authenticated

### Request/Response Schemas

#### POST /auth/register
**Request Body:**
```json
{
  "username": "string (required)",
  "email": "string (required, valid email)",
  "password": "string (required, min 6 chars)"
}
```
**Response:**
```json
{
  "message": "string",
  "username": "string",
  "role": "string"
}
```

#### POST /auth/login
**Request Body:**
```json
{
  "username": "string (required)",
  "password": "string (required)"
}
```
**Response:**
```json
{
  "message": "string",
  "token": "string (JWT)",
  "user": {
    "id": "integer",
    "username": "string",
    "role": "string"
  }
}
```

#### PATCH /users/:id
**Request Body:**
```json
{
  "username": "string (optional)",
  "email": "string (optional, valid email)",
  "password": "string (optional, min 6 chars)"
}
```
**Response:**
```json
{
  "message": "string",
  "user": {
    "id": "integer",
    "username": "string",
  },
  "token": "string (JWT)"
}
```
---

[⬆ Back to Summary](#summary)

---

## Post Endpoints

### GET /posts
List all posts.
- **Status:** 200 OK
- **Response:**
```json
[
  { "id": 1, "title": "...", "content": "..." },
  ...
]
```

### POST /posts
Create a new post.
- **Status:** 201 Created
- **Response:**
```json
{
  "id": 1,
  "title": "...",
  "content": "..."
}
```
- **Errors:**
  - 400 Bad Request: Validation error
  - 403 Forbidden: Missing or invalid token, User not authenticated

### GET /posts/:id
Get a single post by ID.
- **Status:** 200 OK
- **Response:**
```json
{
  "id": 1,
  "title": "...",
  "content": "..."
}
```
- **Errors:**
  - 404 Not Found: Post does not exist
  - 403 Forbidden: Missing or invalid token, User not authenticated

### PATCH /posts/:id
Update a post by ID (moderator only).
- **Status:** 200 OK
- **Response:**
```json
{
  "id": 1,
  "title": "...",
  "content": "..."
}
```
- **Errors:**
  - 404 Not Found: Post does not exist
  - 403 Forbidden: Missing or invalid token, User not authenticated

### DELETE /posts/:id
Delete a post by ID (admin only).
- **Status:** 204 No Content
- **Response:**
```json
{}
```
- **Errors:**
  - 404 Not Found: Post does not exist
  - 403 Forbidden: Missing or invalid token, User not authenticated

### DELETE /posts/:id
Delete a post by ID (admin only).
- **Status:** 204 No Content
- **Response:**
```json
{}
```
- **Errors:**
  - 404 Not Found: Post does not exist
  - 403 Forbidden: Missing or invalid token, User not authenticated

### GET /posts/themes/:themeId
Get all posts by theme ID.
- **Status:** 200 OK
- **Response:**
```json
[
  { "id": 1, "title": "...", "themeId": 1 },
  ...
]
```
- **Errors:**
  - 404 Not Found: Theme does not exist
  - 403 Forbidden: Missing or invalid token, User not authenticated

### GET /posts/users/:userId
Get all posts by user ID.
- **Status:** 200 OK
- **Response:**
```json
[
  { "id": 1, "title": "...", "userId": 1 },
  ...
]
```
- **Errors:**
  - 404 Not Found: User does not exist
  - 403 Forbidden: Missing or invalid token, User not authenticated

### GET /posts/page/:page
Get posts with pagination.
- **Status:** 200 OK
- **Response:**
```json
[
  { "id": 1, "title": "...", "content": "..." },
  ...
]
```
- **Errors:**
  - 400 Bad Request: Invalid page
  - 403 Forbidden: Missing or invalid token, User not authenticated

### Request/Response Schemas

#### POST /posts
**Request Body:**
```json
{
  "content": "string (required)",
  "theme_id": "integer (required)",
}
```
**Response:**
```json
{
  "message": "string",
  "post": {
    "id": "integer",
    "content": "string",
    "theme_id": "integer",
  }
}
```

#### PATCH /posts/:id
**Request Body:**
```json
{
  "content": "string (optional)",
}
```
**Response:**
```json
{
  "message": "string",
  "post": {
    "id": "integer",
    "content": "string",
    "theme_id": "integer",
  }
}
```

#### GET /posts/:id
**Response:**
```json
{
  "post": {
    "id": "integer",
    "content": "string",
    "theme_id": "integer",
    "author": "string",
    "tags": ["string"],
    "createdAt": "string (ISO date)",
    "updatedAt": "string (ISO date)"
  }
}
```
---

[⬆ Back to Summary](#summary)

---

## Comment Endpoints

### GET /comments
List all comments.
- **Status:** 200 OK
- **Response:**
```json
[
  { "id": 1, "content": "...", "postId": 1 },
  ...
]
```

### POST /comments
Create a new comment.
- **Status:** 201 Created
- **Response:**
```json
{
  "id": 1,
  "content": "...",
  "postId": 1
}
```
- **Errors:**
  - 400 Bad Request: Validation error
  - 403 Forbidden: Missing or invalid token, User not authenticated

### GET /comments/:id
Get a comment by ID.
- **Status:** 200 OK
- **Response:**
```json
{
  "id": 1,
  "content": "...",
  "postId": 1
}
```
- **Errors:**
  - 404 Not Found: Comment does not exist
  - 403 Forbidden: Missing or invalid token, User not authenticated

### PATCH /comments/:id
Update a comment by ID (moderator only).
- **Status:** 200 OK
- **Response:**
```json
{
  "id": 1,
  "content": "...",
  "postId": 1
}
```
- **Errors:**
  - 404 Not Found: Comment does not exist
  - 403 Forbidden: Missing or invalid token, User not authenticated

### DELETE /comments/:id
Delete a comment by ID (admin only).
- **Status:** 204 No Content
- **Response:**
```json
{}
```
- **Errors:**
  - 404 Not Found: Comment does not exist
  - 403 Forbidden: Missing or invalid token, User not authenticated

### GET /comments/posts/:postId
Get all comments by post ID.
- **Status:** 200 OK
- **Response:**
```json
[
  { "id": 1, "content": "...", "postId": 1 },
  ...
]
```
- **Errors:**
  - 404 Not Found: Post does not exist
  - 403 Forbidden: Missing or invalid token, User not authenticated

### GET /comments/users/:userId
Get all comments by user ID.
- **Status:** 200 OK
- **Response:**
```json
[
  { "id": 1, "content": "...", "userId": 1 },
  ...
]
```
- **Errors:**
  - 404 Not Found: User does not exist
  - 403 Forbidden: Missing or invalid token, User not authenticated

### GET /comments/page/:page
Get comments with pagination.
- **Status:** 200 OK
- **Response:**
```json
[
  { "id": 1, "content": "...", "postId": 1 },
  ...
]
```
- **Errors:**
  - 400 Bad Request: Invalid page
  - 403 Forbidden: Missing or invalid token, User not authenticated

### Request/Response Schemas

#### POST /comments
**Request Body:**
```json
{
  "content": "string (required)",
  "postId": "integer (required)"
}
```
**Response:**
```json
{
  "message": "string",
  "comment": {
    "id": "integer",
    "content": "string",
    "post": "string (Post content)",
    "author": "string (Author username)",
    "theme": "string (Post theme name)",
    "created_at": "string (ISO date)",
    "updated_at": "string (ISO date)"
  }
}
```

#### PATCH /comments/:id
**Request Body:**
```json
{
  "content": "string"
}
```
**Response:**
```json
{
  "message": "string",
  "comment": {
    "id": "integer",
    "content": "string",
    "post": "string (Post content)",
    "author": "string (Author username)",
    "theme": "string (Post theme name)",
    "created_at": "string (ISO date)",
    "updated_at": "string (ISO date)"
  }
}
```

#### GET /comments/:id
**Response:**
```json
{
  "comment": {
    "id": "integer",
    "content": "string",
    "post": "string (Post content)",
    "author": "string (Author username)",
    "theme": "string (Post theme name)",
    "created_at": "string (ISO date)",
    "updated_at": "string (ISO date)"
  }
}
```
---

[⬆ Back to Summary](#summary)

---

## Theme Endpoints

### GET /themes/expand
Get all themes with posts and comments.
- **Status:** 200 OK
- **Response:**
```json
[
  {
    "id": 1,
    "name": "...",
    "posts": [ ... ],
    "comments": [ ... ]
  },
  ...
]
```
- **Errors:**
  - 403 Forbidden: Missing or invalid token, User not authenticated

### GET /themes
List all themes.
- **Status:** 200 OK
- **Response:**
```json
[
  { "id": 1, "name": "..." },
  ...
]
```

### POST /themes
Create a new theme.
- **Status:** 201 Created
- **Response:**
```json
{
  "id": 1,
  "name": "..."
}
```
- **Errors:**
  - 400 Bad Request: Validation error
  - 403 Forbidden: Missing or invalid token, User not authenticated

### GET /themes/:id
Get a theme by ID.
- **Status:** 200 OK
- **Response:**
```json
{
  "id": 1,
  "name": "..."
}
```
- **Errors:**
  - 404 Not Found: Theme does not exist
  - 403 Forbidden: Missing or invalid token, User not authenticated

### PATCH /themes/:id
Update a theme by ID (moderator only).
- **Status:** 200 OK
- **Response:**
```json
{
  "id": 1,
  "name": "..."
}
```
- **Errors:**
  - 404 Not Found: Theme does not exist
  - 403 Forbidden: Missing or invalid token, User not authenticated

### DELETE /themes/:id
Delete a theme by ID (admin only).
- **Status:** 204 No Content
- **Response:**
```json
{}
```
- **Errors:**
  - 404 Not Found: Theme does not exist
  - 403 Forbidden: Missing or invalid token, User not authenticated

### Request/Response Schemas

#### POST /themes
**Request Body:**
```json
{
  "name": "string (required)",
  "description": "string (required)"
}
```
**Response:**
```json
{
  "message": "string",
  "theme": {
    "id": "integer",
    "name": "string",
    "description": "string",
    "user_id": "integer",
    "created_at": "string (ISO date)",
    "updated_at": "string (ISO date)"œ
  }
}
```

#### PATCH /themes/:id
**Request Body:**
```json
{
  "name": "string (optional)",
  "description": "string (optional)"
}
```
**Response:**
```json
{
  "message": "string",
  "theme": {
    "id": "integer",
    "name": "string",
    "description": "string",
    "user_id": "integer",
    "created_at": "string (ISO date)",
    "updated_at": "string (ISO date)"
  }
}
```
#### GET /themes/:id
**Response:**
```json
{
"theme": {
    "id": "integer",
    "name": "string",
    "description": "string",
    "user_id": "integer",
    "created_at": "string (ISO date)",
    "updated_at": "string (ISO date)"
  }
}
```

#### GET /themes/expand
**Response:**
```json
[
  {
    "id": "integer",
    "name": "string",
    "posts": [ ... ],
    "comments": [ ... ]
  },
  ...
]
```
---

[⬆ Back to Summary](#summary)

---

## Tag Endpoints

### GET /tags
List all tags.
- **Status:** 200 OK
- **Response:**
```json
[
  { "id": 1, "name": "..." },
  ...
]
```

### POST /tags
Create a new tag.
- **Status:** 201 Created
- **Response:**
```json
{
  "id": 1,
  "name": "..."
}
```
- **Errors:**
  - 400 Bad Request: Validation error
  - 403 Forbidden: Missing or invalid token, User not authenticated

### GET /tags/:id
Get a tag by ID.
- **Status:** 200 OK
- **Response:**
```json
{
  "id": 1,
  "name": "..."
}
```
- **Errors:**
  - 404 Not Found: Tag does not exist
  - 403 Forbidden: Missing or invalid token, User not authenticated

### PATCH /tags/:id
Update a tag by ID (admin only).
- **Status:** 200 OK
- **Response:**
```json
{
  "id": 1,
  "name": "..."
}
```
- **Errors:**
  - 404 Not Found: Tag does not exist
  - 403 Forbidden: Missing or invalid token, User not authenticated

### DELETE /tags/:id
Delete a tag by ID (admin only).
- **Status:** 204 No Content
- **Response:**
```json
{}
```
- **Errors:**
  - 404 Not Found: Tag does not exist
  - 403 Forbidden: Missing or invalid token, User not authenticated

### Request/Response Schemas

#### POST /tags
**Request Body:**
```json
{
  "name": "string (required)",
  "color": "string (optional)"
}
```
**Response:**
```json
{
  "message": "string",
  "tag": {
    "id": "integer",
    "name": "string",
    "color": "string (optional)"
  }
}
```

#### PATCH /tags/:id
**Request Body:**
```json
{
  "name": "string (optional)",
  "color": "string (optional)"
}
```
**Response:**
```json
{
  "message": "string",
  "tag": {
    "id": "integer",
    "name": "string",
    "color": "string (optional)"
  }
}
```

#### GET /tags/:id
**Response:**
```json
{
  "id": "integer",
  "name": "string",
  "color": "string (optional)" 
}
```
---

[⬆ Back to Summary](#summary)

---

## Error Reference

| HTTP Code | Body Example | Reason |
|-----------|--------------|--------|
| 400       | `{ "error": "Validation error" }` | Invalid input data |
| 401       | `{ "error": "Unauthorized" }` | Missing or invalid token |
| 403       | `{ "error": "Forbidden" }` | Not allowed or not authenticated |
| 404       | `{ "error": "Not found" }` | Resource does not exist |
| 409       | `{ "error": "Conflict" }` | Duplicate resource |
| 500       | `{ "error": "Internal server error" }` | Unexpected server error |

## API Usage Examples

### Register a User
```bash
curl -X POST http://localhost:3000/auth/register \
  -H 'Content-Type: application/json' \
  -d '{"username":"john","email":"john@example.com","password":"secret"}'
```

### Login and Get Token
```bash
curl -X POST http://localhost:3000/auth/login \
  -H 'Content-Type: application/json' \
  -d '{"username":"john","password":"secret"}'
```

### Create a Post
```bash
curl -X POST http://localhost:3000/posts \
  -H 'Authorization: Bearer <token>' \
  -H 'Content-Type: application/json' \
  -d '{"title":"Hello","content":"World"}'
```

### List Comments for a Post
```bash
curl -X GET http://localhost:3000/comments/posts/1 \
  -H 'Authorization: Bearer <token>'
```

### Delete a Comment
```bash
curl -X DELETE http://localhost:3000/comments/1 \
  -H 'Authorization: Bearer <token>'
```
---

[⬆ Back to Summary](#summary)

---

## Database Associations

- **User - Post:** One user can make many posts (one-to-many).
- **Post - Comment:** One post can have many comments (one-to-many).
- **Post - Tag:** Many-to-many (a post can have multiple tags, a tag can belong to multiple posts).
- **Post - Theme:** Each post belongs to one theme (many-to-one).
- **User - Comment:** One user can make many comments (one-to-many).
- **User - Theme:** One user can create many themes (one-to-many).
- **User - Role:** Each user has one role (many-to-one).
- **Tag - User:** One-to-many (a tag can be created by one user, a user can create multiple tags).

## Technical Notes

### Data Validations
- All input data is validated using schemas before processing.
- Required fields, types, and formats are enforced for each resource.
- Invalid or missing data results in a 400 Bad Request error.

### Error Handling
- Centralized error middleware returns consistent error responses.
- All errors include HTTP status code and a descriptive message.
- Unexpected errors return a 500 Internal Server Error.

### Automatic Sorting
- List endpoints (e.g., posts, comments) return results sorted by creation date (descending) by default.
- Pagination is available for large collections (see endpoints with `/page/:page`).

---

[⬆ Back to Summary](#summary)

---
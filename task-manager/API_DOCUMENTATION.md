# API Reference Documentation

## Overview

Base URL: `http://localhost:5000/api`

All endpoints except authentication require a valid JWT token in the Authorization header.

## Authentication

### Register New User

**Endpoint:** `POST /auth/register`

**Request Body:**
```json
{
  "username": "string (3-50 chars, required)",
  "email": "string (valid email, required)",
  "password": "string (min 6 chars, required)"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": 1,
      "username": "johndoe",
      "email": "john@example.com",
      "created_at": "2024-01-15T10:30:00.000Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Error Response (409):**
```json
{
  "success": false,
  "message": "Username or email already exists"
}
```

---

### Login User

**Endpoint:** `POST /auth/login`

**Request Body:**
```json
{
  "email": "string (required)",
  "password": "string (required)"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": 1,
      "username": "johndoe",
      "email": "john@example.com"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Error Response (401):**
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

---

### Get User Profile

**Endpoint:** `GET /auth/profile`

**Headers:**
```
Authorization: Bearer {token}
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "username": "johndoe",
    "email": "john@example.com",
    "created_at": "2024-01-15T10:30:00.000Z"
  }
}
```

---

## Task Management

### Get All Tasks

**Endpoint:** `GET /tasks`

**Headers:**
```
Authorization: Bearer {token}
```

**Query Parameters:**
- `status` (optional): Filter by status - "pending", "in-progress", or "completed"

**Examples:**
```
GET /tasks
GET /tasks?status=pending
GET /tasks?status=completed
```

**Success Response (200):**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "id": 1,
      "title": "Complete project documentation",
      "description": "Write comprehensive README",
      "status": "in-progress",
      "user_id": 1,
      "created_at": "2024-01-15T10:30:00.000Z",
      "updated_at": "2024-01-15T14:20:00.000Z"
    },
    {
      "id": 2,
      "title": "Fix bug in authentication",
      "description": null,
      "status": "pending",
      "user_id": 1,
      "created_at": "2024-01-15T11:00:00.000Z",
      "updated_at": "2024-01-15T11:00:00.000Z"
    }
  ]
}
```

---

### Get Task by ID

**Endpoint:** `GET /tasks/:id`

**Headers:**
```
Authorization: Bearer {token}
```

**URL Parameters:**
- `id` (required): Task ID (integer)

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Complete project documentation",
    "description": "Write comprehensive README",
    "status": "in-progress",
    "user_id": 1,
    "created_at": "2024-01-15T10:30:00.000Z",
    "updated_at": "2024-01-15T14:20:00.000Z"
  }
}
```

**Error Response (404):**
```json
{
  "success": false,
  "message": "Task not found"
}
```

---

### Create New Task

**Endpoint:** `POST /tasks`

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "string (max 200 chars, required)",
  "description": "string (max 1000 chars, optional)",
  "status": "string (pending|in-progress|completed, optional, default: pending)"
}
```

**Example:**
```json
{
  "title": "Implement user authentication",
  "description": "Add JWT-based authentication system",
  "status": "pending"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "id": 3,
    "title": "Implement user authentication",
    "description": "Add JWT-based authentication system",
    "status": "pending",
    "user_id": 1,
    "created_at": "2024-01-15T15:30:00.000Z",
    "updated_at": "2024-01-15T15:30:00.000Z"
  }
}
```

**Error Response (400):**
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "msg": "Title is required",
      "param": "title",
      "location": "body"
    }
  ]
}
```

---

### Update Task

**Endpoint:** `PUT /tasks/:id`

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**URL Parameters:**
- `id` (required): Task ID (integer)

**Request Body:**
All fields are optional. Only include fields you want to update.

```json
{
  "title": "string (max 200 chars, optional)",
  "description": "string (max 1000 chars, optional)",
  "status": "string (pending|in-progress|completed, optional)"
}
```

**Example:**
```json
{
  "status": "completed"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Task updated successfully",
  "data": {
    "id": 1,
    "title": "Complete project documentation",
    "description": "Write comprehensive README",
    "status": "completed",
    "user_id": 1,
    "created_at": "2024-01-15T10:30:00.000Z",
    "updated_at": "2024-01-15T16:00:00.000Z"
  }
}
```

**Error Response (404):**
```json
{
  "success": false,
  "message": "Task not found"
}
```

---

### Delete Task

**Endpoint:** `DELETE /tasks/:id`

**Headers:**
```
Authorization: Bearer {token}
```

**URL Parameters:**
- `id` (required): Task ID (integer)

**Success Response (200):**
```json
{
  "success": true,
  "message": "Task deleted successfully",
  "data": {
    "id": 1,
    "title": "Complete project documentation",
    "description": "Write comprehensive README",
    "status": "completed",
    "user_id": 1,
    "created_at": "2024-01-15T10:30:00.000Z",
    "updated_at": "2024-01-15T16:00:00.000Z"
  }
}
```

**Error Response (404):**
```json
{
  "success": false,
  "message": "Task not found"
}
```

---

### Get Task Statistics

**Endpoint:** `GET /tasks/stats`

**Headers:**
```
Authorization: Bearer {token}
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "total": "10",
    "pending": "3",
    "in_progress": "4",
    "completed": "3"
  }
}
```

---

## Error Codes

| Status Code | Description |
|-------------|-------------|
| 200 | OK - Request successful |
| 201 | Created - Resource created successfully |
| 400 | Bad Request - Invalid input or validation error |
| 401 | Unauthorized - Missing or invalid token |
| 404 | Not Found - Resource not found |
| 409 | Conflict - Resource already exists |
| 500 | Internal Server Error - Server error |

---

## Authentication

All protected endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

Tokens are valid for 7 days from issuance.

---

## Rate Limiting

Currently no rate limiting is implemented. In production, consider:
- 100 requests per 15 minutes per IP
- Separate limits for authentication endpoints

---

## Validation Rules

### Task Fields
- **title**: Required, 1-200 characters
- **description**: Optional, max 1000 characters
- **status**: Must be one of: "pending", "in-progress", "completed"

### User Fields
- **username**: Required, 3-50 characters, unique
- **email**: Required, valid email format, unique
- **password**: Required, minimum 6 characters

---

## Example Usage with cURL

### Register and Login
```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"johndoe","email":"john@example.com","password":"password123"}'

# Save the token from response
TOKEN="your_token_here"

# Create Task
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"title":"My First Task","description":"Testing API","status":"pending"}'

# Get All Tasks
curl http://localhost:5000/api/tasks \
  -H "Authorization: Bearer $TOKEN"

# Update Task
curl -X PUT http://localhost:5000/api/tasks/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"status":"completed"}'

# Delete Task
curl -X DELETE http://localhost:5000/api/tasks/1 \
  -H "Authorization: Bearer $TOKEN"
```

---

## Example Usage with JavaScript Fetch

```javascript
const API_URL = 'http://localhost:5000/api';
let token = '';

// Register
async function register() {
  const response = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username: 'johndoe',
      email: 'john@example.com',
      password: 'password123'
    })
  });
  const data = await response.json();
  token = data.data.token;
  return data;
}

// Get Tasks
async function getTasks() {
  const response = await fetch(`${API_URL}/tasks`, {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  return await response.json();
}

// Create Task
async function createTask(taskData) {
  const response = await fetch(`${API_URL}/tasks`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(taskData)
  });
  return await response.json();
}
```

---

## Postman Collection

Import these endpoints into Postman for easy testing. Set up environment variables:
- `BASE_URL`: http://localhost:5000/api
- `TOKEN`: Your JWT token (updated after login)

---

## WebSocket Support

Currently not implemented. Future versions may include real-time updates via WebSocket.

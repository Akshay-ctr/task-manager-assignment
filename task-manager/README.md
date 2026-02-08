# Task Manager - Full Stack Web Application

A modern, responsive task management application built with Node.js, Express, PostgreSQL, and vanilla JavaScript.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D14.0.0-brightgreen)
![PostgreSQL](https://img.shields.io/badge/postgresql-%3E%3D12.0-blue)

## 🚀 Features

### Core Functionality
- ✅ **CRUD Operations**: Create, Read, Update, and Delete tasks
- 🔐 **User Authentication**: Secure JWT-based authentication system
- 📊 **Task Statistics**: Real-time dashboard with task metrics
- 🎯 **Task Filtering**: Filter tasks by status (Pending, In Progress, Completed)
- 📱 **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- ⚡ **Real-time Updates**: Instant UI updates after operations
- 🎨 **Modern UI/UX**: Clean, intuitive interface with smooth animations

### Technical Features
- RESTful API architecture
- Input validation and sanitization
- Error handling and logging
- Database connection pooling
- Password hashing with bcrypt
- JWT token-based authentication
- CORS enabled for cross-origin requests
- SQL injection prevention
- Prepared statements for database queries

## 📋 Table of Contents

- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Project Structure](#project-structure)
- [Testing](#testing)
- [Deployment](#deployment)
- [Technologies Used](#technologies-used)

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14.0.0 or higher) - [Download](https://nodejs.org/)
- **PostgreSQL** (v12.0 or higher) - [Download](https://www.postgresql.org/download/)
- **npm** or **yarn** package manager
- **Git** (optional, for cloning)

## 🔧 Installation

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd task-manager
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env
```

### 3. Database Setup

#### Create Database

```bash
# Login to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE taskmanager;

# Exit PostgreSQL
\q
```

The application will automatically create the required tables when you first run it.

#### Manual Table Creation (Optional)

If you prefer to create tables manually:

```sql
-- Create users table
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create tasks table
CREATE TABLE tasks (
  id SERIAL PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'in-progress', 'completed')),
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes
CREATE INDEX idx_tasks_user_id ON tasks(user_id);
CREATE INDEX idx_tasks_status ON tasks(status);
```

### 4. Configure Environment Variables

Edit the `.env` file in the backend directory:

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=taskmanager
DB_USER=postgres
DB_PASSWORD=your_database_password

# Server Configuration
PORT=5000
NODE_ENV=development

# JWT Secret (IMPORTANT: Change this in production!)
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production

# CORS Settings
CORS_ORIGIN=http://localhost:3000
```

### 5. Frontend Setup

```bash
# Navigate to frontend directory
cd ../frontend

# No build step required - uses vanilla JavaScript
# Just serve the files with any static server
```

## 🚀 Running the Application

### Method 1: Using Node.js

#### Backend

```bash
# From the backend directory
cd backend

# Production mode
npm start

# Development mode (with auto-reload)
npm run dev
```

The API server will start at `http://localhost:5000`

#### Frontend

You can serve the frontend using any static file server:

**Option A: Using Python**
```bash
# Navigate to frontend directory
cd frontend

# Python 3
python -m http.server 3000

# Python 2
python -m SimpleHTTPServer 3000
```

**Option B: Using Node.js http-server**
```bash
# Install http-server globally (one time)
npm install -g http-server

# Navigate to frontend directory
cd frontend

# Start server
http-server -p 3000
```

**Option C: Using VS Code Live Server**
- Install "Live Server" extension in VS Code
- Right-click on `index.html`
- Select "Open with Live Server"

The frontend will be available at `http://localhost:3000`

### Method 2: Using Docker (Coming Soon)

```bash
docker-compose up
```

## 📡 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints

#### Register User
```http
POST /auth/register
Content-Type: application/json

{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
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

#### Login User
```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Get User Profile
```http
GET /auth/profile
Authorization: Bearer {token}
```

### Task Endpoints

#### Get All Tasks
```http
GET /tasks
Authorization: Bearer {token}

# Optional query parameters
GET /tasks?status=pending
GET /tasks?status=in-progress
GET /tasks?status=completed
```

**Response:**
```json
{
  "success": true,
  "count": 5,
  "data": [
    {
      "id": 1,
      "title": "Complete project documentation",
      "description": "Write comprehensive README and API docs",
      "status": "in-progress",
      "user_id": 1,
      "created_at": "2024-01-15T10:30:00.000Z",
      "updated_at": "2024-01-15T14:20:00.000Z"
    }
  ]
}
```

#### Get Task by ID
```http
GET /tasks/:id
Authorization: Bearer {token}
```

#### Create Task
```http
POST /tasks
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "New task title",
  "description": "Task description (optional)",
  "status": "pending"
}
```

#### Update Task
```http
PUT /tasks/:id
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "Updated title",
  "description": "Updated description",
  "status": "completed"
}
```

#### Delete Task
```http
DELETE /tasks/:id
Authorization: Bearer {token}
```

#### Get Task Statistics
```http
GET /tasks/stats
Authorization: Bearer {token}
```

**Response:**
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

### Error Responses

```json
{
  "success": false,
  "message": "Error message description",
  "errors": [] // Validation errors if applicable
}
```

**Common HTTP Status Codes:**
- `200` - Success
- `201` - Created
- `400` - Bad Request / Validation Error
- `401` - Unauthorized
- `404` - Not Found
- `409` - Conflict (e.g., duplicate email)
- `500` - Internal Server Error

## 📁 Project Structure

```
task-manager/
├── backend/
│   ├── config/
│   │   ├── database.js          # Database connection configuration
│   │   └── initDb.js            # Database initialization script
│   ├── controllers/
│   │   ├── authController.js    # Authentication logic
│   │   └── taskController.js    # Task CRUD operations
│   ├── middleware/
│   │   ├── auth.js              # JWT authentication middleware
│   │   ├── errorHandler.js      # Global error handling
│   │   └── validation.js        # Input validation rules
│   ├── routes/
│   │   ├── authRoutes.js        # Authentication routes
│   │   └── taskRoutes.js        # Task management routes
│   ├── .env.example             # Environment variables template
│   ├── package.json             # Backend dependencies
│   └── server.js                # Application entry point
│
├── frontend/
│   ├── index.html               # Main HTML file
│   ├── styles.css               # Styling and responsive design
│   └── app.js                   # Frontend JavaScript logic
│
└── README.md                    # Project documentation
```

## 🧪 Testing

### Manual Testing

1. Start the backend server
2. Start the frontend server
3. Open browser and navigate to `http://localhost:3000`
4. Test the following flows:
   - Register a new user
   - Login with credentials
   - Create new tasks
   - Update task status
   - Delete tasks
   - Filter tasks by status
   - Logout and login again

### API Testing with cURL

**Register:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@example.com","password":"test123"}'
```

**Create Task:**
```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"title":"Test Task","description":"Testing API","status":"pending"}'
```

### Using Postman

1. Import the API endpoints into Postman
2. Create an environment with `BASE_URL = http://localhost:5000/api`
3. Test each endpoint systematically
4. Save the token from login/register for authenticated requests

## 🚢 Deployment

### Backend Deployment (Heroku Example)

```bash
# Install Heroku CLI
# Login to Heroku
heroku login

# Create new app
heroku create your-app-name

# Add PostgreSQL addon
heroku addons:create heroku-postgresql:hobby-dev

# Set environment variables
heroku config:set JWT_SECRET=your_production_secret
heroku config:set NODE_ENV=production

# Deploy
git push heroku main
```

### Frontend Deployment (Netlify/Vercel)

1. Update `API_BASE_URL` in `app.js` to your backend URL
2. Deploy to Netlify or Vercel
3. Configure CORS in backend to allow your frontend domain

### Environment-Specific Configuration

**Production Checklist:**
- ✅ Change JWT_SECRET to a strong, random value
- ✅ Update CORS_ORIGIN to your frontend domain
- ✅ Use strong database passwords
- ✅ Enable SSL/HTTPS
- ✅ Set NODE_ENV to 'production'
- ✅ Configure proper logging
- ✅ Set up database backups
- ✅ Monitor application performance

## 🛠️ Technologies Used

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **PostgreSQL** - Relational database
- **pg** - PostgreSQL client for Node.js
- **bcrypt** - Password hashing
- **jsonwebtoken** - JWT authentication
- **express-validator** - Input validation
- **dotenv** - Environment variable management
- **cors** - Cross-origin resource sharing

### Frontend
- **HTML5** - Markup
- **CSS3** - Styling with modern features
- **Vanilla JavaScript** - No frameworks for lightweight performance
- **Fetch API** - HTTP requests
- **LocalStorage** - Client-side token storage

### Development Tools
- **nodemon** - Auto-reload during development
- **Postman** - API testing
- **Git** - Version control

## 🔐 Security Features

- Password hashing with bcrypt (10 salt rounds)
- JWT token authentication with expiration
- Protected routes with authentication middleware
- Input validation and sanitization
- SQL injection prevention with parameterized queries
- CORS configuration
- Error handling without sensitive data exposure
- Environment variable protection

## 🎯 Future Enhancements

- [ ] Task priority levels
- [ ] Due dates and reminders
- [ ] Task categories/tags
- [ ] File attachments
- [ ] Collaborative tasks
- [ ] Email notifications
- [ ] Dark mode
- [ ] Task search functionality
- [ ] Export tasks (CSV, PDF)
- [ ] Advanced filtering and sorting
- [ ] Activity logs
- [ ] Mobile application

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Created as a Full Stack Development Internship Assessment

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📞 Support

For support, email your-email@example.com or open an issue in the repository.

---

**Happy Task Managing! 🎉**

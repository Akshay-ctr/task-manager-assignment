# Quick Start Guide

Get the Task Manager application running in 5 minutes!

## Prerequisites Check

Before starting, make sure you have:
- ✅ Node.js (v14+) - Run `node --version`
- ✅ PostgreSQL (v12+) - Run `psql --version`
- ✅ npm or yarn - Run `npm --version`

## 5-Minute Setup

### Step 1: Database Setup (2 minutes)

```bash
# Open PostgreSQL command line
psql -U postgres

# Create database
CREATE DATABASE taskmanager;

# Exit
\q
```

### Step 2: Backend Setup (2 minutes)

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env file with your database password
# Change DB_PASSWORD to your PostgreSQL password
# Change JWT_SECRET to a random secure string
```

**Edit `.env` file:**
```env
DB_PASSWORD=your_postgres_password
JWT_SECRET=your_random_secret_key_min_32_chars
```

**Start backend:**
```bash
npm start
```

You should see:
```
✓ Database connected successfully
✓ Database tables created successfully
╔═══════════════════════════════════════════════╗
║   Task Manager API Server                    ║
║   Environment: development                   ║
║   Port: 5000                                 ║
║   Database: taskmanager                      ║
╚═══════════════════════════════════════════════╝
```

### Step 3: Frontend Setup (1 minute)

**Option A - Python:**
```bash
# Open new terminal
cd frontend
python -m http.server 3000
```

**Option B - Node.js:**
```bash
# Install http-server (one time only)
npm install -g http-server

# Open new terminal
cd frontend
http-server -p 3000
```

**Option C - VS Code:**
- Install "Live Server" extension
- Right-click `index.html`
- Select "Open with Live Server"

### Step 4: Access Application

Open browser and go to: **http://localhost:3000**

## First Time Usage

1. **Register Account**
   - Click "Register" tab
   - Enter username, email, password
   - Click "Register"

2. **Create Your First Task**
   - Fill in task title
   - Add description (optional)
   - Select status
   - Click "Add Task"

3. **Manage Tasks**
   - Edit tasks by clicking "Edit" button
   - Delete tasks with "Delete" button
   - Filter by status using dropdown

## Testing the API

### Using cURL

```bash
# Register user
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@test.com","password":"test123"}'

# Note the token from response, then:
TOKEN="your_token_here"

# Create task
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"title":"Test Task","status":"pending"}'

# Get all tasks
curl http://localhost:5000/api/tasks \
  -H "Authorization: Bearer $TOKEN"
```

## Common Issues & Solutions

### Issue: "Database connection failed"
**Solution:** 
- Check PostgreSQL is running: `pg_isready`
- Verify credentials in `.env` file
- Ensure database exists: `psql -U postgres -l`

### Issue: "Port 5000 already in use"
**Solution:**
- Change PORT in `.env` to another port (e.g., 5001)
- Or kill process using port: `lsof -ti:5000 | xargs kill`

### Issue: "Cannot GET /"
**Solution:**
- Backend runs on port 5000
- Frontend runs on port 3000
- Access frontend at http://localhost:3000
- API endpoints at http://localhost:5000/api

### Issue: "CORS error"
**Solution:**
- Update CORS_ORIGIN in backend `.env`
- Restart backend server

### Issue: "Token expired"
**Solution:**
- Login again to get new token
- Tokens expire after 7 days

## Development Mode

For auto-reload during development:

```bash
# Install nodemon (if not already)
cd backend
npm install -g nodemon

# Run in dev mode
npm run dev
```

## Project Structure Overview

```
task-manager/
├── backend/           # Express API server
│   ├── config/       # Database config
│   ├── controllers/  # Business logic
│   ├── middleware/   # Auth & validation
│   ├── routes/       # API routes
│   └── server.js     # Entry point
├── frontend/         # Client application
│   ├── index.html   # Main page
│   ├── styles.css   # Styling
│   └── app.js       # Frontend logic
└── README.md        # Full documentation
```

## Next Steps

1. ✅ Read [README.md](README.md) for detailed documentation
2. ✅ Check [API_DOCUMENTATION.md](API_DOCUMENTATION.md) for API reference
3. ✅ Explore the code and customize as needed
4. ✅ Deploy to production (see README deployment section)

## Need Help?

- 📖 Full documentation: [README.md](README.md)
- 🔧 API reference: [API_DOCUMENTATION.md](API_DOCUMENTATION.md)
- 🐛 Found a bug? Open an issue
- 💡 Have suggestions? Create a pull request

---

**You're all set! Happy task managing! 🎉**

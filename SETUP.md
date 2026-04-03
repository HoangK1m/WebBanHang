# Setup Instructions - Electronic Store

## Quick Start Guide

### Step 1: Ensure MongoDB is Running

Before starting the server, make sure MongoDB is running locally.

**On Windows:**
```bash
# If MongoDB is installed as a service
net start MongoDB

# Or run mongod directly
mongod
```

**On Mac (with Homebrew):**
```bash
brew services start mongodb-community
```

**On Linux:**
```bash
sudo systemctl start mongod
```

### Step 2: Install Backend Dependencies

Open PowerShell/Terminal and navigate to backend folder:

```powershell
cd backend
npm install
```

### Step 3: Configure Backend Environment

Create or verify `.env` file in backend directory with:
```
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/electronic_store
JWT_SECRET=your_secret_key_here_change_in_production
JWT_EXPIRE=7d
NODE_ENV=development
```

### Step 4: Start Backend Server

```powershell
npm run dev
```

You should see:
```
MongoDB Connected Successfully
Server is running on port 5000
```

### Step 5: Install Frontend Dependencies (New Terminal)

Open another PowerShell/Terminal:

```powershell
cd frontend
npm install
```

### Step 6: Start Frontend Server

```powershell
npm start
```

The app will automatically open at `http://localhost:3000`

## First Time Setup

### Create Test Product

1. Create an admin account first - register a user, then manually update in MongoDB
2. Use MongoDB Compass to connect to: `mongodb://127.0.0.1:27017/electronic_store`
3. Find the `users` collection and change one user's `role` from "user" to "admin"
4. Go to Admin panel at `http://localhost:3000/admin`
5. Add some products with images

### Test User Accounts

**Register new account:**
- Go to `http://localhost:3000/register`
- Fill in username, email, password
- Test placing an order

**Admin account:**
- Same as above, but make user an admin in MongoDB

## Common Commands

### Backend
```powershell
# Development with hot reload
npm run dev

# Production start
npm start
```

### Frontend
```powershell
# Start development server
npm start

# Build for production
npm run build
```

## Verify Installation

1. **Backend health check:**
   ```
   Open browser: http://localhost:5000/api/health
   Should see: {"message":"Backend is running"}
   ```

2. **Frontend:**
   ```
   Open browser: http://localhost:3000
   Should see: Electronic Store homepage
   ```

3. **Database:**
   ```
   Open MongoDB Compass
   Connect to: mongodb://127.0.0.1:27017
   Should see: electronic_store database
   ```

## Troubleshooting

### Port Already in Use
```powershell
# Windows - Find process using port 5000
netstat -ano | findstr :5000

# Kill process (replace PID with actual number)
taskkill /PID <PID> /F

# For port 3000
netstat -ano | findstr :3000
```

### MongoDB Connection Error
```powershell
# Check if MongoDB is running
mongo --version

# Verify connection
mongosh "mongodb://127.0.0.1:27017"
```

### Clear Node Modules Cache
```powershell
# Backend
cd backend
rmdir /S node_modules
npm install

# Frontend
cd frontend
rmdir /S node_modules
npm install
```

## Project Workflow

1. **Backend handles:**
   - Database operations
   - User authentication with JWT
   - File upload/storage
   - Order processing
   - Product management

2. **Frontend handles:**
   - User interface
   - Shopping cart (LocalStorage)
   - API requests
   - User authentication state
   - Responsive design

3. **Database handles:**
   - User collections
   - Product collections
   - Order collections

## File Uploads

Images are stored in: `backend/uploads/images/`

When you upload an image via admin panel, it's stored locally and served from:
```
http://localhost:5000/uploads/image-filename.jpg
```

## Next Steps

1. Start the backend and frontend
2. Register a user account
3. Browse and add products to cart
4. Create an admin account and add products
5. Test checkout process
6. View order history

---

For more details, see [README.md](README.md)

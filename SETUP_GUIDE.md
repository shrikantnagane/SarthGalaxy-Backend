# Backend Setup Guide

## Step-by-Step Instructions

Since npm is not recognized in your current terminal, please follow these steps:

### Step 1: Open a Fresh Terminal

1. **Close VS Code completely** (File → Exit)
2. **Reopen VS Code**
3. **Open a new terminal** (Terminal → New Terminal OR Ctrl+`)

### Step 2: Verify Node.js Installation

In the new terminal, type:
```bash
node --version
npm --version
```

You should see version numbers (e.g., v18.x.x and 9.x.x).

If you still see "npm is not recognized":
- **Restart your computer** to update system PATH
- Or **add Node.js to PATH manually**:
  - Search for "Environment Variables" in Windows
  - Add `C:\Program Files\nodejs\` to your PATH

### Step 3: Install Backend Dependencies

Once npm works, navigate to backend folder and install:

```bash
cd C:\Users\Shrikant\.gemini\antigravity\scratch\SarthGalaxy-Backend
npm install
```

This will install all required packages (~30-60 seconds).

### Step 4: Set Up MySQL Database

**Option A: Install MySQL Server**
1. Download MySQL: https://dev.mysql.com/downloads/mysql/
2. Install with default settings
3. Remember the root password you set

**Option B: Use XAMPP (Easier)**
1. Download XAMPP: https://www.apachefriends.org/
2. Install and start MySQL from control panel

### Step 5: Create Database

Open MySQL command line or phpMyAdmin and run:
```sql
CREATE DATABASE sarth_galaxy;
```

### Step 6: Configure Environment

1. Copy `.env.example` to `.env`:
   ```bash
   copy .env.example .env
   ```

2. Edit `.env` file with your MySQL password:
   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_mysql_password_here
   DB_NAME=sarth_galaxy
   DB_PORT=3306
   
   JWT_SECRET=sarth_galaxy_secret_key_2024
   JWT_EXPIRE=24h
   
   PORT=5000
   NODE_ENV=development
   
   FRONTEND_URL=http://localhost:5173
   ```

### Step 7: Start Backend Server

```bash
npm run dev
```

You should see:
```
✅ Database connection established successfully.
✅ Database synchronized successfully
🚀 Server running on port 5000
```

### Step 8: Test API

Open browser to: http://localhost:5000

You should see:
```json
{
  "message": "Sarth Galaxy API",
  "version": "1.0.0",
  "endpoints": {...}
}
```

## Troubleshooting

**npm is not recognized**
→ Restart VS Code or computer after Node.js installation

**Cannot connect to database**
→ Make sure MySQL is running and credentials in .env are correct

**Port 5000 already in use**
→ Change PORT in .env to 5001

## After Backend is Running

Let me know, and I'll:
1. Create a data seeding script to populate products
2. Update the frontend to use the API
3. Test the full integration

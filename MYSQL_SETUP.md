# Quick MySQL Setup Instructions

## Option 1: Using Command Line (If MySQL is already installed)

1. **Check if MySQL is installed:**
   ```bash
   mysql --version
   ```

2. **If installed, create database:**
   ```bash
   mysql -u root -p
   ```
   Then type (if prompted for password, press Enter if no password):
   ```sql
   CREATE DATABASE sarth_galaxy;
   exit;
   ```

3. **If you have a password**, edit `.env` and update:
   ```
   DB_PASSWORD=your_password_here
   ```

## Option 2: Using XAMPP (Easiest - Recommended)

1. **Download XAMPP:** https://www.apachefriends.org/
2. **Install** with default settings
3. **Open XAMPP Control Panel**
4. **Start MySQL** (click Start button)
5. **Click "Admin" button** next to MySQL (opens phpMyAdmin)
6. **Create database:**
   - Click "New" in left sidebar
   - Database name: `sarth_galaxy`
   - Click "Create"

No password needed with XAMPP!

## After MySQL is Running

Run these commands in your terminal:

```bash
cd C:\Users\Shrikant\.gemini\antigravity\scratch\SarthGalaxy-Backend

# Seed the database with products
npm run seed

# Start the backend server
npm run dev
```

## Expected Output

After `npm run seed`:
```
🌱 Starting database seeding...
✅ Database connected
✅ Database tables created
✅ 8 products seeded successfully
🎉 Database seeding completed!
```

After `npm run dev`:
```
✅ Database connection established successfully.
✅ Database synchronized successfully
🚀 Server running on port 5000
```

## If You Get Errors

**"Access denied for user 'root'"**
- Update DB_PASSWORD in .env file

**"Can't connect to MySQL server"**
- Make sure MySQL is running
- Check if using correct port (default: 3306)

**"Database doesn't exist"**
- Run: `CREATE DATABASE sarth_galaxy;` in MySQL

Let me know which option you're using or if you need help!

# MySQL Connection Troubleshooting

## The "Access Denied" Error

This error means MySQL can't log in with the credentials in `.env` file.

## Solutions

### Option 1: Find Your MySQL Password

**If you installed MySQL and set a password during installation:**

1. Open `.env` file in the Backend folder
2. Update line 4:
   ```
   DB_PASSWORD=your_mysql_password_here
   ```
3. Save the file
4. Try running `npm run seed` again

### Option 2: Reset MySQL Password (If You Forgot It)

**For XAMPP users:**
- XAMPP usually has NO password by default
- Try leaving DB_PASSWORD empty (as it is now)
- Make sure XAMPP MySQL is running

**For MySQL Server users:**

1. Stop MySQL service
2. Open Command Prompt as Administrator
3. Navigate to MySQL bin folder:
   ```
   cd C:\Program Files\MySQL\MySQL Server 8.0\bin
   ```
4. Start MySQL without password:
   ```
   mysqld --skip-grant-tables
   ```
5. In NEW Command Prompt:
   ```
   mysql -u root
   ```
6. Reset password:
   ```sql
   ALTER USER 'root'@'localhost' IDENTIFIED BY 'newpassword';
   FLUSH PRIVILEGES;
   exit;
   ```
7. Stop MySQL (Ctrl+C in first window)
8. Restart MySQL normally
9. Update `.env` with new password

### Option 3: Create Database Manually Without Password

If you can access MySQL, create the database manually:

1. Open MySQL (without password if XAMPP):
   ```
   mysql -u root
   ```

2. Or with password:
   ```
   mysql -u root -p
   ```
   (then type your password)

3. Create database:
   ```sql
   CREATE DATABASE sarth_galaxy;
   exit;
   ```

4. Update `.env` with correct password

5. Try `npm run seed` again

## Quick Test

To test MySQL connection, run in Command Prompt:

```bash
mysql -u root -p
```

- If it asks for password → You have a password, update `.env`
- If it logs in without asking → No password needed
- If "mysql is not recognized" → MySQL bin folder not in PATH

## After Fixing

Once you fix the password in `.env`, run:

```bash
npm run seed
npm run dev
```

**What's your MySQL password or are you using XAMPP (no password)?** Let me know and I'll help you update the `.env` file!

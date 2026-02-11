# Sarth Galaxy Backend API

Backend API for Sarth Galaxy e-commerce platform with MySQL database and JWT authentication.

## Features

- ✅ User Authentication (JWT)
- ✅ Product Management
- ✅ Shopping Cart
- ✅ Order Management
- ✅ MySQL Database with Sequelize ORM

## Prerequisites

Before running this project, make sure you have:

1. **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
2. **MySQL** (v8 or higher) - [Download](https://dev.mysql.com/downloads/mysql/)

## Setup Instructions

### 1. Install Node.js

If you don't have Node.js installed:
- Download from: https://nodejs.org/
- Choose LTS version (recommended)
- Run installer and follow instructions
- Verify installation: `node --version` and `npm --version`

### 2. Install Dependencies

```bash
npm install
```

### 3. Set up MySQL Database

Create a new MySQL database:

```sql
CREATE DATABASE sarth_galaxy;
```

### 4. Configure Environment Variables

Copy `.env.example` to `.env`:

```bash
copy .env.example .env
```

Then edit `.env` with your MySQL credentials:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=sarth_galaxy
DB_PORT=3306

JWT_SECRET=your_super_secret_jwt_key_change_this
JWT_EXPIRE=24h

PORT=5000
NODE_ENV=development

FRONTEND_URL=http://localhost:5173
```

### 5. Run the Server

Development mode (with auto-reload):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

The server will:
- Connect to MySQL database
- Create all tables automatically
- Start on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)
- `POST /api/auth/logout` - Logout user (protected)

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Cart
- `GET /api/cart` - Get user's cart (protected)
- `POST /api/cart` - Add item to cart (protected)
- `PUT /api/cart/:id` - Update cart item (protected)
- `DELETE /api/cart/:id` - Remove item (protected)
- `DELETE /api/cart` - Clear cart (protected)

### Orders
- `GET /api/orders` - Get user's orders (protected)
- `GET /api/orders/:id` - Get single order (protected)
- `POST /api/orders` - Create order from cart (protected)

## Database Schema

The application will automatically create these tables:

- `users` - User accounts with encrypted passwords
- `products` - Product catalog
- `cart_items` - User shopping carts
- `orders` - Order records
- `order_items` - Order line items

## Testing with Postman/Insomnia

1. **Register a user:**
   ```
   POST http://localhost:5000/api/auth/register
   Body: {
     "name": "John Doe",
     "email": "john@example.com",
     "phone": "1234567890",
     "password": "password123"
   }
   ```

2. **Login:**
   ```
   POST http://localhost:5000/api/auth/login
   Body: {
     "email": "john@example.com",
     "password": "password123"
   }
   ```
   Save the returned `token` for authenticated requests.

3. **For protected routes**, add header:
   ```
   Authorization: Bearer YOUR_TOKEN_HERE
   ```

## Troubleshooting

**"npm not recognized"**
- Install Node.js from nodejs.org
- Restart your terminal after installation

**"Unable to connect to database"**
- Make sure MySQL is running
- Check your .env credentials
- Verify database exists: `CREATE DATABASE sarth_galaxy;`

**Port 5000 already in use**
- Change PORT in .env to another port (e.g., 5001)

## Next Steps

After backend is running:
1. Seed products into the database
2. Update frontend to use API endpoints
3. Test all features end-to-end
4. Deploy to Railway/Render

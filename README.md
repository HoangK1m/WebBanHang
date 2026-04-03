# Electronic Store - E-Commerce Project

Welcome to the **Electronic Store** project! This is a full-stack e-commerce application built with React, Node.js, Express, and MongoDB.

## Project Overview

### Architecture
```
Client (ReactJS)
     |
     | Axios (HTTP REST API)
     v
Server (NodeJS + Express)
     |
     v
MongoDB (Local - Compass)
```

### Features

#### User Features
- ✅ View all products
- ✅ Search and filter products by category
- ✅ View product details
- ✅ Add products to cart
- ✅ Manage cart (update quantity, remove items)
- ✅ User authentication (Register/Login)
- ✅ Place orders
- ✅ View order history

#### Admin Features
- ✅ CRUD operations on products
- ✅ Upload product images
- ✅ View all orders
- ✅ Update order status
- ✅ Manage inventory/stock

## Project Structure

### Backend (`backend/`)
```
backend/
├── config/           # Database configuration
├── controllers/      # Business logic
├── models/          # MongoDB schemas
├── routes/          # API routes
├── middleware/      # Auth, upload, etc.
├── uploads/         # Product images storage
├── .env             # Environment variables
├── server.js        # Express app entry point
└── package.json
```

### Frontend (`frontend/`)
```
frontend/
├── public/          # Static files
├── src/
│   ├── api/         # Axios client
│   ├── components/  # Reusable components
│   ├── pages/       # Page components
│   ├── services/    # API service functions
│   ├── context/     # React context (Auth, Cart)
│   ├── styles/      # CSS files
│   ├── utils/       # Helper functions
│   ├── App.js
│   └── index.js
└── package.json
```

## Prerequisites

- **Node.js** (v14 or higher)
- **npm** or **yarn**
- **MongoDB** (running on `mongodb://127.0.0.1:27017`)

## Installation

### 1. Clone or Setup MongoDB

Make sure MongoDB is running on your machine. You can use MongoDB Compass for GUI management.

```bash
# On Windows, if MongoDB is installed:
mongod
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create uploads/images directory if it doesn't exist
mkdir -p uploads/images

# Start development server
npm run dev
# or
npm start
```

The backend will run on `http://localhost:5000`

### 3. Frontend Setup (in a new terminal)

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

The frontend will run on `http://localhost:3000`

## Environment Variables

### Backend (.env file)
```
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/electronic_store
JWT_SECRET=your_secret_key_here_change_in_production
JWT_EXPIRE=7d
NODE_ENV=development
```

## API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update user profile

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders/user` - Get user's orders
- `GET /api/orders` - Get all orders (Admin)
- `GET /api/orders/:id` - Get order by ID
- `PUT /api/orders/:id` - Update order status (Admin)

### Upload
- `POST /api/upload` - Upload product image

## Default Admin Account

To access admin features, you need to create an admin account:

1. Register a new user
2. Manually update the user in MongoDB:

```javascript
db.users.updateOne(
    { username: "your_username" },
    { $set: { role: "admin" } }
)
```

## Technologies Used

### Frontend
- **React** - UI library
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client
- **Context API** - State management

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Multer** - File upload

## How to Use

### As a Customer
1. Visit the home page and browse products
2. Search or filter by category
3. Add products to cart
4. Register or login to checkout
5. Fill in delivery information
6. Place order
7. View order history in Orders page

### As an Admin
1. Login with admin account
2. Go to Admin panel from navbar
3. Add, edit, or delete products
4. Upload product images
5. View and manage orders

## Future Enhancements

- Payment gateway integration (VNPay, Momo)
- Product reviews and ratings
- Wishlist feature
- Advanced filtering and sorting
- Order tracking
- Email notifications
- Dashboard with analytics

## Troubleshooting

### Backend Issues

**MongoDB connection error**
- Make sure MongoDB is running
- Check connection string in `.env`

**Port 5000 already in use**
- Change PORT in `.env`
- Or kill the process: `lsof -i :5000` then `kill -9 <PID>`

### Frontend Issues

**Port 3000 already in use**
- Either kill the process or run on different port: `PORT=3001 npm start`

**CORS errors**
- Make sure backend is running
- Check CORS settings in server.js

## License

This project is for educational purposes.

---

**Happy Coding!** 🚀

# ⚡ CyberShop - High-Performance E-Commerce Platform

A production-ready, full-stack E-Commerce platform engineered with **Node.js, Express, MongoDB/Mongoose, JWT Authentication, and React**. Designed with a futuristic cyberpunk aesthetic and enterprise-grade backend architecture.

---

## 🏗️ Architecture Overview

```mermaid
graph TD
    Client["💻 Client (React + Vite + Tailwind)"] -->|REST API / JSON| Server["⚡ Express.js Server"]
    Server --> Auth["🔐 Auth Middleware (JWT & RBAC)"]
    Server --> Error["🛡️ Error Handler"]
    Auth --> AuthRoutes["/api/auth (Register, Login, Profile)"]
    Auth --> ProductRoutes["/api/products (Catalog, Specs, Reviews)"]
    Auth --> OrderRoutes["/api/orders (Checkout, Inventory, Tracking)"]
    AuthRoutes --> UserDB[("👤 Users Collection")]
    ProductRoutes --> ProductDB[("📦 Products Collection")]
    OrderRoutes --> OrderDB[("🛒 Orders Collection")]
```

---

## 🚀 Features

- 🔐 **Secure Authentication & RBAC**: JWT Bearer token authentication, bcrypt password hashing, and role-based access control (`customer` vs `admin`).
- 🛍️ **Advanced Product Catalog**: Search across titles, brands, and descriptions, multi-parameter filtering (category, price range), dynamic sorting, and pagination.
- 📦 **Atomic Inventory & Orders**: Real-time stock validation and deduction upon order placement, payment tracking, and order delivery status updates.
- 🌟 **Reviews & Ratings**: Customer reviews with automatic average rating and review count recalculation.
- ⚙️ **Robust Middleware**: Centralized error handling for Mongoose validation, duplicate keys, and invalid ObjectIds.
- 🧪 **Automated Seeder CLI**: Instant import/purge of mock cyberpunk products, users, and admin credentials.

---

## 📂 Project Structure

```
CyberShop/
├── client/                      # React + Vite + Tailwind Frontend
└── server/                      # Node.js + Express Backend
    ├── config/
    │   └── db.js                # MongoDB Mongoose Connection
    ├── controllers/
    │   ├── authController.js    # Auth, registration, profile & user management
    │   ├── productController.js # Catalog, search, filtering, CRUD & reviews
    │   └── orderController.js   # Checkout, stock deduction, order tracking
    ├── middleware/
    │   ├── authMiddleware.js    # JWT verification & Admin RBAC check
    │   └── errorMiddleware.js   # Central error & 404 handler
    ├── models/
    │   ├── User.js              # User model with bcrypt pre-save hashing
    │   ├── Product.js           # Product model with specs & reviews
    │   └── Order.js             # Order model with payment & status tracking
    ├── routes/
    │   ├── authRoutes.js        # /api/auth endpoints
    │   ├── productRoutes.js     # /api/products endpoints
    │   └── orderRoutes.js       # /api/orders endpoints
    ├── data/
    │   ├── users.js             # Demo accounts (Admin & Customer)
    │   └── products.js          # Cyberpunk & tech catalog items
    ├── utils/
    │   └── generateToken.js     # JWT token signer
    ├── seeder.js                # Database import/destroy CLI
    ├── server.js                # Main Express application
    ├── .env.example             # Environment variable template
    └── package.json             # Backend dependencies & scripts
```

---

## 🌐 API Reference

### 🔐 Authentication (`/api/auth`)
| Method | Endpoint | Description | Access |
|---|---|---|---|
| `POST` | `/api/auth/register` | Register a new user | Public |
| `POST` | `/api/auth/login` | Login & receive JWT token | Public |
| `GET` | `/api/auth/me` | Get current user profile | Private |
| `PUT` | `/api/auth/profile` | Update profile / shipping address | Private |
| `GET` | `/api/auth/users` | List all users | Admin |

### 🛍️ Products (`/api/products`)
| Method | Endpoint | Description | Access |
|---|---|---|---|
| `GET` | `/api/products` | Get products with search, filters, pagination & sorting | Public |
| `GET` | `/api/products/featured` | Get featured / top-rated products | Public |
| `GET` | `/api/products/categories`| Get list of unique product categories | Public |
| `GET` | `/api/products/:id` | Get product details by ID or slug | Public |
| `POST` | `/api/products` | Create new product | Admin |
| `PUT` | `/api/products/:id` | Update product details / inventory | Admin |
| `DELETE` | `/api/products/:id` | Delete product | Admin |
| `POST` | `/api/products/:id/reviews` | Submit product review & rating | Private |

### 🛒 Orders (`/api/orders`)
| Method | Endpoint | Description | Access |
|---|---|---|---|
| `POST` | `/api/orders` | Create order & deduct stock | Private |
| `GET` | `/api/orders/my-orders` | Fetch logged-in user's orders | Private |
| `GET` | `/api/orders/:id` | Get order details by ID | Private (Owner/Admin) |
| `PUT` | `/api/orders/:id/pay` | Record payment transaction | Private |
| `PUT` | `/api/orders/:id/deliver` | Mark order as delivered | Admin |
| `GET` | `/api/orders` | Get all orders | Admin |

---

## ⚡ Quick Start

### 1. Configure Environment Variables
Inside `server/.env`:
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/cybershop
JWT_SECRET=your_jwt_secret_key_here
CLIENT_URL=http://localhost:5173
```
*(You can also use a free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cloud URI for `MONGO_URI`)*

MongoDB must be running before you import the demo data. The default local URI expects a MongoDB server at `127.0.0.1:27017`; alternatively, replace `MONGO_URI` with your Atlas connection string.

### 2. Seed Database
```bash
cd server
npm run data:import
```

**Default Demo Credentials:**
- **Admin**: `admin@cybershop.io` / `password123`
- **Customer**: `customer@cybershop.io` / `password123`

### 3. Run Backend
```bash
cd server
npm run dev
```
Server starts on `http://localhost:5000` with health check at `http://localhost:5000/api/health`.

### 4. Run the Storefront

In a second terminal:

```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173`. Vite proxies `/api` requests to the Express server on port 5000.

Alternatively, install both workspaces once and start them together from the project root:

```bash
npm install
cd client && npm install && cd ..
npm run dev
```

The storefront includes persistent cart and wishlist state, keyword/category/sort filters, product reviews, checkout, order history, and the admin inventory panel. To test protected flows, seed the database first and use one of the demo accounts above.

---

## Production deployment: Vercel + Render

This repository includes `render.yaml` for the API. Keep every production secret in the hosting dashboards—never commit `server/.env` or a real database URI.

### 1. Deploy the API on Render

1. Push this project to GitHub.
2. In Render, select **New → Blueprint** and choose the repository. Render detects `render.yaml` and creates the `cybershop-api` service.
3. In the service's Environment settings, provide these values:
   - `MONGO_URI`: your Atlas production connection string.
   - `CLIENT_URL`: leave this blank until the Vercel URL is available, then set it to `https://your-project.vercel.app`.
   - `JWT_SECRET`: Render generates one from the Blueprint. Replace it only if you need to rotate all user sessions.
4. Deploy and copy the public API URL, such as `https://cybershop-api.onrender.com`.
5. In Atlas Network Access, allow the API host's outbound connection. For a small demo deployment, use a temporary `0.0.0.0/0` rule with strong database credentials; restrict access when you have a fixed egress IP.

### 2. Deploy the frontend on Vercel

1. Import the same GitHub repository into Vercel.
2. Set **Root Directory** to `client`. Vercel detects Vite automatically.
3. Add this Production environment variable:

   ```env
   VITE_API_URL=https://cybershop-api.onrender.com/api
   ```

   Replace the sample URL with your actual Render API URL. `VITE_` variables are embedded at build time, so redeploy after changing it.
4. Deploy and copy the Vercel production URL.

### 3. Link the two services

In Render, set `CLIENT_URL` to the copied Vercel URL and redeploy the API. This enables the API's CORS policy for the live storefront.

### 4. Verify

- `https://your-api.onrender.com/api/health` returns a healthy connected database response.
- Visit the Vercel URL, confirm products load, and sign in with the seeded demo account.
- For free Render web services, the first request after inactivity can take longer while the service wakes up.

---

## 📜 License
MIT License © 2026 [Jeevanand J](https://github.com/jeevanandjaisankar-JD)

# Database Integration Guide

This guide explains how to set up and use PostgreSQL and MongoDB with the Next.js application.

---

## 📦 Installation

### PostgreSQL Setup

```bash
# Install PostgreSQL driver
npm install pg @types/pg
```

### MongoDB Setup

```bash
# Install MongoDB driver
npm install mongodb
```

---

## 🐘 PostgreSQL Setup

### 1. Install PostgreSQL

**Windows:**
Download from [postgresql.org](https://www.postgresql.org/download/windows/)

**macOS:**
```bash
brew install postgresql
brew services start postgresql
```

**Linux:**
```bash
sudo apt-get install postgresql postgresql-contrib
sudo systemctl start postgresql
```

### 2. Create Database

```bash
# Connect to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE myapp;

# Connect to database
\c myapp

# Create products table
CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  stock INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

# Insert sample data
INSERT INTO products (name, description, price, stock) VALUES
('Laptop', 'High-performance laptop', 1299.99, 10),
('Mouse', 'Wireless mouse', 29.99, 50),
('Keyboard', 'Mechanical keyboard', 89.99, 25);

# Verify
SELECT * FROM products;
```

### 3. Environment Variables

Create `.env.local` file:

```env
POSTGRES_USER=postgres
POSTGRES_HOST=localhost
POSTGRES_DB=myapp
POSTGRES_PASSWORD=your_password
POSTGRES_PORT=5432
```

### 4. Test Connection

Visit: `http://localhost:3000/db-demo/postgres`

---

## 🍃 MongoDB Setup

### 1. Install MongoDB

**Option A: Local Installation**

**Windows:**
Download from [mongodb.com](https://www.mongodb.com/try/download/community)

**macOS:**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Linux:**
```bash
sudo apt-get install mongodb
sudo systemctl start mongodb
```

**Option B: MongoDB Atlas (Cloud)**

1. Sign up at [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Create a free cluster
3. Get connection string
4. Whitelist your IP address

### 2. Environment Variables

**Local MongoDB:**
```env
MONGODB_URI=mongodb://localhost:27017
MONGODB_DB=myapp
```

**MongoDB Atlas:**
```env
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
MONGODB_DB=myapp
```

### 3. Test Connection

Visit: `http://localhost:3000/db-demo/mongodb`

**Note:** MongoDB collections are created automatically when you insert the first document.

---

## 📁 Project Structure

```
my-app/
├── lib/
│   └── db/
│       ├── postgres.ts          # PostgreSQL connection pool
│       └── mongodb.ts            # MongoDB client
│
├── app/
│   ├── api/
│   │   ├── postgres/
│   │   │   └── products/
│   │   │       ├── route.ts     # GET, POST products
│   │   │       └── [id]/
│   │   │           └── route.ts # GET, PUT, DELETE by ID
│   │   │
│   │   └── mongodb/
│   │       └── posts/
│   │           ├── route.ts     # GET, POST posts
│   │           └── [id]/
│   │               └── route.ts # GET, PUT, DELETE by ID
│   │
│   └── db-demo/
│       ├── postgres/
│       │   └── page.tsx         # PostgreSQL UI demo
│       └── mongodb/
│           └── page.tsx         # MongoDB UI demo
│
└── .env.local                   # Environment variables
```

---

## 🔌 API Endpoints

### PostgreSQL - Products API

#### Get All Products
```bash
GET /api/postgres/products
Response: { success: true, count: 3, products: [...] }
```

#### Create Product
```bash
POST /api/postgres/products
Body: {
  "name": "Product Name",
  "description": "Description",
  "price": 99.99,
  "stock": 10
}
```

#### Get Product by ID
```bash
GET /api/postgres/products/1
Response: { success: true, product: {...} }
```

#### Update Product
```bash
PUT /api/postgres/products/1
Body: {
  "name": "Updated Name",
  "price": 89.99,
  "stock": 15
}
```

#### Delete Product
```bash
DELETE /api/postgres/products/1
Response: { success: true, message: "Product deleted" }
```

---

### MongoDB - Posts API

#### Get All Posts
```bash
GET /api/mongodb/posts
GET /api/mongodb/posts?limit=10
GET /api/mongodb/posts?tag=nextjs
Response: { success: true, count: 5, posts: [...] }
```

#### Create Post
```bash
POST /api/mongodb/posts
Body: {
  "title": "My Blog Post",
  "content": "Post content here...",
  "author": "John Doe",
  "tags": ["nextjs", "mongodb"],
  "published": true
}
```

#### Get Post by ID
```bash
GET /api/mongodb/posts/6501234567890abcdef12345
Response: { success: true, post: {...} }
```

#### Update Post
```bash
PUT /api/mongodb/posts/6501234567890abcdef12345
Body: {
  "title": "Updated Title",
  "published": true
}
```

#### Delete Post
```bash
DELETE /api/mongodb/posts/6501234567890abcdef12345
Response: { success: true, message: "Post deleted" }
```

---

## 💡 Usage Examples

### PostgreSQL - Server Component

```tsx
import { query } from '@/lib/db/postgres';

export default async function ProductsPage() {
  const result = await query('SELECT * FROM products');
  const products = result.rows;

  return (
    <ul>
      {products.map((product) => (
        <li key={product.id}>{product.name} - ${product.price}</li>
      ))}
    </ul>
  );
}
```

### MongoDB - Server Component

```tsx
import { getDatabase } from '@/lib/db/mongodb';

export default async function PostsPage() {
  const db = await getDatabase();
  const posts = await db.collection('posts')
    .find({ published: true })
    .toArray();

  return (
    <div>
      {posts.map((post) => (
        <article key={post._id.toString()}>
          <h2>{post.title}</h2>
          <p>{post.content}</p>
        </article>
      ))}
    </div>
  );
}
```

### Client Component with API

```tsx
"use client";
import { useState, useEffect } from 'react';

export default function ProductsList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch('/api/postgres/products')
      .then(res => res.json())
      .then(data => setProducts(data.products));
  }, []);

  return (
    <ul>
      {products.map((p) => (
        <li key={p.id}>{p.name}</li>
      ))}
    </ul>
  );
}
```

---

## 🔒 Best Practices

### 1. Connection Pooling (PostgreSQL)
✅ **lib/db/postgres.ts** uses a connection pool
- Reuses connections
- Handles concurrency
- Automatic connection management

### 2. Connection Reuse (MongoDB)
✅ **lib/db/mongodb.ts** reuses connections in development
- Prevents connection exhaustion during hot reload
- Uses global variable in dev mode

### 3. Environment Variables
✅ Never commit `.env.local` to git
✅ Use `.env.example` as template
✅ Validate required env vars at startup

### 4. Error Handling
✅ Catch database errors
✅ Return meaningful error messages
✅ Log errors for debugging

### 5. Security
✅ Use parameterized queries (SQL injection prevention)
✅ Validate input data
✅ Use proper access controls
✅ Store credentials in environment variables

---

## 🚀 Testing Your Setup

### 1. Start Development Server
```bash
npm run dev
```

### 2. Test PostgreSQL
- Visit: http://localhost:3000/db-demo/postgres
- Create a product
- View products list
- Delete a product

### 3. Test MongoDB
- Visit: http://localhost:3000/db-demo/mongodb
- Create a blog post
- Toggle published status
- Delete a post

### 4. Test APIs with cURL

**PostgreSQL:**
```bash
curl http://localhost:3000/api/postgres/products
```

**MongoDB:**
```bash
curl http://localhost:3000/api/mongodb/posts
```

---

## 🐛 Troubleshooting

### PostgreSQL Connection Error
```
Error: Database connection error
```

**Solutions:**
1. Check PostgreSQL is running: `pg_isready`
2. Verify credentials in `.env.local`
3. Check database exists: `psql -U postgres -l`
4. Verify table exists: `\dt` in psql

### MongoDB Connection Error
```
Error: Database connection error. Make sure MongoDB is running.
```

**Solutions:**
1. Check MongoDB is running: `mongosh` or `mongo`
2. Verify URI in `.env.local`
3. For Atlas: Check IP whitelist
4. Check firewall settings

### Port Already in Use
```bash
# Change PostgreSQL port in .env.local
POSTGRES_PORT=5433

# Change MongoDB URI
MONGODB_URI=mongodb://localhost:27018
```

---

## 📚 Additional Resources

- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [node-postgres (pg) Documentation](https://node-postgres.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [MongoDB Node.js Driver](https://docs.mongodb.com/drivers/node/)
- [Next.js Database Guide](https://nextjs.org/docs/app/building-your-application/data-fetching)

---

## 🎯 Next Steps

1. **Add Prisma ORM** - Type-safe database access
2. **Add Authentication** - Secure database operations
3. **Add Pagination** - Handle large datasets
4. **Add Search** - Full-text search capabilities
5. **Add Caching** - Redis for performance
6. **Add Migrations** - Version control for database schema
7. **Add Monitoring** - Track query performance

---

**Last Updated:** May 30, 2026

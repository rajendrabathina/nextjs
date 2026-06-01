# Next.js Architecture, Flow & Interview Q&A

**Documentation Date:** May 31, 2026  
**Framework:** Next.js 14 (App Router)

---

## Table of Contents

1. [Architecture Overview](#architecture-overview)
2. [Request Flow Diagrams](#request-flow-diagrams)
3. [Component Architecture](#component-architecture)
4. [Database Integration Flow](#database-integration-flow)
5. [Interview Questions & Answers](#interview-questions--answers)

---

## Architecture Overview

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                          Browser (Client)                       │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐        │
│  │   HTML/CSS   │  │  JavaScript  │  │  React Hydra │        │
│  │   (Static)   │  │  (Client JS) │  │    -tion     │        │
│  └──────────────┘  └──────────────┘  └──────────────┘        │
└─────────────────────────┬───────────────────────────────────────┘
                          │ HTTP/HTTPS Requests
                          ▼
┌─────────────────────────────────────────────────────────────────┐
│                    Next.js Server (Node.js)                     │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                    App Router Layer                       │  │
│  │  ┌────────────┐  ┌────────────┐  ┌────────────┐         │  │
│  │  │   Server   │  │   API      │  │  Server    │         │  │
│  │  │ Components │  │   Routes   │  │  Actions   │         │  │
│  │  └────────────┘  └────────────┘  └────────────┘         │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                    Middleware Layer                       │  │
│  │  - Authentication  - Redirects  - Headers                │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────┬───────────────────────────────────────┘
                          │ Database Queries
                          ▼
┌─────────────────────────────────────────────────────────────────┐
│                      Data Layer                                 │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐            │
│  │ PostgreSQL  │  │   MongoDB   │  │  External   │            │
│  │ (Relational)│  │  (Document) │  │     APIs    │            │
│  └─────────────┘  └─────────────┘  └─────────────┘            │
└─────────────────────────────────────────────────────────────────┘
```

---

## Request Flow Diagrams

### 1. Server Component Flow (SSR/SSG)

```
User Request → Next.js Server
                    ↓
            Middleware Check
                    ↓
            Server Component
                    ↓
        Database Query (if needed)
                    ↓
        Generate HTML on Server
                    ↓
        Send HTML to Browser
                    ↓
        React Hydration (minimal JS)
                    ↓
        Interactive Page Ready
```

**Example:** `/users` page

```
1. Browser: GET /users
2. Next.js: Execute UsersPage() server component
3. Server: await fetch('https://api.com/users')
4. Server: Render <ul>{users.map(...)}</ul>
5. Response: Send HTML to browser
6. Browser: Display users list (no loading state needed)
```

---

### 2. Client Component Flow (CSR)

```
User Request → Next.js Server
                    ↓
        Send Minimal HTML + JS Bundle
                    ↓
            Browser Loads
                    ↓
        React Initializes
                    ↓
        Component Fetches Data
                    ↓
        Update State & Re-render
```

**Example:** `/counter` page

```
1. Browser: GET /counter
2. Next.js: Send HTML shell + React JS
3. Browser: React mounts component
4. Component: useState(0) initializes
5. User: Clicks button
6. React: setCount(1) updates state
7. Browser: Re-renders with new count
```

---

### 3. API Route Flow

```
Client → API Endpoint
            ↓
    Route Handler (route.ts)
            ↓
    Database Query
            ↓
    JSON Response
            ↓
    Client Processes Data
```

**Example:** `POST /api/postgres/products`

```
1. Browser: fetch('/api/postgres/products', { method: 'POST', body: ... })
2. Next.js: Execute POST handler in route.ts
3. Server: await query('INSERT INTO products ...')
4. Server: Return NextResponse.json({ success: true, product })
5. Browser: Receive JSON, update UI
```

---

### 4. Full Stack Flow with Database

```
┌─────────────────────────────────────────────────────────┐
│ Browser                                                 │
│ [Create Product Button Click]                          │
└───────────────────┬─────────────────────────────────────┘
                    │
                    │ POST /api/postgres/products
                    │ { name: "Laptop", price: 999 }
                    ▼
┌─────────────────────────────────────────────────────────┐
│ Next.js API Route (Node.js)                            │
│ app/api/postgres/products/route.ts                     │
│                                                         │
│ export async function POST(request) {                  │
│   const body = await request.json();                   │
│   const result = await query(                          │
│     'INSERT INTO products ... RETURNING *',            │
│     [body.name, body.price]                            │
│   );                                                    │
│   return NextResponse.json(result.rows[0]);            │
│ }                                                       │
└───────────────────┬─────────────────────────────────────┘
                    │
                    │ SQL: INSERT INTO products
                    ▼
┌─────────────────────────────────────────────────────────┐
│ PostgreSQL Database                                     │
│ - Execute INSERT                                        │
│ - Return newly created row                              │
└───────────────────┬─────────────────────────────────────┘
                    │
                    │ { id: 1, name: "Laptop", price: 999 }
                    ▼
┌─────────────────────────────────────────────────────────┐
│ Browser                                                 │
│ - Receive JSON response                                 │
│ - Update state: setProducts([...products, newProduct])  │
│ - Re-render UI with new product                         │
└─────────────────────────────────────────────────────────┘
```

---

## Component Architecture

### Server Component vs Client Component

```
┌──────────────────────────────────────────────────────────────┐
│                     app/layout.tsx                           │
│                  (Server Component)                          │
│  ┌────────────────────────────────────────────────────┐     │
│  │              Navigation Bar                        │     │
│  │              (Server Rendered)                     │     │
│  └────────────────────────────────────────────────────┘     │
│                                                              │
│  ┌────────────────────────────────────────────────────┐     │
│  │                   {children}                       │     │
│  │                                                    │     │
│  │  ┌──────────────────────────────────────────┐     │     │
│  │  │     app/users/page.tsx                   │     │     │
│  │  │     (Server Component - Async)           │     │     │
│  │  │                                          │     │     │
│  │  │  const users = await fetch(...)          │     │     │
│  │  │  return <ul>{users.map(...)}</ul>        │     │     │
│  │  └──────────────────────────────────────────┘     │     │
│  │                                                    │     │
│  │  ┌──────────────────────────────────────────┐     │     │
│  │  │     app/counter/page.tsx                 │     │     │
│  │  │     "use client" (Client Component)      │     │     │
│  │  │                                          │     │     │
│  │  │  const [count, setCount] = useState(0)   │     │     │
│  │  │  return <button onClick={...}/>          │     │     │
│  │  └──────────────────────────────────────────┘     │     │
│  └────────────────────────────────────────────────────┘     │
└──────────────────────────────────────────────────────────────┘
```

### Special Files Architecture

```
app/
├── layout.tsx              → Root layout (wraps all pages)
├── page.tsx                → Home page (/)
├── globals.css             → Global styles
│
├── users/
│   ├── layout.tsx          → Users section layout (optional)
│   ├── page.tsx            → Main users page (/users)
│   ├── loading.tsx         → Loading UI (automatic)
│   ├── error.tsx           → Error UI (automatic)
│   └── [id]/
│       └── page.tsx        → Dynamic user page (/users/123)
│
└── api/
    └── users/
        └── route.ts        → API endpoint (/api/users)
```

**Rendering Order:**
```
1. layout.tsx renders first
2. loading.tsx displays (if page is async)
3. page.tsx fetches data and renders
4. If error occurs → error.tsx shows
5. Children components render inside {children}
```

---

## Database Integration Flow

### PostgreSQL Connection Pool

```
┌──────────────────────────────────────────────────────┐
│              Application Startup                     │
│  lib/db/postgres.ts creates connection pool          │
│  Pool Size: 20 connections                           │
└───────────────────┬──────────────────────────────────┘
                    │
        ┌───────────┴───────────┬───────────────┐
        │                       │               │
        ▼                       ▼               ▼
┌───────────────┐    ┌───────────────┐   ┌───────────────┐
│   Request 1   │    │   Request 2   │   │   Request 3   │
│  Get Product  │    │ Create Order  │   │  List Users   │
└───────┬───────┘    └───────┬───────┘   └───────┬───────┘
        │                    │                   │
        │   Acquire          │   Acquire         │   Acquire
        │   Connection       │   Connection      │   Connection
        ▼                    ▼                   ▼
┌────────────────────────────────────────────────────────┐
│           PostgreSQL Connection Pool                   │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ... (20 total)  │
│  │Conn 1│ │Conn 2│ │Conn 3│ │Conn 4│                  │
│  └──────┘ └──────┘ └──────┘ └──────┘                  │
└───────┬────────────────────────────────────────────────┘
        │
        │   Execute Queries
        ▼
┌────────────────────────────────────────────────────────┐
│              PostgreSQL Database                       │
└────────────────────────────────────────────────────────┘
        │
        │   Return Results
        ▼
┌────────────────────────────────────────────────────────┐
│   Connections Released Back to Pool (Reusable)        │
└────────────────────────────────────────────────────────┘
```

### MongoDB Connection Reuse

```
Development Mode:
┌─────────────────────────────────────────┐
│  Hot Reload Happens                     │
│  Module Re-imports                      │
└────────────┬────────────────────────────┘
             │
             │ Check: global._mongoClientPromise
             │
      ┌──────┴──────┐
      │   Exists?   │
      └──────┬──────┘
             │
     ┌───────┴────────┐
     │                │
    YES              NO
     │                │
     │                └─→ Create new connection
     │                    Store in global variable
     │
     └─→ Reuse existing connection
         (Prevents connection exhaustion)

Production Mode:
- Creates new connection for each serverless function
- Relies on MongoDB connection pooling
```

---

## Interview Questions & Answers

### Basic Level

#### Q1: What is Next.js?
**Answer:**
Next.js is a React framework built on top of React that provides:
- **Server-side rendering (SSR)** - Pages rendered on the server
- **Static site generation (SSG)** - Pre-built pages at build time
- **File-based routing** - Folder structure defines routes
- **API routes** - Backend endpoints within the same app
- **Image optimization** - Automatic image compression and lazy loading
- **TypeScript support** - Built-in TypeScript configuration

It solves React's SEO and performance issues by enabling server rendering.

---

#### Q2: What's the difference between Server Components and Client Components?

**Answer:**

| Aspect | Server Components | Client Components |
|--------|-------------------|-------------------|
| **Default in App Router** | Yes | No (need `"use client"`) |
| **Where it runs** | Node.js server | Browser |
| **Can use React hooks** | ❌ No | ✅ Yes |
| **Can fetch data directly** | ✅ Yes (async/await) | ❌ No (use useEffect) |
| **Access to filesystem/DB** | ✅ Yes | ❌ No |
| **JavaScript bundle size** | Zero (not sent to client) | Increases bundle size |
| **When to use** | Data fetching, static content | Interactivity, forms, state |

**Example:**
```tsx
// Server Component (default)
export default async function Users() {
  const users = await fetch('...');
  return <ul>{users.map(...)}</ul>;
}

// Client Component
"use client";
export default function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
```

---

#### Q3: Explain the App Router vs Pages Router

**Answer:**

| Feature | App Router (New) | Pages Router (Old) |
|---------|------------------|-------------------|
| **Directory** | `app/` | `pages/` |
| **Routing** | Folder-based | File-based |
| **Default Component** | Server Component | Client Component |
| **Layouts** | Native support | Manual wrapper |
| **Loading States** | `loading.tsx` | Custom implementation |
| **Error Handling** | `error.tsx` | `_error.tsx` |
| **Data Fetching** | `async` components | `getServerSideProps` |
| **API Routes** | `app/api/*/route.ts` | `pages/api/*.ts` |

**App Router is recommended for new projects.**

---

#### Q4: What are the rendering strategies in Next.js?

**Answer:**

1. **Server-Side Rendering (SSR)**
   - Renders on every request
   - Fresh data every time
   - Use: `export const dynamic = "force-dynamic"`
   - Example: User dashboard, personalized content

2. **Static Site Generation (SSG)**
   - Pre-rendered at build time
   - Fastest performance
   - Default for most pages
   - Example: Marketing pages, blog posts

3. **Incremental Static Regeneration (ISR)**
   - Static + periodic updates
   - Best of both worlds
   - Use: `export const revalidate = 60`
   - Example: Product pages, news articles

4. **Client-Side Rendering (CSR)**
   - Renders in browser
   - Uses `"use client"`
   - Example: Interactive forms, real-time data

```tsx
// SSR
export const dynamic = "force-dynamic";

// ISR
export const revalidate = 60; // seconds

// SSG (default)
export default async function Page() { ... }

// CSR
"use client";
export default function Page() { ... }
```

---

### Intermediate Level

#### Q5: How does Next.js handle data fetching?

**Answer:**

**In Server Components:**
```tsx
// Direct fetch in component
export default async function Page() {
  const data = await fetch('https://api.example.com/data', {
    cache: 'no-store',      // SSR (always fresh)
    // OR
    next: { revalidate: 60 } // ISR (revalidate every 60s)
  });
  
  return <div>{data.title}</div>;
}
```

**In Client Components:**
```tsx
"use client";
export default function Page() {
  const [data, setData] = useState(null);
  
  useEffect(() => {
    fetch('/api/data')
      .then(res => res.json())
      .then(setData);
  }, []);
  
  return <div>{data?.title}</div>;
}
```

**Best Practice:** Use Server Components for data fetching when possible (better performance, no loading states needed).

---

#### Q6: What is the purpose of `loading.tsx` and `error.tsx`?

**Answer:**

**loading.tsx** - Automatic Loading UI
- Shows while `page.tsx` is fetching data (if async)
- Uses React Suspense under the hood
- Automatically wraps the page

```tsx
// app/users/loading.tsx
export default function Loading() {
  return <div>Loading users...</div>;
}
```

**error.tsx** - Automatic Error Boundary
- Catches errors in `page.tsx`
- Must be a Client Component
- Receives error object

```tsx
// app/users/error.tsx
"use client";
export default function Error({ error, reset }) {
  return (
    <div>
      <h2>Error: {error.message}</h2>
      <button onClick={reset}>Try Again</button>
    </div>
  );
}
```

**Flow:**
```
User visits /users
    ↓
loading.tsx shows "Loading..."
    ↓
page.tsx fetches data
    ↓
Success → Show data | Error → error.tsx catches it
```

---

#### Q7: How do you handle authentication in Next.js?

**Answer:**

**Using Middleware:**

```tsx
// middleware.ts
import { NextResponse } from 'next/server';

export function middleware(request) {
  const token = request.cookies.get('auth-token');
  
  if (!token) {
    return NextResponse.redirect(new URL('/login', request.url));
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: '/protected/:path*',
};
```

**Using Server Actions:**
```tsx
// app/login/page.tsx
"use client";
export default function Login() {
  const handleLogin = async (formData) => {
    const res = await fetch('/api/login', {
      method: 'POST',
      body: JSON.stringify({
        email: formData.get('email'),
        password: formData.get('password'),
      }),
    });
    
    if (res.ok) {
      router.push('/dashboard');
    }
  };
  
  return <form onSubmit={handleLogin}>...</form>;
}
```

**Libraries:** NextAuth.js, Clerk, Auth0

---

#### Q8: How do you connect to databases in Next.js?

**Answer:**

**PostgreSQL Example:**
```tsx
// lib/db/postgres.ts
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export const query = (text, params) => pool.query(text, params);

// app/products/page.tsx (Server Component)
import { query } from '@/lib/db/postgres';

export default async function Products() {
  const { rows } = await query('SELECT * FROM products');
  return <ul>{rows.map(p => <li key={p.id}>{p.name}</li>)}</ul>;
}
```

**MongoDB Example:**
```tsx
// lib/db/mongodb.ts
import { MongoClient } from 'mongodb';

const client = new MongoClient(process.env.MONGODB_URI);
const clientPromise = client.connect();

export const getDatabase = async () => {
  const client = await clientPromise;
  return client.db('myapp');
};

// app/posts/page.tsx
import { getDatabase } from '@/lib/db/mongodb';

export default async function Posts() {
  const db = await getDatabase();
  const posts = await db.collection('posts').find({}).toArray();
  return <ul>{posts.map(p => <li key={p._id}>{p.title}</li>)}</ul>;
}
```

**Key Points:**
- ✅ Only query in Server Components, API Routes, or Server Actions
- ❌ Never in Client Components (security risk)
- ✅ Use connection pooling
- ✅ Store credentials in environment variables

---

### Advanced Level

#### Q9: Explain Next.js caching strategies

**Answer:**

**1. Request Memoization**
- Same request in one render is deduplicated
- Automatic in Server Components

```tsx
// Both calls use the same cached result
async function Header() {
  const data = await fetch('https://api.com/data');
  return <header>{data.title}</header>;
}

async function Body() {
  const data = await fetch('https://api.com/data'); // Uses cached result
  return <main>{data.content}</main>;
}
```

**2. Data Cache**
- `fetch()` results cached across requests

```tsx
// Cached indefinitely (SSG)
fetch('https://api.com/data');

// Never cached (SSR)
fetch('https://api.com/data', { cache: 'no-store' });

// Cached with revalidation (ISR)
fetch('https://api.com/data', { next: { revalidate: 60 } });
```

**3. Full Route Cache**
- Static routes cached at build time
- Revalidate with ISR or on-demand

```tsx
export const revalidate = 60; // ISR
```

**4. Router Cache**
- Client-side navigation caches pages
- Prevents unnecessary server requests

---

#### Q10: How does Next.js handle dynamic routes and params?

**Answer:**

**Dynamic Route:** `[param]` in folder name

```
app/
└── blog/
    └── [slug]/
        └── page.tsx
```

**Access params:**
```tsx
// app/blog/[slug]/page.tsx
export default function BlogPost({ params }) {
  return <h1>Post: {params.slug}</h1>;
}

// URL: /blog/hello-world
// Output: Post: hello-world
```

**Generate static pages (SSG):**
```tsx
export async function generateStaticParams() {
  const posts = await fetch('https://api.com/posts').then(r => r.json());
  
  return posts.map((post) => ({
    slug: post.slug,
  }));
}
```

**Multiple dynamic segments:**
```
app/shop/[category]/[product]/page.tsx
→ /shop/electronics/laptop
params = { category: 'electronics', product: 'laptop' }
```

**Catch-all routes:**
```
app/docs/[...slug]/page.tsx
→ /docs/a/b/c
params = { slug: ['a', 'b', 'c'] }
```

---

#### Q11: What are Server Actions and how do they work?

**Answer:**

**Server Actions** are functions that run on the server and can be called directly from Client Components.

```tsx
// app/actions.ts
'use server';

export async function createProduct(formData) {
  const name = formData.get('name');
  const price = formData.get('price');
  
  await db.query('INSERT INTO products (name, price) VALUES ($1, $2)', [name, price]);
  
  revalidatePath('/products'); // Refresh the page
}
```

**Usage in Client Component:**
```tsx
// app/products/create/page.tsx
"use client";
import { createProduct } from '@/app/actions';

export default function CreateProduct() {
  return (
    <form action={createProduct}>
      <input name="name" required />
      <input name="price" type="number" required />
      <button type="submit">Create</button>
    </form>
  );
}
```

**Benefits:**
- No need to create API routes for mutations
- Progressive enhancement (works without JavaScript)
- Automatic error handling
- Type-safe with TypeScript

---

#### Q12: How do you optimize performance in Next.js?

**Answer:**

**1. Use Server Components by Default**
- Reduce JavaScript bundle size
- Faster page loads

**2. Image Optimization**
```tsx
import Image from 'next/image';

<Image 
  src="/photo.jpg" 
  alt="Photo" 
  width={500} 
  height={300}
  priority // Load immediately
/>
```

**3. Dynamic Imports (Code Splitting)**
```tsx
import dynamic from 'next/dynamic';

const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
  loading: () => <p>Loading...</p>,
});
```

**4. Font Optimization**
```tsx
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

<body className={inter.className}>
```

**5. Use ISR Instead of SSR When Possible**
```tsx
export const revalidate = 60; // Regenerate every 60 seconds
```

**6. Parallel Data Fetching**
```tsx
// Bad: Sequential (slow)
const user = await fetchUser();
const posts = await fetchPosts(user.id);

// Good: Parallel (fast)
const [user, posts] = await Promise.all([
  fetchUser(),
  fetchPosts(),
]);
```

**7. Use `loading.tsx` for Better UX**
- Shows instant loading state
- Improves perceived performance

---

#### Q13: Explain middleware in Next.js

**Answer:**

**Middleware** runs before a request is completed. It can:
- Redirect users
- Rewrite URLs
- Set headers/cookies
- Handle authentication

```tsx
// middleware.ts
import { NextResponse } from 'next/server';

export function middleware(request) {
  // 1. Authentication check
  const token = request.cookies.get('auth-token');
  
  if (!token && request.nextUrl.pathname.startsWith('/dashboard')) {
    return NextResponse.redirect(new URL('/login', request.url));
  }
  
  // 2. Add custom header
  const response = NextResponse.next();
  response.headers.set('x-custom-header', 'my-value');
  
  return response;
}

// Configure which paths middleware runs on
export const config = {
  matcher: [
    '/dashboard/:path*',
    '/api/:path*',
  ],
};
```

**Use Cases:**
- Authentication/Authorization
- Bot protection
- A/B testing
- Feature flags
- Localization
- Analytics

**Limitations:**
- Runs on Edge Runtime (limited APIs)
- Cannot use Node.js modules
- Smaller bundle size limit

---

#### Q14: How do you handle environment variables?

**Answer:**

**Server-side Variables:**
```env
# .env.local
DATABASE_URL=postgresql://...
API_SECRET=abc123
```

```tsx
// Can access in Server Components, API Routes
const db = process.env.DATABASE_URL;
```

**Client-side Variables:**
```env
# .env.local
NEXT_PUBLIC_API_URL=https://api.example.com
NEXT_PUBLIC_GA_ID=UA-123456
```

```tsx
// Can access in Client Components
const apiUrl = process.env.NEXT_PUBLIC_API_URL;
```

**Best Practices:**
- ✅ Never commit `.env.local` (add to `.gitignore`)
- ✅ Provide `.env.example` as template
- ✅ Validate required env vars at startup
- ✅ Use `NEXT_PUBLIC_*` prefix for client-side only
- ❌ Never expose secrets in `NEXT_PUBLIC_*` variables

**Validation Example:**
```tsx
// lib/env.ts
const requiredEnvVars = ['DATABASE_URL', 'API_SECRET'];

requiredEnvVars.forEach((envVar) => {
  if (!process.env[envVar]) {
    throw new Error(`Missing required environment variable: ${envVar}`);
  }
});
```

---

#### Q15: What's the difference between `redirect()` and `useRouter()`?

**Answer:**

**`redirect()` - Server-side (App Router)**
```tsx
import { redirect } from 'next/navigation';

// In Server Component or Server Action
export default async function Page() {
  const user = await getUser();
  
  if (!user) {
    redirect('/login'); // Server-side redirect
  }
  
  return <div>Welcome {user.name}</div>;
}
```

**`useRouter()` - Client-side**
```tsx
"use client";
import { useRouter } from 'next/navigation';

export default function Page() {
  const router = useRouter();
  
  const handleLogout = () => {
    // Client-side navigation
    router.push('/login');
    router.refresh(); // Refresh server components
  };
  
  return <button onClick={handleLogout}>Logout</button>;
}
```

| Feature | `redirect()` | `useRouter()` |
|---------|--------------|---------------|
| **Where** | Server | Client |
| **Use in** | Server Components, Actions | Client Components |
| **Performance** | Better (no client JS) | Slower (needs hydration) |
| **When** | Initial auth checks | User interactions |

---

### Practical Scenario Questions

#### Q16: You have a slow API. How would you handle loading states?

**Answer:**

**Option 1: Use `loading.tsx` (Recommended)**
```tsx
// app/products/loading.tsx
export default function Loading() {
  return <div className="animate-pulse">Loading products...</div>;
}

// app/products/page.tsx
export default async function Products() {
  const data = await fetch('https://slow-api.com/products');
  return <ProductList products={data} />;
}
```

**Option 2: React Suspense (Manual)**
```tsx
import { Suspense } from 'react';

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ProductList />
    </Suspense>
  );
}
```

**Option 3: Client-side with useState**
```tsx
"use client";
export default function Products() {
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  
  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      });
  }, []);
  
  if (loading) return <div>Loading...</div>;
  return <ProductList products={products} />;
}
```

**Best:** Use `loading.tsx` - automatic, clean, leverages React Suspense.

---

#### Q17: How would you build a blog with 10,000 posts?

**Answer:**

**Strategy: ISR (Incremental Static Regeneration)**

```tsx
// app/blog/[slug]/page.tsx

// Generate only popular posts at build time
export async function generateStaticParams() {
  const popularPosts = await db.query(
    'SELECT slug FROM posts ORDER BY views DESC LIMIT 100'
  );
  
  return popularPosts.map((post) => ({ slug: post.slug }));
}

// Generate other posts on-demand
export const dynamicParams = true;

// Revalidate every hour
export const revalidate = 3600;

export default async function BlogPost({ params }) {
  const post = await db.query(
    'SELECT * FROM posts WHERE slug = $1',
    [params.slug]
  );
  
  return (
    <article>
      <h1>{post.title}</h1>
      <div>{post.content}</div>
    </article>
  );
}
```

**Benefits:**
- Only 100 posts built at deploy time (fast builds)
- Other posts generated on first request (cached afterwards)
- All posts revalidate every hour (fresh content)
- No 10,000 page builds!

---

#### Q18: How do you handle form submissions with validation?

**Answer:**

**Using Server Actions + Client Validation:**

```tsx
// app/actions.ts
'use server';

import { z } from 'zod';

const schema = z.object({
  name: z.string().min(3),
  email: z.string().email(),
  message: z.string().min(10),
});

export async function submitContact(formData) {
  const data = {
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message'),
  };
  
  // Server-side validation
  const result = schema.safeParse(data);
  
  if (!result.success) {
    return { success: false, errors: result.error.flatten() };
  }
  
  // Save to database
  await db.query('INSERT INTO contacts (name, email, message) VALUES ($1, $2, $3)', 
    [data.name, data.email, data.message]
  );
  
  return { success: true };
}
```

```tsx
// app/contact/page.tsx
"use client";
import { submitContact } from '@/app/actions';
import { useState } from 'react';

export default function Contact() {
  const [errors, setErrors] = useState({});
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    const result = await submitContact(formData);
    
    if (result.success) {
      alert('Submitted!');
    } else {
      setErrors(result.errors);
    }
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input name="name" required />
      {errors.name && <p>{errors.name}</p>}
      
      <input name="email" type="email" required />
      {errors.email && <p>{errors.email}</p>}
      
      <textarea name="message" required />
      {errors.message && <p>{errors.message}</p>}
      
      <button type="submit">Submit</button>
    </form>
  );
}
```

---

## Quick Reference

### Common Commands
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

### Project Structure
```
my-app/
├── app/              # App Router (pages, layouts, APIs)
├── lib/              # Utility functions
├── public/           # Static assets
├── .env.local        # Environment variables
├── next.config.mjs   # Next.js configuration
└── package.json      # Dependencies
```

### Key Concepts Summary
- **Server Components** = Default, runs on server, no hooks
- **Client Components** = `"use client"`, runs in browser, uses hooks
- **SSR** = Render on every request
- **SSG** = Pre-render at build time
- **ISR** = Static + periodic revalidation
- **API Routes** = Backend endpoints in `/app/api`
- **Middleware** = Runs before requests (auth, redirects)
- **Server Actions** = Server functions callable from client

---

**Last Updated:** May 31, 2026

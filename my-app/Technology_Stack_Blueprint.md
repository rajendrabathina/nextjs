# Technology Stack Blueprint
## Next.js Full-Stack Application

**Project Name:** my-app  
**Version:** 0.1.0  
**Primary Technology:** Next.js 14 (React.js)  
**Analysis Date:** February 5, 2026  
**Analysis Depth:** Comprehensive  

---

## Executive Summary

This document provides a comprehensive analysis of the Next.js application architecture, technology stack, implementation patterns, and coding conventions. The application is built using Next.js 14 with the App Router, React 18, TypeScript, and Tailwind CSS, following modern full-stack development practices with server-side rendering, API routes, authentication patterns, and responsive design.

---

## Table of Contents

1. [Technology Stack Overview](#technology-stack-overview)
2. [Core Technologies](#core-technologies)
3. [Architecture & Project Structure](#architecture--project-structure)
4. [Implementation Patterns & Conventions](#implementation-patterns--conventions)
5. [Code Examples & Usage Patterns](#code-examples--usage-patterns)
6. [Technology Relationship Diagrams](#technology-relationship-diagrams)
7. [Development Tooling](#development-tooling)
8. [Blueprint for New Features](#blueprint-for-new-features)
9. [Technology Decision Context](#technology-decision-context)

---

## 1. Technology Stack Overview

### Technology Categories

#### **Frontend Framework**
- **Next.js 14.2.5** - React meta-framework with App Router
  - License: MIT
  - Purpose: Full-stack framework with SSR, SSG, ISR capabilities
  - Version Strategy: LTS version (14.x)

- **React 18.3.1** - UI library
  - License: MIT
  - Purpose: Component-based UI development
  - Features Used: Hooks, Server Components, Client Components

- **React DOM 18.3.1** - React rendering layer
  - License: MIT
  - Purpose: DOM rendering and hydration

#### **Language & Type System**
- **TypeScript ^5** - Superset of JavaScript with static typing
  - License: Apache-2.0
  - Target: ES2017
  - Configuration: Strict mode enabled
  - Module System: ESNext with bundler resolution

#### **Styling**
- **Tailwind CSS ^4** - Utility-first CSS framework
  - License: MIT
  - Purpose: Rapid UI development with utility classes
  - Integration: Via PostCSS

- **@tailwindcss/postcss ^4** - Tailwind PostCSS plugin
  - Purpose: CSS processing and transformation

#### **Code Quality**
- **ESLint ^9** - JavaScript/TypeScript linter
  - License: MIT
  - Configuration: Next.js recommended rules
  
- **eslint-config-next 16.1.6** - Next.js ESLint configuration
  - Purpose: Next.js-specific linting rules

#### **Type Definitions**
- **@types/node ^20** - Node.js type definitions
- **@types/react ^19** - React type definitions
- **@types/react-dom ^19** - React DOM type definitions

---

## 2. Core Technologies

### 2.1 Next.js Framework Analysis

#### **App Router Architecture**
The application uses Next.js 14's App Router (not Pages Router), which provides:

- **File-based Routing**: Routes defined by folder structure in `/app` directory
- **Server Components by Default**: All components are Server Components unless marked with `"use client"`
- **Nested Layouts**: Shared UI across routes via `layout.tsx` files
- **Special Files**: 
  - `page.tsx` - Route UI
  - `layout.tsx` - Shared layout
  - `loading.tsx` - Loading UI
  - `error.tsx` - Error handling UI
  - `route.ts` - API endpoints

#### **Rendering Strategies Used**

1. **Server-Side Rendering (SSR)**
   - Dynamic pages rendered on each request
   - Used with `export const dynamic = "force-dynamic"`
   - Example: `/app/ssr/page.tsx`

2. **Static Site Generation (SSG)**
   - Pre-rendered at build time
   - Default for pages without dynamic data

3. **Incremental Static Regeneration (ISR)**
   - Static pages with periodic revalidation
   - Used with `{ next: { revalidate: 60 } }`
   - Example: `/app/isr/page.tsx`

4. **Client-Side Rendering (CSR)**
   - Components with `"use client"` directive
   - Used for interactive components
   - Example: `/app/counter/page.tsx`

#### **Next.js Configuration**

```javascript
// next.config.mjs
export default {
  // Default configuration, no custom modifications
  // Uses Next.js 14 defaults for:
  // - Image optimization
  // - API routes
  // - Middleware support
  // - TypeScript integration
};
```

### 2.2 React Implementation Patterns

#### **Component Types**

**Server Components (Default)**
- Used for data fetching and static content
- Cannot use React hooks (useState, useEffect, etc.)
- Can directly access backend resources
- Smaller bundle size (not sent to client)

**Client Components**
- Marked with `"use client"` directive
- Can use React hooks and browser APIs
- Used for interactivity and state management
- Examples: Counter, Login form, Navigation controls

#### **React Hooks Usage**

- **useState**: Local component state
- **useEffect**: Side effects and lifecycle management
- **useRouter**: Programmatic navigation (from 'next/navigation')
- **Custom Hooks**: Not implemented (opportunity for extraction)

#### **Component Patterns**

1. **Async Server Components**
   ```tsx
   export default async function Page() {
     const data = await fetch(...);
     return <div>...</div>;
   }
   ```

2. **Client Components with Hooks**
   ```tsx
   "use client";
   export default function Component() {
     const [state, setState] = useState(initial);
     return <div>...</div>;
   }
   ```

### 2.3 TypeScript Configuration

#### **Compiler Options**
- **Target**: ES2017 (modern JavaScript features)
- **Module**: ESNext (latest module syntax)
- **Module Resolution**: Bundler (optimized for build tools)
- **JSX**: Preserve (handled by Next.js)
- **Strict Mode**: Enabled (type safety enforced)
- **Path Aliases**: `@/*` maps to project root

#### **Type Safety Approach**
- Strict null checks enabled
- No implicit any
- Explicit return types encouraged
- Interface definitions for data structures

```typescript
// Example type definitions
type Post = {
  id: number;
  title: string;
  body: string;
};

type Session = {
  user: {
    id: string;
    name: string;
    email: string;
  };
} | null;
```

### 2.4 Styling System

#### **Tailwind CSS Implementation**

**Configuration Approach**: Tailwind v4 with inline theme
```css
@import "tailwindcss";

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
}
```

**Utility-First Strategy**: Styles applied via utility classes directly in JSX
```tsx
<div className="p-8 max-w-4xl mx-auto bg-white rounded-lg">
```

**Responsive Design**: Mobile-first with responsive prefixes
```tsx
<div className="text-sm sm:text-base lg:text-lg">
```

#### **Styling Methods Used**

1. **Tailwind Utilities** (Primary) - 80% of styling
2. **CSS Modules** - Component-specific styles
3. **Global CSS** - Base styles and theme variables
4. **Inline Styles** - Dynamic styling (rare)

**Dark Mode Support**: Configured via CSS variables and `prefers-color-scheme`

### 2.5 Font Management

**Next.js Font Optimization**
- **next/font/google** for Google Fonts
- Automatic font optimization
- Self-hosting of fonts for performance
- Current fonts: Inter (sans-serif), Roboto Mono (monospace)

```tsx
import { Inter, Roboto_Mono } from "next/font/google";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});
```

---

## 3. Architecture & Project Structure

### 3.1 Directory Structure

```
my-app/
├── app/                          # App Router directory (Next.js 13+)
│   ├── layout.tsx               # Root layout with navbar
│   ├── page.tsx                 # Home page
│   ├── globals.css              # Global styles with Tailwind
│   │
│   ├── about/                   # Static about page
│   │   └── page.tsx
│   │
│   ├── api/                     # API Routes (backend endpoints)
│   │   ├── users/
│   │   │   └── route.ts        # GET /api/users
│   │   ├── login/
│   │   │   └── route.ts        # POST /api/login
│   │   └── logout/
│   │       └── route.ts        # POST /api/logout
│   │
│   ├── api-demo/                # API consumption demo
│   │   └── page.tsx
│   │
│   ├── blog/                    # Dynamic routes demo
│   │   └── [slug]/
│   │       └── page.tsx        # /blog/:slug
│   │
│   ├── counter/                 # Client component demo
│   │   └── page.tsx
│   │
│   ├── dashboard/               # Protected dashboard
│   │   ├── page.tsx            # Dashboard index
│   │   └── [id]/
│   │       └── page.tsx        # Post detail page
│   │
│   ├── env-demo/                # Server env variables demo
│   │   └── page.tsx
│   │
│   ├── env-client/              # Client env variables demo
│   │   └── page.tsx
│   │
│   ├── image-demo/              # Next.js Image optimization
│   │   └── page.tsx
│   │
│   ├── isr/                     # ISR demo (revalidation)
│   │   └── page.tsx
│   │
│   ├── login/                   # Authentication pages
│   │   └── page.tsx
│   │
│   ├── navigation/              # Programmatic routing demo
│   │   └── page.tsx
│   │
│   ├── protected/               # Protected route (middleware)
│   │   └── page.tsx
│   │
│   ├── server/                  # Server component demo
│   │   └── page.tsx
│   │
│   ├── ssr/                     # SSR force-dynamic demo
│   │   └── page.tsx
│   │
│   ├── styling/                 # CSS styling methods demo
│   │   ├── page.tsx
│   │   └── page.module.css     # CSS Modules
│   │
│   └── users/                   # Data fetching with special files
│       ├── page.tsx            # Main users list
│       ├── loading.tsx         # Loading UI
│       └── error.tsx           # Error boundary
│
├── lib/                         # Shared utilities and helpers
│   └── auth.ts                 # Authentication utilities
│
├── public/                      # Static assets
│   ├── next.svg
│   └── vercel.svg
│
├── middleware.ts                # Next.js middleware (route protection)
├── .env.local                   # Environment variables
├── eslint.config.mjs           # ESLint configuration
├── next.config.mjs             # Next.js configuration
├── next-env.d.ts               # Next.js TypeScript declarations
├── package.json                # Dependencies and scripts
├── postcss.config.mjs          # PostCSS configuration
├── tsconfig.json               # TypeScript configuration
└── README.md                   # Project documentation
```

### 3.2 Routing Architecture

#### **File-Based Routing**
Next.js App Router uses the file system for routing:

- `app/page.tsx` → `/`
- `app/about/page.tsx` → `/about`
- `app/blog/[slug]/page.tsx` → `/blog/:slug` (dynamic)
- `app/dashboard/[id]/page.tsx` → `/dashboard/:id` (dynamic)

#### **Special Route Files**

| File | Purpose | Component Type |
|------|---------|----------------|
| `page.tsx` | Route UI | Server/Client |
| `layout.tsx` | Shared UI wrapper | Server |
| `loading.tsx` | Loading fallback | Server |
| `error.tsx` | Error boundary | Client |
| `route.ts` | API endpoint | N/A |

#### **Route Groups & Layouts**

**Root Layout** (`app/layout.tsx`):
- Defines HTML structure
- Includes global navbar
- Font optimization
- Metadata configuration

**Nested Layouts**: Not currently implemented (opportunity for feature-specific layouts)

### 3.3 API Routes Architecture

#### **RESTful Endpoints**

```
/api/users     [GET]    - Fetch users list
/api/login     [POST]   - User authentication
/api/logout    [POST]   - Session termination
```

#### **API Route Structure**
```typescript
// app/api/users/route.ts
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(data);
}

export async function POST(request: Request) {
  const body = await request.json();
  return NextResponse.json(response);
}
```

#### **Response Patterns**
- Success: `NextResponse.json(data)`
- Error: `NextResponse.json({ error }, { status: code })`
- Redirect: `NextResponse.redirect(new URL(...))`

### 3.4 Data Flow Architecture

```
┌─────────────────────────────────────────────────────┐
│                   Browser (Client)                   │
│  ┌─────────────────────────────────────────────┐   │
│  │  Client Components ("use client")            │   │
│  │  - useState, useEffect                       │   │
│  │  - Browser APIs                              │   │
│  │  - User interactions                         │   │
│  └──────────────┬──────────────────────────────┘   │
│                 │ Fetch API / Forms                 │
└─────────────────┼─────────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────────────┐
│               Next.js Server                        │
│  ┌─────────────────────────────────────────────┐   │
│  │  Middleware (middleware.ts)                  │   │
│  │  - Route protection                          │   │
│  │  - Request interception                      │   │
│  └──────────────┬──────────────────────────────┘   │
│                 ▼                                   │
│  ┌─────────────────────────────────────────────┐   │
│  │  API Routes (app/api/*/route.ts)            │   │
│  │  - REST endpoints                            │   │
│  │  - Business logic                            │   │
│  └──────────────┬──────────────────────────────┘   │
│                 ▼                                   │
│  ┌─────────────────────────────────────────────┐   │
│  │  Server Components (app/**/page.tsx)        │   │
│  │  - Data fetching                             │   │
│  │  - Server-side rendering                     │   │
│  └──────────────┬──────────────────────────────┘   │
│                 ▼                                   │
│  ┌─────────────────────────────────────────────┐   │
│  │  Utilities (lib/*)                           │   │
│  │  - Auth helpers                              │   │
│  │  - Shared functions                          │   │
│  └─────────────────────────────────────────────┘   │
└─────────────────┼───────────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────────────┐
│           External APIs / Services                   │
│  - JSONPlaceholder (demo API)                       │
│  - Third-party services                             │
└─────────────────────────────────────────────────────┘
```

---

## 4. Implementation Patterns & Conventions

### 4.1 Naming Conventions

#### **Files & Directories**
- **Pages**: `page.tsx` (Next.js convention)
- **Layouts**: `layout.tsx` (Next.js convention)
- **API Routes**: `route.ts` (Next.js convention)
- **Components**: PascalCase for component files (when separated)
- **Utilities**: camelCase for utility files (`auth.ts`)
- **CSS Modules**: `[name].module.css`

#### **TypeScript Naming**
- **Interfaces/Types**: PascalCase (`Session`, `Post`, `Comment`)
- **Functions**: camelCase (`getSession`, `login`, `logout`)
- **Components**: PascalCase (`Dashboard`, `Login`, `Counter`)
- **Variables**: camelCase (`isLoggedIn`, `userData`)
- **Constants**: UPPER_SNAKE_CASE for global constants (when used)

#### **React Component Naming**
- **Default exports**: Match file context
  ```tsx
  // app/dashboard/page.tsx
  export default function Dashboard() { }
  ```

- **Named exports**: Descriptive names for utilities
  ```tsx
  // lib/auth.ts
  export async function getSession() { }
  ```

### 4.2 Code Organization Patterns

#### **File Structure Pattern**
```tsx
// 1. Imports (external first, then internal)
import { useState } from "react";
import Link from "next/link";
import { getSession } from "@/lib/auth";

// 2. Type definitions
type Props = {
  params: { id: string };
};

// 3. Component definition
export default function ComponentName({ params }: Props) {
  // Component logic
  return <div>...</div>;
}
```

#### **Component Organization**
1. **Import statements** at the top
2. **Type/Interface definitions** before component
3. **Component function** with clear naming
4. **Early returns** for conditional rendering
5. **JSX return** at the bottom

#### **Separation of Concerns**
- **Pages** (`app/**/page.tsx`): Route entry points, orchestration
- **API Routes** (`app/api/**/route.ts`): Backend logic, data operations
- **Utilities** (`lib/*`): Shared business logic
- **Components** (future): Reusable UI components (not yet extracted)

### 4.3 Authentication & Authorization Pattern

#### **Authentication Flow**
```typescript
// Server-side session check
const session = await getSession();

if (!session) {
  redirect("/login");
}

// Protected content
return <ProtectedUI />;
```

#### **Session Management**
- **Storage**: HTTP-only cookies
- **Validation**: Server-side via `cookies()` API
- **Type**: `Session` type with user information

```typescript
export type Session = {
  user: {
    id: string;
    name: string;
    email: string;
  };
} | null;
```

#### **Middleware Protection**
```typescript
// middleware.ts
export function middleware(request: NextRequest) {
  const isLoggedIn = checkAuth(); // Check session
  
  if (!isLoggedIn) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
}

export const config = {
  matcher: "/protected/:path*",
};
```

### 4.4 Data Fetching Patterns

#### **Server Component Fetching (Preferred)**
```tsx
export default async function Page() {
  const res = await fetch(url, {
    cache: "no-store", // or { next: { revalidate: 60 } }
  });
  const data = await res.json();
  
  return <div>{/* Use data */}</div>;
}
```

#### **Client Component Fetching**
```tsx
"use client";
import { useEffect, useState } from "react";

export default function Page() {
  const [data, setData] = useState(null);
  
  useEffect(() => {
    fetch(url)
      .then(res => res.json())
      .then(setData);
  }, []);
  
  if (!data) return <p>Loading...</p>;
  return <div>{/* Use data */}</div>;
}
```

#### **Parallel Data Fetching**
```tsx
const [posts, comments] = await Promise.all([
  fetch(postsUrl).then(r => r.json()),
  fetch(commentsUrl).then(r => r.json()),
]);
```

#### **Cache Strategies**
- **No caching**: `{ cache: "no-store" }` - SSR, always fresh
- **ISR**: `{ next: { revalidate: 60 } }` - Revalidate every 60 seconds
- **Static**: Default - Built at compile time
- **Force dynamic**: `export const dynamic = "force-dynamic"` - SSR all requests

### 4.5 Error Handling Patterns

#### **Error Boundaries**
```tsx
// app/users/error.tsx
"use client";
export default function Error({ error }: { error: Error }) {
  return <p>Error occurred</p>;
}
```

#### **Try-Catch Pattern**
```tsx
try {
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch");
  const data = await res.json();
} catch (error) {
  console.error(error);
  // Handle error appropriately
}
```

#### **API Error Responses**
```typescript
if (!isValid) {
  return NextResponse.json(
    { error: "Invalid credentials" },
    { status: 401 }
  );
}
```

### 4.6 Environment Variables Pattern

#### **Variable Naming**
- **Server-only**: `API_URL`, `SECRET_KEY`
- **Client-exposed**: `NEXT_PUBLIC_APP_NAME`, `NEXT_PUBLIC_API_VERSION`

#### **Usage Pattern**
```typescript
// Server components and API routes
const apiUrl = process.env.API_URL; // ✅ Accessible

// Client components
const appName = process.env.NEXT_PUBLIC_APP_NAME; // ✅ Accessible
const secret = process.env.SECRET_KEY; // ❌ Undefined (protected)
```

#### **Configuration File**
```bash
# .env.local
API_URL=https://jsonplaceholder.typicode.com
SECRET_KEY=my-secret-key-123
NEXT_PUBLIC_APP_NAME=My Next.js App
```

### 4.7 Navigation Patterns

#### **Declarative Navigation**
```tsx
import Link from "next/link";

<Link href="/about" className="hover:text-gray-300">
  About
</Link>
```

#### **Programmatic Navigation**
```tsx
"use client";
import { useRouter } from "next/navigation";

const router = useRouter();
router.push("/dashboard");
router.back();
router.refresh(); // Revalidate server components
```

### 4.8 Styling Patterns

#### **Tailwind Utility Classes** (Primary Method)
```tsx
<div className="p-8 max-w-4xl mx-auto">
  <h1 className="text-3xl font-bold mb-6">Title</h1>
  <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
    Click Me
  </button>
</div>
```

#### **Responsive Design**
```tsx
<div className="text-sm sm:text-base lg:text-lg">
  Responsive text
</div>
```

#### **Conditional Classes**
```tsx
<div className={`base-class ${isActive ? 'active-class' : 'inactive-class'}`}>
```

#### **CSS Modules** (Component-Specific Styles)
```tsx
import styles from "./page.module.css";

<div className={styles.container}>
  <h1 className={styles.title}>Title</h1>
</div>
```

---

## 5. Code Examples & Usage Patterns

### 5.1 Page Component Templates

#### **Basic Server Component Page**
```tsx
// app/about/page.tsx
export default function About() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold">About Us</h1>
      <p>Content here</p>
    </div>
  );
}
```

#### **Async Server Component with Data Fetching**
```tsx
// app/users/page.tsx
export default async function Users() {
  const res = await fetch("https://api.example.com/users", {
    cache: "no-store",
  });
  const users = await res.json();

  return (
    <ul>
      {users.map((u: { id: number; name: string }) => (
        <li key={u.id}>{u.name}</li>
      ))}
    </ul>
  );
}
```

#### **Client Component with State**
```tsx
// app/counter/page.tsx
"use client";
import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
}
```

#### **Dynamic Route Page**
```tsx
// app/blog/[slug]/page.tsx
export default function Blog({ params }: { params: { slug: string } }) {
  return <h2>Blog: {params.slug}</h2>;
}
```

#### **Protected Page with Authentication**
```tsx
// app/dashboard/page.tsx
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function Dashboard() {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  return (
    <div>
      <h1>Welcome, {session.user.name}</h1>
    </div>
  );
}
```

### 5.2 API Route Templates

#### **GET Endpoint**
```typescript
// app/api/users/route.ts
import { NextResponse } from "next/server";

export async function GET() {
  const data = [{ id: 1, name: "John" }];
  return NextResponse.json(data);
}
```

#### **POST Endpoint with Body**
```typescript
// app/api/login/route.ts
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { email, password } = await request.json();

  // Validate and process
  if (isValid(email, password)) {
    return NextResponse.json({ message: "Success" });
  }

  return NextResponse.json(
    { error: "Invalid credentials" },
    { status: 401 }
  );
}
```

#### **Dynamic API Route**
```typescript
// app/api/posts/[id]/route.ts
export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const post = await fetchPost(params.id);
  return NextResponse.json(post);
}
```

### 5.3 Layout Templates

#### **Root Layout with Navigation**
```tsx
// app/layout.tsx
import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "My App",
  description: "App description",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <nav className="bg-gray-800 text-white p-4">
          <div className="container mx-auto flex gap-6">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
```

### 5.4 Utility Function Templates

#### **Authentication Utilities**
```typescript
// lib/auth.ts
import { cookies } from "next/headers";

export type Session = {
  user: {
    id: string;
    name: string;
    email: string;
  };
} | null;

export async function getSession(): Promise<Session> {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("session");
  
  if (!sessionCookie) {
    return null;
  }

  // Decode and validate session
  return decodeSession(sessionCookie.value);
}

export async function login(email: string, password: string) {
  // Validate credentials
  if (isValid(email, password)) {
    const cookieStore = await cookies();
    cookieStore.set("session", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7,
    });
    return true;
  }
  return false;
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete("session");
}
```

### 5.5 Middleware Templates

#### **Route Protection Middleware**
```typescript
// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const session = request.cookies.get("session");

  if (!session) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/protected/:path*"],
};
```

### 5.6 Special File Templates

#### **Loading UI**
```tsx
// app/users/loading.tsx
export default function Loading() {
  return (
    <div className="p-8">
      <div className="animate-pulse">
        <div className="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
        <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
        <div className="h-4 bg-gray-200 rounded w-1/2"></div>
      </div>
    </div>
  );
}
```

#### **Error Boundary**
```tsx
// app/users/error.tsx
"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold text-red-600 mb-4">
        Something went wrong!
      </h2>
      <p className="mb-4">{error.message}</p>
      <button
        onClick={reset}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Try again
      </button>
    </div>
  );
}
```

---

## 6. Technology Relationship Diagrams

### 6.1 Application Stack Diagram

```
┌───────────────────────────────────────────────────────────┐
│                     Browser Layer                          │
├───────────────────────────────────────────────────────────┤
│  React 18 Components                                      │
│  ├── Server Components (Default)                          │
│  │   ├── Data Fetching                                    │
│  │   ├── Static Rendering                                 │
│  │   └── SEO Optimized                                    │
│  └── Client Components ("use client")                     │
│      ├── useState, useEffect                              │
│      ├── Browser APIs                                     │
│      └── User Interactions                                │
├───────────────────────────────────────────────────────────┤
│  Styling Layer                                            │
│  ├── Tailwind CSS v4 (Utility Classes)                    │
│  ├── CSS Modules (Component Styles)                       │
│  └── Global CSS (Theme Variables)                         │
├───────────────────────────────────────────────────────────┤
│  TypeScript Layer                                         │
│  ├── Type Checking (Strict Mode)                          │
│  ├── Interface Definitions                                │
│  └── Path Aliases (@/*)                                   │
└───────────────────────────────────────────────────────────┘
                           ▲
                           │ HTTP/HTTPS
                           ▼
┌───────────────────────────────────────────────────────────┐
│               Next.js 14 Server Layer                      │
├───────────────────────────────────────────────────────────┤
│  App Router                                               │
│  ├── File-based Routing                                   │
│  ├── Nested Layouts                                        │
│  ├── Loading & Error States                               │
│  └── Dynamic Routes                                        │
├───────────────────────────────────────────────────────────┤
│  Middleware                                               │
│  ├── Route Protection                                      │
│  ├── Authentication Checks                                 │
│  └── Request Interception                                  │
├───────────────────────────────────────────────────────────┤
│  API Routes                                               │
│  ├── RESTful Endpoints                                     │
│  ├── Request Handlers (GET, POST, etc.)                   │
│  └── Response Formatting                                   │
├───────────────────────────────────────────────────────────┤
│  Rendering Engine                                         │
│  ├── SSR (Server-Side Rendering)                          │
│  ├── SSG (Static Site Generation)                         │
│  ├── ISR (Incremental Static Regeneration)                │
│  └── CSR (Client-Side Rendering)                          │
├───────────────────────────────────────────────────────────┤
│  Utilities & Helpers                                      │
│  └── lib/                                                  │
│      └── auth.ts (Session Management)                     │
└───────────────────────────────────────────────────────────┘
                           ▲
                           │
                           ▼
┌───────────────────────────────────────────────────────────┐
│                External Services                           │
├───────────────────────────────────────────────────────────┤
│  ├── JSONPlaceholder API (Demo)                           │
│  ├── Google Fonts CDN                                     │
│  └── Future: Database, Auth Services, etc.                │
└───────────────────────────────────────────────────────────┘
```

### 6.2 Data Flow Diagram

```
User Browser
     │
     │ 1. Request URL
     ▼
┌──────────────┐
│  Middleware  │ ◄── Check authentication, redirect if needed
└──────┬───────┘
       │ 2. Authorized request
       ▼
┌──────────────┐
│ App Router   │ ◄── Match route to file
└──────┬───────┘
       │ 3. Route matched
       ▼
┌──────────────────────┐
│  Page Component      │
│  (Server Component)  │
│                      │
│  ┌────────────────┐  │ 4. Fetch data
│  │ await fetch()  │──┼──────────┐
│  └────────────────┘  │          │
│                      │          ▼
│  ┌────────────────┐  │    ┌─────────────┐
│  │ JSX Rendering  │  │    │ External API│
│  └────────────────┘  │    └──────┬──────┘
└───────────┬──────────┘           │
            │ 5. HTML + Data       │ 5a. Response
            │    ◄─────────────────┘
            │
            │ 6. Send to client
            ▼
┌─────────────────────────┐
│  Client (Hydration)     │
│  ┌───────────────────┐  │
│  │ Client Components │  │ 7. Interactive JS attached
│  │ - useState        │  │
│  │ - Event handlers  │  │
│  └───────────────────┘  │
└─────────────────────────┘
```

### 6.3 Authentication Flow Diagram

```
┌─────────┐
│  User   │
└────┬────┘
     │ 1. Access protected route (/dashboard)
     ▼
┌──────────────────┐
│   Middleware     │
│  - Check session │
│    cookie        │
└────┬─────────────┘
     │
     │ 2. No session found
     ▼
┌──────────────────┐
│  Redirect to     │
│  /login          │
└────┬─────────────┘
     │
     │ 3. Render login form
     ▼
┌──────────────────┐
│  Login Page      │
│  (Client Comp)   │
└────┬─────────────┘
     │
     │ 4. Submit credentials
     ▼
┌──────────────────┐
│  POST /api/login │
│  - Validate user │
│  - Create session│
│  - Set cookie    │
└────┬─────────────┘
     │
     │ 5. Session cookie set
     ▼
┌──────────────────┐
│  Redirect to     │
│  /dashboard      │
└────┬─────────────┘
     │
     │ 6. Request with session
     ▼
┌──────────────────┐
│   Middleware     │
│  - Validate      │
│    session       │
└────┬─────────────┘
     │
     │ 7. Session valid
     ▼
┌──────────────────┐
│ Dashboard Page   │
│ - getSession()   │
│ - Render         │
│   protected UI   │
└──────────────────┘
```

### 6.4 Component Rendering Decision Tree

```
                    Component Created
                           │
                           ▼
                  ┌────────────────┐
                  │ Has "use client"│
                  │   directive?    │
                  └────┬───────┬────┘
                       │       │
                 No    │       │    Yes
                       │       │
            ┌──────────▼       ▼──────────┐
            │                              │
     ┌──────┴───────┐              ┌──────┴───────┐
     │   Server     │              │    Client    │
     │  Component   │              │  Component   │
     └──────┬───────┘              └──────┬───────┘
            │                              │
            ▼                              ▼
   ┌────────────────┐           ┌────────────────┐
   │ Can use async? │           │ Can use hooks? │
   │     YES        │           │     YES        │
   └────────┬───────┘           └────────┬───────┘
            │                            │
            ▼                            ▼
   ┌────────────────┐           ┌────────────────┐
   │ - await fetch()│           │ - useState     │
   │ - Direct DB    │           │ - useEffect    │
   │ - File system  │           │ - useRouter    │
   │ - No bundle    │           │ - Browser APIs │
   └────────────────┘           └────────────────┘
            │                            │
            └───────────┬────────────────┘
                        │
                        ▼
              ┌─────────────────┐
              │  Rendered HTML   │
              │  + Interactive   │
              │     Bundle       │
              └─────────────────┘
```

---

## 7. Development Tooling

### 7.1 Build & Development Tools

#### **Package Manager**
- **npm 9.6.7** - Default Node.js package manager
- Lock file: `package-lock.json` (generated)

#### **Build Tool**
- **Next.js Built-in** - Webpack-based build system
- **Turbopack** (optional) - Next.js 13+ fast bundler
- **SWC** - Rust-based JavaScript compiler for faster builds

#### **Development Scripts**
```json
{
  "dev": "next dev",           // Development server on port 3000
  "build": "next build",       // Production build
  "start": "next start",       // Production server
  "lint": "eslint"             // Code linting
}
```

### 7.2 Code Quality Tools

#### **ESLint Configuration**
- **Version**: ^9
- **Config**: `eslint-config-next` (Next.js recommended rules)
- **Purpose**: Code quality, best practices enforcement

**Configured Rules** (via eslint-config-next):
- React Hooks rules
- Next.js specific optimizations
- Accessibility checks
- TypeScript integration

#### **TypeScript Compiler**
- **Version**: ^5
- **Mode**: Strict type checking
- **Features**:
  - No implicit any
  - Strict null checks
  - Unused locals detection
  - No unused parameters

### 7.3 CSS Processing

#### **PostCSS**
- **@tailwindcss/postcss ^4** - Tailwind CSS processing
- Configuration: `postcss.config.mjs`

```javascript
export default {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};
```

#### **Tailwind CSS**
- **Version**: ^4
- **Features**:
  - JIT (Just-In-Time) compilation
  - Automatic purging of unused styles
  - Custom theme support

### 7.4 Development Environment

#### **Node.js Requirements**
- **Current**: 18.17.1 (used)
- **Recommended**: 20.9.0+ for Next.js 16+
- **Required**: Node.js 18.17+ minimum

#### **IDE Setup**
- **Recommended**: VS Code with extensions:
  - ESLint extension
  - Tailwind CSS IntelliSense
  - TypeScript and JavaScript Language Features

### 7.5 Performance Monitoring

#### **Built-in Next.js Analytics**
- **Core Web Vitals**: Automatic tracking
- **Metrics**:
  - First Contentful Paint (FCP)
  - Largest Contentful Paint (LCP)
  - Cumulative Layout Shift (CLS)
  - First Input Delay (FID)

#### **Build Analysis**
```bash
# Analyze bundle size
npm run build

# Output includes:
# - Route sizes
# - First Load JS
# - Shared chunks
```

### 7.6 Git Integration

#### **Version Control**
- **Git** - Standard version control
- **Ignored files** (`.gitignore`):
  - `/node_modules`
  - `/.next`
  - `/out`
  - `.env.local`
  - `.vercel`

---

## 8. Blueprint for New Features

### 8.1 Adding a New Page

#### **Step-by-Step Guide**

1. **Create page file**
   ```bash
   # Location: app/new-feature/page.tsx
   ```

2. **Choose component type**
   - Server Component (default): Data fetching, SEO
   - Client Component: Interactivity, browser APIs

3. **Implement page**
   ```tsx
   // Server Component Example
   export default async function NewFeature() {
     // Optional: Fetch data
     const data = await fetch(...);
     
     return (
       <div className="p-8">
         <h1 className="text-3xl font-bold mb-6">New Feature</h1>
         {/* Content */}
       </div>
     );
   }
   ```

4. **Add to navigation** (if needed)
   ```tsx
   // app/layout.tsx
   <Link href="/new-feature">New Feature</Link>
   ```

5. **Add loading state** (optional)
   ```tsx
   // app/new-feature/loading.tsx
   export default function Loading() {
     return <div>Loading...</div>;
   }
   ```

6. **Add error boundary** (optional)
   ```tsx
   // app/new-feature/error.tsx
   "use client";
   export default function Error({ error, reset }) {
     return <div>Error: {error.message}</div>;
   }
   ```

### 8.2 Adding an API Endpoint

#### **Step-by-Step Guide**

1. **Create route file**
   ```bash
   # Location: app/api/resource/route.ts
   ```

2. **Implement HTTP methods**
   ```typescript
   import { NextResponse } from "next/server";

   // GET /api/resource
   export async function GET(request: Request) {
     try {
       const data = await fetchData();
       return NextResponse.json(data);
     } catch (error) {
       return NextResponse.json(
         { error: "Failed to fetch" },
         { status: 500 }
       );
     }
   }

   // POST /api/resource
   export async function POST(request: Request) {
     try {
       const body = await request.json();
       const result = await processData(body);
       return NextResponse.json(result, { status: 201 });
     } catch (error) {
       return NextResponse.json(
         { error: "Failed to create" },
         { status: 400 }
       );
     }
   }
   ```

3. **Add authentication** (if needed)
   ```typescript
   import { getSession } from "@/lib/auth";

   export async function POST(request: Request) {
     const session = await getSession();
     if (!session) {
       return NextResponse.json(
         { error: "Unauthorized" },
         { status: 401 }
       );
     }
     // Process request
   }
   ```

4. **Test endpoint**
   - Browser: `http://localhost:3000/api/resource`
   - Or use API client (Postman, Thunder Client, etc.)

### 8.3 Adding Authentication to a Route

#### **Method 1: Server Component Check**

```tsx
// app/protected-page/page.tsx
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function ProtectedPage() {
  const session = await getSession();
  
  if (!session) {
    redirect("/login");
  }
  
  return <div>Protected content for {session.user.name}</div>;
}
```

#### **Method 2: Middleware Protection**

```typescript
// middleware.ts
export const config = {
  matcher: [
    "/protected-page/:path*",
    "/dashboard/:path*",
  ],
};

export function middleware(request: NextRequest) {
  const session = request.cookies.get("session");
  
  if (!session) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  
  return NextResponse.next();
}
```

### 8.4 Adding a Dynamic Route

#### **Single Dynamic Segment**

```tsx
// app/posts/[id]/page.tsx
export default function Post({ params }: { params: { id: string } }) {
  return <h1>Post ID: {params.id}</h1>;
}

// Generates routes: /posts/1, /posts/2, /posts/abc, etc.
```

#### **Multiple Dynamic Segments**

```tsx
// app/blog/[category]/[slug]/page.tsx
export default function BlogPost({
  params
}: {
  params: { category: string; slug: string }
}) {
  return (
    <div>
      <h1>Category: {params.category}</h1>
      <h2>Post: {params.slug}</h2>
    </div>
  );
}

// Generates: /blog/tech/nextjs-guide, /blog/news/announcement, etc.
```

#### **Catch-All Route**

```tsx
// app/docs/[...slug]/page.tsx
export default function Docs({ params }: { params: { slug: string[] } }) {
  return <h1>Docs: {params.slug.join("/")}</h1>;
}

// Matches: /docs/a, /docs/a/b, /docs/a/b/c, etc.
```

### 8.5 Adding a Shared Component

#### **Create Component File**

```tsx
// components/Button.tsx (create components/ directory)
type ButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary";
};

export default function Button({
  children,
  onClick,
  variant = "primary"
}: ButtonProps) {
  const baseClasses = "px-4 py-2 rounded font-semibold";
  const variantClasses = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300",
  };
  
  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${variantClasses[variant]}`}
    >
      {children}
    </button>
  );
}
```

#### **Use Component**

```tsx
// app/some-page/page.tsx
import Button from "@/components/Button";

export default function Page() {
  return (
    <div>
      <Button variant="primary">Click Me</Button>
      <Button variant="secondary">Cancel</Button>
    </div>
  );
}
```

### 8.6 Implementation Checklist

#### **New Feature Checklist**

- [ ] Determine if Server or Client Component
- [ ] Create page file in appropriate location
- [ ] Add TypeScript types for props and data
- [ ] Implement data fetching (if needed)
- [ ] Add loading state (loading.tsx)
- [ ] Add error boundary (error.tsx)
- [ ] Style with Tailwind CSS
- [ ] Add to navigation (if user-facing)
- [ ] Test on development server
- [ ] Check responsive design
- [ ] Verify TypeScript types
- [ ] Run ESLint
- [ ] Test build (`npm run build`)

#### **API Route Checklist**

- [ ] Create route.ts file
- [ ] Implement HTTP methods
- [ ] Add request validation
- [ ] Add error handling
- [ ] Add authentication (if needed)
- [ ] Type request/response
- [ ] Test with different payloads
- [ ] Handle edge cases
- [ ] Document endpoint (comments)

---

## 9. Technology Decision Context

### 9.1 Framework Selection

#### **Why Next.js 14?**
- **Full-stack capability**: Frontend + Backend in one framework
- **Performance**: Built-in optimizations (image, font, code splitting)
- **SEO**: Server-side rendering out of the box
- **Developer experience**: File-based routing, fast refresh
- **Ecosystem**: Large community, extensive documentation

#### **Why App Router over Pages Router?**
- **Modern approach**: Latest Next.js architecture
- **Server Components**: Better performance, smaller bundles
- **Simplified data fetching**: No getServerSideProps/getStaticProps
- **Better layouts**: Nested layouts, shared UI patterns
- **Future-proof**: Next.js 13+ direction

### 9.2 Styling Decision

#### **Why Tailwind CSS?**
- **Rapid development**: Pre-built utility classes
- **Consistency**: Design system in utility classes
- **Performance**: Automatic purging of unused styles
- **Responsive**: Mobile-first responsive utilities
- **Customization**: Easy theme extension
- **No naming conflicts**: Utility-based, no CSS class naming

#### **Alternative Considered**: CSS-in-JS (styled-components)
- **Rejected because**: Extra runtime overhead, bundle size increase
- **Tailwind advantage**: Zero runtime, build-time processing

### 9.3 TypeScript Adoption

#### **Why TypeScript?**
- **Type safety**: Catch errors at compile time
- **Better DX**: IDE autocomplete, IntelliSense
- **Refactoring**: Safe code changes
- **Documentation**: Types as documentation
- **Team collaboration**: Clear contracts between components

#### **Configuration Choices**
- **Strict mode**: Maximum type safety
- **Path aliases**: Clean imports with `@/*`
- **JSX**: Preserve (Next.js handles transformation)

### 9.4 Authentication Approach

#### **Current: Mock Authentication**
- **Purpose**: Demonstration and prototype
- **Implementation**: Cookie-based sessions
- **Location**: `lib/auth.ts`

#### **Production Recommendation**
Replace mock auth with:
- **NextAuth.js** - Most popular, flexible
- **Clerk** - Full-featured, easy setup
- **Auth0** - Enterprise-grade
- **Supabase Auth** - If using Supabase backend

#### **Why Mock for Now?**
- **Simplicity**: Focus on architecture, not auth complexity
- **Flexibility**: Easy to swap implementation
- **Learning**: Understand auth flow without external dependencies

### 9.5 State Management Strategy

#### **Current Approach: Minimal State**
- **Server Components**: No state (data fetching)
- **Client Components**: Local useState
- **No global state library** (Redux, Zustand, etc.)

#### **When to Add Global State?**
Add when:
- Multiple components need shared state
- Complex state logic across pages
- Client-side data caching needed

#### **Recommended Libraries** (when needed):
1. **Zustand** - Lightweight, simple API
2. **Redux Toolkit** - Complex state, time-travel debugging
3. **React Context** - Simple global state

### 9.6 Data Fetching Strategy

#### **Why Server Components for Data Fetching?**
- **Performance**: No client-side fetching, faster initial load
- **SEO**: Data available for crawlers
- **Security**: API keys stay on server
- **Simplicity**: Direct fetch, no loading states needed

#### **When to Use Client-Side Fetching?**
- User-triggered actions (search, filters)
- Real-time updates
- After initial page load

### 9.7 Deployment Considerations

#### **Recommended Platform: Vercel**
- **Native Next.js support**: Created by Vercel
- **Zero config**: Deploy from Git
- **Edge functions**: Global performance
- **Preview deployments**: PR previews

#### **Alternative Platforms**
- **Netlify**: Similar to Vercel
- **AWS Amplify**: AWS integration
- **Docker** + **Any cloud**: Full control

### 9.8 Future Technology Roadmap

#### **Short-term Additions** (Next 1-3 months)
- [ ] Real authentication (NextAuth.js)
- [ ] Database integration (Prisma + PostgreSQL)
- [ ] Form validation (React Hook Form + Zod)
- [ ] Unit tests (Jest + React Testing Library)
- [ ] E2E tests (Playwright)

#### **Medium-term Enhancements** (3-6 months)
- [ ] State management (if needed)
- [ ] Component library extraction
- [ ] API documentation (Swagger/OpenAPI)
- [ ] Performance monitoring (Vercel Analytics)
- [ ] Error tracking (Sentry)

#### **Long-term Considerations** (6+ months)
- [ ] Microservices architecture
- [ ] GraphQL API (if needed)
- [ ] Real-time features (WebSockets/SSE)
- [ ] Mobile app (React Native)
- [ ] Internationalization (i18n)

### 9.9 Constraints & Boundaries

#### **Technical Constraints**
- **Node.js version**: 18.17.1+ (upgrade to 20+ recommended)
- **Browser support**: Modern browsers (ES2017+)
- **Bundle size**: Keep under 300KB first load JS

#### **Architecture Boundaries**
- **Separation**: Pages, API routes, utilities clearly separated
- **No business logic in pages**: Extract to utilities/services
- **API routes for backend**: No direct DB access from pages

#### **Security Considerations**
- **Environment variables**: Never expose secrets to client
- **Authentication**: Always server-side validation
- **Input validation**: Validate all user inputs
- **HTTPS**: Required in production

---

## 10. Appendix

### 10.1 File & Folder Reference

#### **Configuration Files**
- `package.json` - Dependencies and scripts
- `tsconfig.json` - TypeScript configuration
- `next.config.mjs` - Next.js configuration
- `postcss.config.mjs` - PostCSS/Tailwind configuration
- `eslint.config.mjs` - ESLint rules
- `.env.local` - Environment variables (not in Git)
- `.gitignore` - Git exclusions

#### **Special Next.js Files**
- `app/layout.tsx` - Root layout
- `app/page.tsx` - Home page
- `app/globals.css` - Global styles
- `middleware.ts` - Request middleware
- `next-env.d.ts` - Next.js TypeScript declarations

### 10.2 Common Commands

```bash
# Development
npm run dev              # Start dev server
npm run build            # Production build
npm run start            # Start production server
npm run lint             # Run ESLint

# Package Management
npm install              # Install dependencies
npm install <package>    # Add new package
npm uninstall <package>  # Remove package

# Git Operations
git status               # Check changes
git add .                # Stage all changes
git commit -m "message"  # Commit changes
git push                 # Push to remote
```

### 10.3 Useful Resources

#### **Official Documentation**
- Next.js: https://nextjs.org/docs
- React: https://react.dev
- TypeScript: https://www.typescriptlang.org/docs
- Tailwind CSS: https://tailwindcss.com/docs

#### **Learning Resources**
- Next.js Learn: https://nextjs.org/learn
- React Tutorial: https://react.dev/learn
- TypeScript Handbook: https://www.typescriptlang.org/docs/handbook

### 10.4 Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | Feb 5, 2026 | Initial comprehensive technology stack blueprint |

---

## Conclusion

This technology stack blueprint provides a comprehensive guide to the Next.js application architecture, implementation patterns, and development practices. It serves as a reference for:

- **Understanding** the current technology stack
- **Maintaining** code consistency across the project
- **Onboarding** new team members
- **Implementing** new features following established patterns
- **Making** informed technology decisions

### Key Takeaways

1. **Modern Stack**: Next.js 14 App Router with React 18, TypeScript, and Tailwind CSS
2. **Server-First**: Prefer Server Components for better performance and SEO
3. **Type Safety**: TypeScript strict mode for catching errors early
4. **Utility Styling**: Tailwind CSS for rapid, consistent UI development
5. **Clear Patterns**: Established conventions for components, APIs, and utilities
6. **Scalable Architecture**: File-based routing, clear separation of concerns
7. **Production Ready**: Configured for deployment with performance optimizations

### Next Steps

1. Review this blueprint with the development team
2. Implement recommended short-term additions
3. Keep blueprint updated as technology evolves
4. Use as reference for code reviews and architectural decisions

---

**Document Maintained By:** Development Team  
**Last Updated:** February 5, 2026  
**Next Review:** May 5, 2026 (Quarterly)

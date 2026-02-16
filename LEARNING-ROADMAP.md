# NextGen-NextJs Learning Roadmap — All Levels

A hands-on roadmap to learn every technology used in the NextGen-NextJs project. Each level builds on the previous one. Two projects total: **Task Tracker** (Levels 1-2) and **Product Store** (Levels 3-5).

---

## Quick Reference

| Level | Project | Key Concepts | Free API |
|-------|---------|-------------|----------|
| 1 | Task Tracker v1 | React, TypeScript, useState, useEffect, props, callbacks | None (local state) |
| 2 | Task Tracker v2 | Tailwind CSS, Radix UI, reusable components | None (local state) |
| 3 | Product Store v1 | Axios, React Query, Zustand, Context, custom hooks | dummyjson.com |
| 4 | Product Store v2 | NextAuth, protected routes, JWT, Axios interceptors | dummyjson.com/auth |
| 5 | Product Store v3 | Socket.io, permissions, react-hook-form, error boundaries | Local socket server |

---

## Progress

- [x] Level 1 — Task Tracker v1 (COMPLETED)
- [ ] Level 2 — Task Tracker v2
- [ ] Level 3 — Product Store v1
- [ ] Level 4 — Product Store v2
- [ ] Level 5 — Product Store v3

---

---

# LEVEL 1 — Task Tracker v1 (React + TypeScript Basics) ✅ COMPLETED

## What Was Built

A fully functional task list with add, inline edit, toggle complete, delete, filter (All/Active/Completed), clear completed, and localStorage persistence.

## Project Structure

```
src/
├── types/
│   └── Task.ts              ← TypeScript interface
├── components/
│   ├── AddTaskForm.tsx       ← Form: controlled input, form submission
│   ├── FilterButtons.tsx     ← Filter: derived state, conditional className
│   ├── TaskItem.tsx          ← Single task: inline editing, local state
│   └── TaskList.tsx          ← List: .map() rendering, prop forwarding
├── App.tsx                   ← Brain: all state, all actions, data flow hub
├── App.css                   ← Component styles
├── index.css                 ← Global/base styles
└── main.tsx                  ← Entry point
```

## Component Tree

```
main.tsx
  └── App                         ← owns tasks[], filter
        ├── AddTaskForm            ← receives onAdd
        ├── FilterButtons          ← receives current, onChange
        └── TaskList               ← receives filteredTasks, onToggle, onDelete, onEdit
              ├── TaskItem         ← receives single task + callbacks
              └── ...
```

## Concepts Practiced

### 1. TypeScript Interface

```ts
// src/types/Task.ts
export interface Task {
  id: number;
  title: string;
  completed: boolean;
}
```

Defines the exact shape of a task object. TypeScript will catch errors at compile time if you use a wrong property or type.

### 2. useState — State Management

```ts
// App.tsx — state with lazy initializer (loads from localStorage)
const [tasks, setTasks] = useState<Task[]>(() => {
  const saved = localStorage.getItem("tasks");
  return saved ? JSON.parse(saved) : [];
});

const [filter, setFilter] = useState<Filter>("all");
```

- `useState<Task[]>` — generic tells TypeScript the state type
- Arrow function inside useState = **lazy initializer** — runs once, not every render
- `setTasks` always creates new arrays, never mutates

### 3. useEffect — Side Effects

```ts
// App.tsx — save to localStorage whenever tasks change
useEffect(() => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}, [tasks]);
```

- `[tasks]` = dependency array (watch list) — effect runs only when tasks changes
- Empty `[]` = run once on mount only
- No array = run after every render

### 4. Props — Data Down, Actions Up

```
DATA flows DOWN (parent → child via props):
  App passes tasks → TaskList → TaskItem → renders on screen

ACTIONS flow UP (child → parent via callback props):
  User clicks Delete → TaskItem calls onDelete(id) → App's deleteTask runs → setTasks
```

### 5. Immutable State Updates

```ts
// ADD — spread creates new array
setTasks((prev) => [newTask, ...prev]);

// TOGGLE — map creates new array with one object changed
setTasks((prev) => prev.map((t) => t.id === id ? { ...t, completed: !t.completed } : t));

// DELETE — filter creates new array without the item
setTasks((prev) => prev.filter((t) => t.id !== id));
```

React only re-renders when it sees a NEW reference. Mutation (`push`, `splice`) doesn't trigger re-renders.

### 6. Derived State

```ts
const filteredTasks = tasks.filter((task) => { ... }); // computed, NOT useState
const completedCount = tasks.filter((t) => t.completed).length;
```

Rule: If you can calculate it from existing state, don't store it. Compute it during render.

### 7. Other Concepts

- **Conditional rendering** — `&&` operator, ternary `? :`, conditional className
- **List rendering** — `.map()` with `key={task.id}` for efficient updates
- **Controlled inputs** — `value` + `onChange` pattern, form `onSubmit` with `e.preventDefault()`
- **Local vs shared state** — `isEditing` lives in TaskItem (local), `tasks` lives in App (shared)
- **localStorage** — load with lazy initializer, save with useEffect

## Data Flow Diagram

```
┌─────────────────────────────────────────────────────┐
│                    App (Brain)                       │
│                                                     │
│  STATE:  tasks[], filter                            │
│  DERIVED: filteredTasks, completedCount              │
│  ACTIONS: addTask, toggleTask, deleteTask, editTask  │
│  EFFECT: useEffect → localStorage.setItem(tasks)     │
│                                                     │
│    ┌──────────────┐                                 │
│    │ AddTaskForm   │ ← onAdd                        │
│    ├──────────────┤                                 │
│    │ FilterButtons │ ← current, onChange             │
│    ├──────────────┤                                 │
│    │ TaskList      │ ← filteredTasks, callbacks      │
│    │  └─ TaskItem  │ ← single task + callbacks       │
│    └──────────────┘                                 │
└─────────────────────────────────────────────────────┘
```

---

---

# LEVEL 2 — Task Tracker v2 (Tailwind CSS + Radix UI)

## Goal

Restyle the Task Tracker with Tailwind (no CSS files) and add Radix UI components. This mirrors how NextGen-NextJs styles everything.

## What You'll Practice

- **Tailwind CSS v4** — utility classes (`flex`, `gap-4`, `rounded-lg`, `bg-white`, `shadow`, `p-4`)
- **Radix UI Dialog** — modal for adding tasks
- **Radix UI DropdownMenu** — action menu per task (edit, delete)
- **Reusable UI components** — `components/ui/Button.tsx`, `components/ui/Dialog.tsx`
- **No CSS files** — delete App.css, all styling via Tailwind

## Setup

```bash
# Install Tailwind CSS v4
npm install tailwindcss @tailwindcss/vite

# Install Radix UI
npm install @radix-ui/react-dialog @radix-ui/react-dropdown-menu

# Install icons (same as NextGen)
npm install lucide-react
```

### Configure Tailwind (Vite)

```ts
// vite.config.ts
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
```

```css
/* src/index.css — replace everything with just this */
@import "tailwindcss";
```

## Project Structure (changes from Level 1)

```
src/
├── components/
│   ├── ui/                    ← NEW: reusable styled components
│   │   ├── Button.tsx         ← Styled button with variants
│   │   ├── Dialog.tsx         ← Radix Dialog wrapper
│   │   └── DropdownMenu.tsx   ← Radix DropdownMenu wrapper
│   ├── AddTaskDialog.tsx      ← CHANGED: form inside a Dialog modal
│   ├── FilterButtons.tsx      ← CHANGED: styled with Tailwind
│   ├── TaskItem.tsx           ← CHANGED: dropdown menu for actions
│   └── TaskList.tsx           ← CHANGED: styled with Tailwind
├── App.tsx                    ← CHANGED: Tailwind classes, no CSS import
├── App.css                    ← DELETED
└── index.css                  ← CHANGED: just "@import tailwindcss"
```

## Key Concepts

### 1. Tailwind Utility Classes

```tsx
// BEFORE (CSS file)
<div className="app">
<li className="task-item">

// AFTER (Tailwind — no CSS file needed)
<div className="max-w-xl mx-auto p-4">
<li className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200 hover:border-gray-300 transition-colors">
```

Common patterns:
- Layout: `flex`, `items-center`, `justify-between`, `gap-4`
- Spacing: `p-4` (padding), `m-2` (margin), `space-y-2` (gap between children)
- Colors: `bg-white`, `text-gray-700`, `border-gray-200`
- Shape: `rounded-lg`, `shadow-sm`
- State: `hover:bg-gray-100`, `focus:ring-2`, `disabled:opacity-50`

### 2. Radix UI Dialog (for Add Task)

```tsx
// components/ui/Dialog.tsx — reusable wrapper around Radix primitives
import * as DialogPrimitive from "@radix-ui/react-dialog";

export function Dialog({ children, ...props }) {
  return <DialogPrimitive.Root {...props}>{children}</DialogPrimitive.Root>;
}

export function DialogContent({ children, ...props }) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="fixed inset-0 bg-black/50" />
      <DialogPrimitive.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-lg p-6 shadow-lg w-full max-w-md">
        {children}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}
```

```tsx
// AddTaskDialog.tsx — uses the Dialog wrapper
import { Dialog, DialogContent } from "./ui/Dialog";

function AddTaskDialog({ onAdd }) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogPrimitive.Trigger asChild>
        <Button>Add Task</Button>
      </DialogPrimitive.Trigger>
      <DialogContent>
        <form onSubmit={handleSubmit}>
          <input className="w-full border rounded-lg p-2" ... />
          <Button type="submit">Save</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
```

### 3. Radix UI DropdownMenu (for Task Actions)

```tsx
// TaskItem.tsx — replace separate Edit/Delete buttons with a dropdown
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { MoreHorizontal, Pencil, Trash2 } from "lucide-react";

<DropdownMenu.Root>
  <DropdownMenu.Trigger asChild>
    <button className="p-1 rounded hover:bg-gray-100">
      <MoreHorizontal size={16} />
    </button>
  </DropdownMenu.Trigger>
  <DropdownMenu.Content className="bg-white rounded-lg shadow-lg border p-1 min-w-[120px]">
    <DropdownMenu.Item className="flex items-center gap-2 px-2 py-1.5 rounded hover:bg-gray-100 cursor-pointer"
      onClick={() => setIsEditing(true)}>
      <Pencil size={14} /> Edit
    </DropdownMenu.Item>
    <DropdownMenu.Item className="flex items-center gap-2 px-2 py-1.5 rounded hover:bg-red-50 text-red-600 cursor-pointer"
      onClick={() => onDelete(task.id)}>
      <Trash2 size={14} /> Delete
    </DropdownMenu.Item>
  </DropdownMenu.Content>
</DropdownMenu.Root>
```

### 4. Reusable Button Component

```tsx
// components/ui/Button.tsx — mirrors components/ui/ pattern in NextGen
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "danger";
}

function Button({ variant = "primary", className = "", children, ...props }: ButtonProps) {
  const base = "px-3 py-1.5 rounded-lg text-sm font-medium transition-colors";
  const variants = {
    primary: "bg-indigo-500 text-white hover:bg-indigo-600",
    outline: "border border-gray-300 hover:bg-gray-100",
    danger: "border border-red-400 text-red-500 hover:bg-red-500 hover:text-white",
  };

  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
```

## How This Maps to NextGen

| Task Tracker v2 | NextGen-NextJs |
|-----------------|---------------|
| `components/ui/Button.tsx` | `components/ui/button.tsx` |
| `components/ui/Dialog.tsx` | `components/ui/dialog.tsx` |
| Radix primitives + Tailwind | Same pattern everywhere |
| `lucide-react` icons | `lucide-react` + `@tabler/icons` |
| Utility classes for all styling | `app/globals.css` + Tailwind v4 |

---

---

# LEVEL 3 — Product Store v1 (Data Fetching — THE BIG ONE)

## Goal

Build a product catalog that fetches from a real API. This is the **most important level** because it mirrors the exact data flow pattern used everywhere in NextGen:

```
apiRoutes.ts (URL) → apiClient.ts (Axios) → custom hook (React Query) → Component
```

## What You'll Practice

- **Axios** instance with interceptors (mirror `lib/apiClient.ts`)
- **Centralized API routes** (mirror `utils/apiRoutes.ts`)
- **React Query v5** — `useQuery`, `useMutation`, `queryKey`, cache invalidation
- **Zustand** store for filter/search state
- **React Context** for shared data (categories)
- **Custom hooks** — the exact pattern used in NextGen's 60+ hooks

## Setup

```bash
npx create-next-app@latest product-store --typescript --app --tailwind
cd product-store
npm install axios @tanstack/react-query zustand
```

## Project Structure

```
app/
├── layout.tsx                ← wraps everything in QueryProvider
├── page.tsx                  ← main page: ProductList + FilterSidebar
├── providers/
│   └── QueryProvider.tsx     ← React Query provider (mirrors NextGen)
lib/
│   └── apiClient.ts          ← Axios instance (mirrors NextGen's apiClient.ts)
utils/
│   └── apiRoutes.ts          ← All API URLs centralized
hooks/
│   ├── useProductsQuery.ts   ← React Query hook for products
│   └── useCategoriesQuery.ts ← React Query hook for categories
stores/
│   └── filterStore.ts        ← Zustand store for search + category filter
contexts/
│   └── AppContext.tsx         ← Shared categories data via Context
components/
│   ├── ProductCard.tsx        ← Single product display
│   ├── ProductList.tsx        ← Grid of ProductCards
│   ├── FilterSidebar.tsx      ← Category filter + search
│   └── SearchBar.tsx          ← Search input
```

## Key Concepts

### 1. Axios Client (mirrors lib/apiClient.ts)

```ts
// lib/apiClient.ts
import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://dummyjson.com",
  headers: { "Content-Type": "application/json" },
});

// Request interceptor — runs before every request
// (In Level 4, you'll add the auth token here)
axiosInstance.interceptors.request.use((config) => {
  console.log(`[API] ${config.method?.toUpperCase()} ${config.url}`);
  return config;
});

// Response interceptor — handles errors globally
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("[API Error]", error.response?.status, error.message);
    return Promise.reject(error);
  }
);

class APIClient<T> {
  endpoint: string;

  constructor(endpoint: string) {
    this.endpoint = endpoint;
  }

  getAll = async (params?: Record<string, string>) => {
    const res = await axiosInstance.get<T>(this.endpoint, { params });
    return res.data;
  };

  get = async (id: number) => {
    const res = await axiosInstance.get<T>(`${this.endpoint}/${id}`);
    return res.data;
  };
}

export default APIClient;
```

### 2. Centralized API Routes (mirrors utils/apiRoutes.ts)

```ts
// utils/apiRoutes.ts
const API_ROUTES = {
  PRODUCTS: {
    LIST: "/products",
    SEARCH: "/products/search",
    SINGLE: "/products",         // + /{id}
    CATEGORIES: "/products/categories",
    BY_CATEGORY: "/products/category", // + /{category}
  },
};

export default API_ROUTES;
```

### 3. React Query Provider (mirrors providers/QueryProvider.tsx)

```tsx
// providers/QueryProvider.tsx
"use client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";

export default function QueryProvider({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () => new QueryClient({
      defaultOptions: {
        queries: {
          staleTime: 5 * 60 * 1000,  // data is "fresh" for 5 minutes
          retry: 1,
        },
      },
    })
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}
```

```tsx
// app/layout.tsx — wrap the entire app
import QueryProvider from "./providers/QueryProvider";

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
```

### 4. React Query Custom Hook (mirrors hooks/useTicketsQuery.ts)

```ts
// hooks/useProductsQuery.ts
import { useQuery } from "@tanstack/react-query";
import APIClient from "@/lib/apiClient";
import API_ROUTES from "@/utils/apiRoutes";

interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

const client = new APIClient<ProductsResponse>(API_ROUTES.PRODUCTS.SEARCH);

export const useProductsQuery = (search: string, category: string) => {
  return useQuery({
    // queryKey — React Query uses this to cache and deduplicate
    // When search or category changes, it refetches automatically
    queryKey: ["products", search, category],

    // queryFn — the actual fetch function
    queryFn: () => client.getAll({ q: search }),

    // Only fetch when we have something to search for, or show all
    enabled: true,
  });
};
```

**How React Query works:**
```
Component renders → useQuery("products", "laptop")
  ├── Cache HIT?  → return cached data instantly (no loading)
  └── Cache MISS? → call queryFn → show loading → return data → cache it

User changes search to "phone" → useQuery("products", "phone")
  └── Different queryKey → cache MISS → fetch again
```

### 5. Zustand Store (mirrors stores/ticketFiltersStore.ts)

```ts
// stores/filterStore.ts
import { create } from "zustand";

interface FilterState {
  search: string;
  category: string;
  setSearch: (search: string) => void;
  setCategory: (category: string) => void;
  reset: () => void;
}

export const useFilterStore = create<FilterState>((set) => ({
  search: "",
  category: "",
  setSearch: (search) => set({ search }),
  setCategory: (category) => set({ category }),
  reset: () => set({ search: "", category: "" }),
}));
```

**Usage in any component — no prop drilling:**
```tsx
// SearchBar.tsx — reads and writes search
const search = useFilterStore((state) => state.search);
const setSearch = useFilterStore((state) => state.setSearch);

// FilterSidebar.tsx — reads and writes category
const category = useFilterStore((state) => state.category);
const setCategory = useFilterStore((state) => state.setCategory);

// ProductList.tsx — reads both to fetch data
const search = useFilterStore((state) => state.search);
const category = useFilterStore((state) => state.category);
const { data, isLoading, error } = useProductsQuery(search, category);
```

### 6. React Context (mirrors contexts/ApiContext.tsx)

```tsx
// contexts/AppContext.tsx — share categories list across components
"use client";
import { createContext, useContext } from "react";
import { useCategoriesQuery } from "@/hooks/useCategoriesQuery";

interface AppContextType {
  categories: string[];
  isLoading: boolean;
}

const AppContext = createContext<AppContextType>({ categories: [], isLoading: true });

export function AppProvider({ children }: { children: React.ReactNode }) {
  const { data: categories = [], isLoading } = useCategoriesQuery();

  return (
    <AppContext.Provider value={{ categories, isLoading }}>
      {children}
    </AppContext.Provider>
  );
}

export const useAppContext = () => useContext(AppContext);
```

### The Complete Data Flow

```
User types "laptop" in SearchBar
       │
       ▼
Zustand store: setSearch("laptop")     ← any component can read this
       │
       ▼
ProductList reads: search = "laptop"
       │
       ▼
useProductsQuery("laptop", "")          ← custom hook
       │
       ▼
queryKey: ["products", "laptop", ""]    ← React Query checks cache
       │
       ▼ (cache miss)
APIClient.getAll({ q: "laptop" })       ← Axios sends request
       │
       ▼
GET https://dummyjson.com/products/search?q=laptop
       │
       ▼
Response → cached by React Query → returned to component
       │
       ▼
ProductList renders ProductCards with the data
```

**This is the exact same flow as NextGen:**
```
NextGen:  apiRoutes.ts → apiClient.ts → useTicketsQuery.ts → TicketList
Level 3:  apiRoutes.ts → apiClient.ts → useProductsQuery.ts → ProductList
```

### Free API: dummyjson.com

```
GET /products              — all products
GET /products/search?q=    — search
GET /products/categories   — list of categories
GET /products/category/laptops — products by category
```

## How This Maps to NextGen

| Product Store v1 | NextGen-NextJs |
|-----------------|---------------|
| `lib/apiClient.ts` | `lib/apiClient.ts` |
| `utils/apiRoutes.ts` | `utils/apiRoutes.ts` |
| `hooks/useProductsQuery.ts` | `hooks/useTicketsQuery.ts` |
| `stores/filterStore.ts` | `stores/ticketFiltersStore.ts` |
| `contexts/AppContext.tsx` | `contexts/ApiContext.tsx` |
| `providers/QueryProvider.tsx` | `providers/QueryProvider.tsx` |

---

---

# LEVEL 4 — Product Store v2 (Authentication with NextAuth)

## Goal

Add login/logout to the Product Store using NextAuth. This mirrors how NextGen handles authentication in `lib/auth.ts` and `app/dashboard/layout.tsx`.

## What You'll Practice

- **NextAuth Credentials Provider** (email + password login)
- **JWT sessions** — how tokens work
- **`getServerSession()`** in server components (server-side auth check)
- **`useSession()`** in client components (client-side auth check)
- **Protected layout** — redirect to login if not authenticated
- **Axios interceptor** — attach auth token to every API request

## Setup

```bash
npm install next-auth
```

## Project Structure (additions to Level 3)

```
app/
├── auth/
│   └── login/
│       └── page.tsx          ← Login page with email/password form
├── dashboard/
│   ├── layout.tsx            ← PROTECTED: checks session, redirects if not logged in
│   └── page.tsx              ← Products page (moved here, behind auth)
├── api/
│   └── auth/
│       └── [...nextauth]/
│           └── route.ts      ← NextAuth API route handler
lib/
├── auth.ts                   ← NextAuth configuration (Credentials Provider)
├── apiClient.ts              ← UPDATED: adds auth token to requests
```

## Key Concepts

### 1. NextAuth Configuration (mirrors lib/auth.ts)

```ts
// lib/auth.ts
import { AuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions: AuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        // Call the real API to verify login
        const res = await fetch("https://dummyjson.com/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            username: credentials?.username,
            password: credentials?.password,
          }),
        });

        const user = await res.json();

        if (res.ok && user) {
          // Return user object — this becomes the session
          return {
            id: user.id,
            name: `${user.firstName} ${user.lastName}`,
            email: user.email,
            accessToken: user.accessToken,
          };
        }
        return null; // login failed
      },
    }),
  ],

  // Store the accessToken in the JWT
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.accessToken = user.accessToken;
      }
      return token;
    },
    async session({ session, token }) {
      session.accessToken = token.accessToken;
      return session;
    },
  },

  pages: {
    signIn: "/auth/login", // custom login page
  },
};
```

### 2. API Route Handler

```ts
// app/api/auth/[...nextauth]/route.ts
import NextAuth from "next-auth";
import { authOptions } from "@/lib/auth";

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
```

### 3. Protected Layout (mirrors app/dashboard/layout.tsx)

```tsx
// app/dashboard/layout.tsx — SERVER component
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";

export default async function DashboardLayout({ children }) {
  const session = await getServerSession(authOptions);

  // Not logged in? Redirect to login page
  if (!session) {
    redirect("/auth/login");
  }

  return (
    <div>
      <header>Welcome, {session.user?.name}</header>
      {children}
    </div>
  );
}
```

### 4. Login Page

```tsx
// app/auth/login/page.tsx — CLIENT component
"use client";
import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = await signIn("credentials", {
      username,
      password,
      redirect: false,
    });

    if (result?.error) {
      setError("Invalid credentials");
    } else {
      router.push("/dashboard");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Username" />
      <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" />
      {error && <p className="text-red-500">{error}</p>}
      <button type="submit">Login</button>
    </form>
  );
}
```

### 5. useSession in Client Components

```tsx
// components/UserMenu.tsx
"use client";
import { useSession, signOut } from "next-auth/react";

export default function UserMenu() {
  const { data: session, status } = useSession();

  if (status === "loading") return <p>Loading...</p>;
  if (!session) return null;

  return (
    <div>
      <span>{session.user?.name}</span>
      <button onClick={() => signOut()}>Logout</button>
    </div>
  );
}
```

### 6. Axios Interceptor with Auth Token (mirrors apiClient.ts)

```ts
// lib/apiClient.ts — UPDATED to include auth token
import { getSession } from "next-auth/react";

axiosInstance.interceptors.request.use(async (config) => {
  const session = await getSession();
  if (session?.accessToken) {
    config.headers.Authorization = `Bearer ${session.accessToken}`;
  }
  return config;
});
```

**This is the key pattern from NextGen's apiClient.ts** — every API request automatically includes the auth token. Components never have to think about authentication.

### Free API for Auth

```
POST https://dummyjson.com/auth/login
Body: { "username": "emilys", "password": "emilyspass" }
Returns: { id, firstName, lastName, email, accessToken, ... }
```

## Auth Flow Diagram

```
User visits /dashboard
       │
       ▼
Server: getServerSession() — checks JWT cookie
       │
       ├── No session → redirect("/auth/login")
       │                        │
       │                        ▼
       │               User submits login form
       │                        │
       │                        ▼
       │               signIn("credentials", { username, password })
       │                        │
       │                        ▼
       │               NextAuth calls authorize() → dummyjson.com/auth/login
       │                        │
       │                        ▼
       │               Sets JWT cookie with accessToken
       │                        │
       │                        ▼
       │               router.push("/dashboard")
       │
       ├── Has session → render page
       │
       ▼
Components use useSession() to show user info
Axios interceptor reads session.accessToken for API calls
```

---

---

# LEVEL 5 — Product Store v3 (Real-Time + Advanced)

## Goal

Add real-time notifications, a permission system, form handling, and error boundaries. This covers the remaining advanced patterns in NextGen.

## What You'll Practice

- **Socket.io** — real-time WebSocket connection (mirrors `SocketContext.tsx`)
- **Permissions hook** — role-based access control (mirrors `usePermissions.ts`)
- **react-hook-form** — form handling with validation
- **Error boundaries** — graceful error handling
- **Toast notifications** — real-time feedback

## Setup

```bash
npm install socket.io-client react-hook-form react-hot-toast
```

## Project Structure (additions to Level 4)

```
contexts/
│   └── SocketContext.tsx      ← WebSocket connection (mirrors NextGen)
hooks/
│   ├── usePermissions.ts     ← Role-based access (mirrors NextGen)
│   └── useSocketRefresh.ts   ← Auto-refresh on socket events
components/
│   ├── AddProductForm.tsx    ← react-hook-form with validation
│   └── ErrorBoundary.tsx     ← Catches render errors gracefully
```

## Key Concepts

### 1. Socket.io Context (mirrors contexts/SocketContext.tsx)

```tsx
// contexts/SocketContext.tsx
"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { io, Socket } from "socket.io-client";
import { useSession } from "next-auth/react";
import toast from "react-hot-toast";

const SocketContext = createContext<Socket | null>(null);

export function SocketProvider({ children }: { children: React.ReactNode }) {
  const { data: session } = useSession();
  const [socket, setSocket] = useState<Socket | null>(null);

  useEffect(() => {
    if (!session) return;

    // Connect when user is logged in
    const newSocket = io("http://localhost:3001", {
      auth: { token: session.accessToken },
    });

    newSocket.on("connect", () => {
      console.log("Socket connected");
    });

    // Listen for real-time events
    newSocket.on("product:created", (data) => {
      toast.success(`New product added: ${data.title}`);
    });

    newSocket.on("product:updated", (data) => {
      toast(`Product updated: ${data.title}`);
    });

    setSocket(newSocket);

    // Cleanup on unmount
    return () => {
      newSocket.disconnect();
    };
  }, [session]);

  return (
    <SocketContext.Provider value={socket}>
      {children}
    </SocketContext.Provider>
  );
}

export const useSocket = () => useContext(SocketContext);
```

### 2. Auto-Refresh on Socket Events (mirrors hooks/useSocketApiRefresh.ts)

```ts
// hooks/useSocketRefresh.ts
import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useSocket } from "@/contexts/SocketContext";

export function useSocketRefresh(event: string, queryKey: string[]) {
  const socket = useSocket();
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!socket) return;

    const handler = () => {
      // Invalidate React Query cache → triggers automatic refetch
      queryClient.invalidateQueries({ queryKey });
    };

    socket.on(event, handler);
    return () => { socket.off(event, handler); };
  }, [socket, event, queryKey, queryClient]);
}

// Usage in a component:
// useSocketRefresh("product:created", ["products"]);
// When server emits "product:created", the products list auto-refreshes
```

### 3. Permissions Hook (mirrors hooks/usePermissions.ts)

```ts
// hooks/usePermissions.ts
import { useSession } from "next-auth/react";

interface Permissions {
  canView: boolean;
  canCreate: boolean;
  canEdit: boolean;
  canDelete: boolean;
  isAdmin: boolean;
}

export function usePermissions(): Permissions {
  const { data: session } = useSession();
  const role = (session?.user as any)?.role || "viewer";

  return {
    canView: true,
    canCreate: role === "admin" || role === "editor",
    canEdit: role === "admin" || role === "editor",
    canDelete: role === "admin",
    isAdmin: role === "admin",
  };
}
```

```tsx
// Usage in components — conditionally show UI based on permissions
function ProductActions({ product }) {
  const { canEdit, canDelete } = usePermissions();

  return (
    <div>
      {canEdit && <button>Edit</button>}
      {canDelete && <button>Delete</button>}
    </div>
  );
}
```

### 4. react-hook-form (mirrors form patterns in NextGen)

```tsx
// components/AddProductForm.tsx
"use client";
import { useForm } from "react-hook-form";

interface ProductFormData {
  title: string;
  price: number;
  description: string;
  category: string;
}

export default function AddProductForm({ onSubmit }) {
  const {
    register,      // connects input to form
    handleSubmit,   // wraps onSubmit with validation
    formState: { errors, isSubmitting },
    reset,          // clear form after submit
  } = useForm<ProductFormData>();

  const submitHandler = async (data: ProductFormData) => {
    await onSubmit(data);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(submitHandler)} className="space-y-4">
      <div>
        <input
          {...register("title", { required: "Title is required" })}
          placeholder="Product title"
          className="w-full border rounded-lg p-2"
        />
        {errors.title && <p className="text-red-500 text-sm">{errors.title.message}</p>}
      </div>

      <div>
        <input
          type="number"
          {...register("price", {
            required: "Price is required",
            min: { value: 0.01, message: "Price must be positive" },
          })}
          placeholder="Price"
          className="w-full border rounded-lg p-2"
        />
        {errors.price && <p className="text-red-500 text-sm">{errors.price.message}</p>}
      </div>

      <textarea
        {...register("description")}
        placeholder="Description"
        className="w-full border rounded-lg p-2"
      />

      <button type="submit" disabled={isSubmitting} className="bg-indigo-500 text-white px-4 py-2 rounded-lg">
        {isSubmitting ? "Saving..." : "Add Product"}
      </button>
    </form>
  );
}
```

**react-hook-form vs controlled inputs (Level 1):**
```
Level 1 (controlled):  useState for every input + manual validation
Level 5 (react-hook-form):  register() auto-handles everything + built-in validation
```

### 5. useMutation (Create/Update/Delete operations)

```ts
// hooks/useCreateProductMutation.ts
import { useMutation, useQueryClient } from "@tanstack/react-query";
import APIClient from "@/lib/apiClient";

const client = new APIClient<Product>("/products/add");

export function useCreateProductMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (newProduct: ProductFormData) =>
      client.create(newProduct),

    // After creating, refresh the products list
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
}
```

```
useQuery  = READ  (GET)   — automatic fetching, caching, refetching
useMutation = WRITE (POST/PUT/DELETE) — triggered manually, invalidates cache
```

### 6. Error Boundary

```tsx
// components/ErrorBoundary.tsx
import { Component, ReactNode } from "react";

interface Props { children: ReactNode; fallback?: ReactNode; }
interface State { hasError: boolean; }

class ErrorBoundary extends Component<Props, State> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.error("ErrorBoundary caught:", error);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || (
        <div className="p-8 text-center">
          <h2>Something went wrong</h2>
          <button onClick={() => this.setState({ hasError: false })}>Try again</button>
        </div>
      );
    }
    return this.props.children;
  }
}

// Usage:
// <ErrorBoundary>
//   <ProductList />    ← if this crashes, shows fallback instead of white screen
// </ErrorBoundary>
```

---

---

# Complete Architecture — How Everything Connects

After all 5 levels, your Product Store mirrors the NextGen architecture:

```
┌─────────────────────────────────────────────────────────┐
│                      Next.js App                         │
│                                                         │
│  Providers (wrap the entire app):                        │
│    ├── SessionProvider    (NextAuth — Level 4)           │
│    ├── QueryProvider      (React Query — Level 3)        │
│    ├── SocketProvider     (Socket.io — Level 5)          │
│    └── AppProvider        (Context — Level 3)            │
│                                                         │
│  Protected Layout:                                       │
│    └── getServerSession() → redirect if not logged in    │
│                                                         │
│  Page Component:                                         │
│    ├── useFilterStore()      ← Zustand (read filters)    │
│    ├── useProductsQuery()    ← React Query (fetch data)  │
│    ├── usePermissions()      ← Role check (show/hide UI) │
│    ├── useSocketRefresh()    ← Auto-refresh on events    │
│    └── renders components with data                      │
│                                                         │
│  Data Flow:                                             │
│    apiRoutes → apiClient (+ auth token) → hook → UI     │
└─────────────────────────────────────────────────────────┘
```

## Mapping to NextGen-NextJs

| Your Practice Project | NextGen Equivalent |
|----------------------|-------------------|
| `lib/apiClient.ts` | `lib/apiClient.ts` |
| `utils/apiRoutes.ts` | `utils/apiRoutes.ts` |
| `hooks/useProductsQuery.ts` | `hooks/useTicketsQuery.ts` |
| `hooks/usePermissions.ts` | `hooks/usePermissions.ts` |
| `stores/filterStore.ts` | `stores/ticketFiltersStore.ts` |
| `contexts/SocketContext.tsx` | `contexts/SocketContext.tsx` |
| `contexts/AppContext.tsx` | `contexts/ApiContext.tsx` |
| `providers/QueryProvider.tsx` | `providers/QueryProvider.tsx` |
| `lib/auth.ts` | `lib/auth.ts` |
| `app/dashboard/layout.tsx` | `app/dashboard/layout.tsx` |

## Recommended Time Allocation

```
Level 1 ████░░░░░░  (DONE) — 1-2 days
Level 2 ████░░░░░░  — 1-2 days
Level 3 ████████░░  — 3-5 days (MOST IMPORTANT — spend extra time here)
Level 4 ██████░░░░  — 2-3 days
Level 5 ██████░░░░  — 2-3 days
```

**Level 3 is the 70% — the Axios + React Query + Zustand flow is used on every single page in NextGen. Once that clicks, you can read any feature in the codebase.**

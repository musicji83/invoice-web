# Development Guidelines

## Project Overview

| Item | Value |
|------|-------|
| **Project** | **Notion CMS Blog** |
| Framework | Next.js 15 + App Router |
| Language | TypeScript (strict mode) |
| UI Library | shadcn/ui (new-york style) |
| Design System | Atomic Design |
| Styling | Tailwind CSS + CSS Variables |
| State | zustand |
| Forms | react-hook-form + zod |
| Icons | lucide-react |
| Date | date-fns (ko locale) |
| CMS | Notion API (@notionhq/client) |
| Toast | sonner |
| **Default Locale** | **ko-KR (Korean)** |

---

## TypeScript Standards

### Strict Mode Requirements

```json
// tsconfig.json - Required settings
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true
  }
}
```

### Type Definition Rules

| Rule | Description |
|------|-------------|
| No `any` | Use `unknown` and type narrowing |
| Explicit return types | All functions must have return type annotations |
| Interface over type | Prefer `interface` for object shapes |
| Const assertions | Use `as const` for literal types |

```typescript
// ❌ WRONG
function getData(id) { ... }
const config: any = { ... }

// ✅ CORRECT
function getData(id: string): Promise<Post | null> { ... }
const config: BlogConfig = { ... }
```

---

## Project Architecture

### Directory Structure

```
notion-cms-blog/
├── app/                        # Next.js App Router
│   ├── globals.css             # Global styles + CSS variables
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Home page (blog list)
│   ├── blog/
│   │   └── [slug]/page.tsx     # Blog post detail
│   └── api/
│       └── revalidate/route.ts # ISR revalidation endpoint
├── components/
│   ├── ui/                     # [ATOMS] shadcn/ui - DO NOT MODIFY
│   ├── blog/                   # [MOLECULES] Blog components
│   │   ├── post-card.tsx
│   │   ├── post-header.tsx
│   │   ├── post-content.tsx
│   │   └── post-toc.tsx
│   ├── layout/                 # [ORGANISMS] Layout components
│   └── sections/               # [ORGANISMS] Page sections
├── lib/
│   ├── notion.ts               # Notion client setup
│   ├── notion/
│   │   ├── client.ts           # Notion API client
│   │   ├── blocks.ts           # Block renderers
│   │   └── utils.ts            # Notion utilities
│   ├── utils.ts                # cn() utility
│   ├── utils/format.ts         # Formatters
│   ├── hooks/                  # Custom hooks
│   └── schemas/                # Zod schemas
├── types/
│   ├── notion.ts               # Notion API types
│   └── blog.ts                 # Blog domain types
└── public/                     # Static assets
```

### Component Placement Decision Tree

```
Creating new component?
│
├─ Is it a Radix primitive wrapper?
│   └─ YES → Run: npx shadcn@latest add [component]
│
├─ Is it blog-related UI?
│   └─ YES → components/blog/[name].tsx
│
├─ Does it contain form logic with validation?
│   └─ YES → components/forms/[name]-form.tsx
│            + lib/schemas/[name].ts
│
├─ Is it a layout element (header, sidebar, nav)?
│   └─ YES → components/layout/[name].tsx
│
├─ Is it a page section?
│   └─ YES → components/sections/[name].tsx
│
└─ Is it a reusable hook?
    └─ YES → lib/hooks/use-[name].ts
```

---

## Code Standards

### Naming Conventions

| Type | Convention | Example |
|------|------------|---------|
| Files | kebab-case | `post-card.tsx`, `use-posts.ts` |
| Components | PascalCase | `PostCard`, `BlogHeader` |
| Functions | camelCase | `formatDate()`, `getPostBySlug()` |
| Hooks | use + camelCase | `usePosts()`, `useNotionBlocks()` |
| Types/Interfaces | PascalCase | `Post`, `NotionBlock`, `BlogConfig` |
| Constants | SCREAMING_SNAKE_CASE | `DATABASE_ID`, `REVALIDATE_SECRET` |

### Import Order (Required)

```typescript
// 1. React/Next.js
import { Suspense } from "react"
import { notFound } from "next/navigation"

// 2. External libraries
import { Client } from "@notionhq/client"
import { Loader2 } from "lucide-react"

// 3. Internal - Types
import type { Post, NotionBlock } from "@/types/blog"

// 4. Internal - UI components
import { Card } from "@/components/ui/card"
import { PostCard } from "@/components/blog/post-card"

// 5. Internal - Utilities
import { cn } from "@/lib/utils"
import { getPostBySlug } from "@/lib/notion/client"
```

### Path Aliases (Required)

| Alias | Maps To | Usage |
|-------|---------|-------|
| `@/components` | `./components` | All components |
| `@/components/ui` | `./components/ui` | shadcn primitives |
| `@/lib` | `./lib` | Utilities, Notion client |
| `@/types` | `./types` | Type definitions |
| `@/hooks` | `./hooks` | Custom hooks |

---

## Notion CMS Standards

### Notion Client Setup

```typescript
// lib/notion/client.ts
import { Client } from "@notionhq/client"

if (!process.env.NOTION_API_KEY) {
  throw new Error("NOTION_API_KEY is required")
}

export const notion = new Client({
  auth: process.env.NOTION_API_KEY,
})

export const databaseId = process.env.NOTION_DATABASE_ID!
```

### Required Environment Variables

```env
NOTION_API_KEY=secret_xxxxx
NOTION_DATABASE_ID=xxxxx
REVALIDATE_SECRET=xxxxx
```

### Data Fetching Pattern

```typescript
// lib/notion/client.ts
export async function getPosts(): Promise<Post[]> {
  const response = await notion.databases.query({
    database_id: databaseId,
    filter: {
      property: "Status",
      select: { equals: "Published" },
    },
    sorts: [{ property: "Date", direction: "descending" }],
  })

  return response.results.map(transformToPost)
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const response = await notion.databases.query({
    database_id: databaseId,
    filter: {
      property: "Slug",
      rich_text: { equals: slug },
    },
  })

  return response.results[0] ? transformToPost(response.results[0]) : null
}
```

### Block Rendering Pattern

```typescript
// components/blog/notion-blocks.tsx
import type { BlockObjectResponse } from "@notionhq/client/build/src/api-endpoints"

interface NotionBlocksProps {
  blocks: BlockObjectResponse[]
}

export function NotionBlocks({ blocks }: NotionBlocksProps): JSX.Element {
  return (
    <div className="prose prose-neutral dark:prose-invert max-w-none">
      {blocks.map((block) => (
        <NotionBlock key={block.id} block={block} />
      ))}
    </div>
  )
}
```

---

## Feature Implementation Standards

### Adding a Blog Post Page

**Required files:**

| Step | File | Description |
|------|------|-------------|
| 1 | `types/blog.ts` | Post type definition |
| 2 | `lib/notion/client.ts` | Data fetching functions |
| 3 | `app/blog/[slug]/page.tsx` | Post detail page |
| 4 | `components/blog/post-content.tsx` | Content renderer |

### Blog Post Page Template

```typescript
// app/blog/[slug]/page.tsx
import { notFound } from "next/navigation"
import { getPostBySlug, getPostBlocks } from "@/lib/notion/client"
import { PostHeader } from "@/components/blog/post-header"
import { NotionBlocks } from "@/components/blog/notion-blocks"
import type { Metadata } from "next"

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) return { title: "Not Found" }

  return {
    title: post.title,
    description: post.description,
  }
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) notFound()

  const blocks = await getPostBlocks(post.id)

  return (
    <article className="container max-w-3xl py-10">
      <PostHeader post={post} />
      <NotionBlocks blocks={blocks} />
    </article>
  )
}
```

### ISR Revalidation

```typescript
// app/api/revalidate/route.ts
import { revalidatePath } from "next/cache"
import { NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest): Promise<NextResponse> {
  const secret = request.headers.get("x-revalidate-secret")

  if (secret !== process.env.REVALIDATE_SECRET) {
    return NextResponse.json({ error: "Invalid secret" }, { status: 401 })
  }

  revalidatePath("/")
  revalidatePath("/blog/[slug]", "page")

  return NextResponse.json({ revalidated: true })
}
```

---

## shadcn/ui Usage Standards

### Adding Components

```bash
# ALWAYS use CLI - never create ui components manually
npx shadcn@latest add [component-name]
```

### Installed Components

`alert`, `avatar`, `badge`, `breadcrumb`, `button`, `card`, `checkbox`, `dialog`, `dropdown-menu`, `form`, `input`, `label`, `popover`, `radio-group`, `select`, `separator`, `skeleton`, `sonner`, `switch`, `table`, `tabs`, `textarea`, `tooltip`

### Style Customization

```typescript
// ✅ CORRECT - Use cn() for overrides
<Card className={cn("p-6", featured && "border-primary")}>

// ❌ WRONG - Never modify components/ui/*.tsx directly
```

---

## Key File Interactions

### Multi-File Operations Matrix

| Action | Files to Create/Modify |
|--------|----------------------|
| **New Blog Component** | `components/blog/[name].tsx` |
| **New Notion Query** | `lib/notion/client.ts` |
| **New Type** | `types/blog.ts` or `types/notion.ts` |
| **New Page** | `app/[route]/page.tsx` |
| **New API Route** | `app/api/[route]/route.ts` |
| **New Hook** | `lib/hooks/use-[name].ts` |

### When Adding New Notion Property

1. Update `types/blog.ts` with new field
2. Update transformer in `lib/notion/client.ts`
3. Update components that use the field

---

## AI Decision Standards

### Client vs Server Component

```
Does the component use any of these?
├─ useState, useEffect, useRef → "use client" REQUIRED
├─ useForm, event handlers → "use client" REQUIRED
├─ Browser APIs (window, document) → "use client" REQUIRED
└─ Only props, data fetching → Server Component (default)
```

### Data Fetching Decision

```
Where should data be fetched?
├─ Static at build time → generateStaticParams + fetch in page
├─ On-demand with ISR → fetch in page + revalidate
├─ Real-time client → useEffect + client fetch
└─ Notion data → Always server-side (API key security)
```

---

## Prohibited Actions

### ❌ Absolute Prohibitions

| Action | Reason | Correct Approach |
|--------|--------|------------------|
| Modify `components/ui/*` | shadcn managed | Use `npx shadcn@latest add` |
| Use `any` type | TypeScript strict mode | Use proper types or `unknown` |
| English error messages | Korean locale project | Use Korean messages |
| Expose NOTION_API_KEY | Security | Server-side only |
| Skip type annotations | Strict mode | Always add return types |
| Relative imports for @/ | Convention | Use path aliases |

### ❌ Wrong vs ✅ Correct

```typescript
// ❌ WRONG - any type
function processData(data: any) { ... }

// ✅ CORRECT - proper typing
function processData(data: NotionBlock): ProcessedBlock { ... }
```

```typescript
// ❌ WRONG - missing return type
async function getPosts() {
  return await notion.databases.query(...)
}

// ✅ CORRECT - explicit return type
async function getPosts(): Promise<Post[]> {
  return await notion.databases.query(...)
}
```

```typescript
// ❌ WRONG - client-side Notion API
"use client"
const notion = new Client({ auth: process.env.NOTION_API_KEY })

// ✅ CORRECT - server-side only
// lib/notion/client.ts (no "use client")
export const notion = new Client({ auth: process.env.NOTION_API_KEY })
```

---

## ESLint Rules

### Required ESLint Config

```javascript
// eslint.config.mjs
export default [
  {
    rules: {
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/explicit-function-return-type": "warn",
      "@typescript-eslint/no-unused-vars": "error",
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
    },
  },
]
```

### Before Commit

```bash
npm run lint     # Must pass - no errors allowed
npm run build    # Must pass - type check included
```

---

## Workflow Standards

### Before Creating Any File

1. Check if similar functionality exists
2. Determine correct directory based on decision tree
3. Define types first in `types/` directory
4. Check package.json for available dependencies

### After Adding Notion Integration

1. Test with real Notion database
2. Verify type safety with strict mode
3. Check error handling for API failures
4. Verify ISR revalidation works

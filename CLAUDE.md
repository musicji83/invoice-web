# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Development Commands

```bash
npm run dev      # Start development server (Next.js)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

Add new shadcn/ui components:
```bash
npx shadcn@latest add <component-name>
```

## Architecture Overview

This is a Next.js 16 starter kit using App Router with Atomic Design methodology.

### Component Hierarchy (Atomic Design)

```
components/
├── ui/           # Atoms - shadcn/ui primitives (Button, Input, Card, Badge, etc.)
├── forms/        # Molecules - Form compositions (login-form.tsx)
├── layout/       # Organisms - Layout components (header.tsx, footer.tsx)
└── sections/     # Organisms - Page sections (hero.tsx, features.tsx, cta.tsx)
```

### Library Architecture

```
lib/
├── utils.ts              # cn() - Tailwind class merging utility
├── utils/format.ts       # Korean locale formatters (date, currency, number)
├── hooks/                # Custom React hooks (useDebounce, useLocalStorage, useMediaQuery)
└── schemas/auth.ts       # Zod validation schemas for auth forms
```

### Key Patterns

- **Form Handling**: react-hook-form + zod + @hookform/resolvers
- **State Management**: zustand (lightweight)
- **Styling**: TailwindCSS v4 + class-variance-authority
- **UI Components**: shadcn/ui (Radix primitives)
- **Icons**: lucide-react
- **Dates**: date-fns with Korean locale (`ko`)
- **Tables**: @tanstack/react-table
- **Toasts**: sonner

### Import Aliases

- `@/` maps to project root (configured in tsconfig.json)
- Example: `import { Button } from "@/components/ui/button"`

### Korean Locale

All formatting utilities in `lib/utils/format.ts` default to Korean locale (`ko-KR`):
- `formatDate()` - date-fns with `ko` locale
- `formatCurrency()` - defaults to KRW (₩)
- `formatNumber()` - Korean number formatting with commas
- `formatCompactNumber()` - Korean compact notation (천, 만, 억)

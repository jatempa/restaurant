# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Restaurant management system with a monorepo structure using npm workspaces. Client (React/TypeScript) and server (Node.js/Express) are git submodules.

## Development Commands

```bash
# Root level - run both client and server
npm run dev              # Concurrent client + server development
npm run dev:client       # Client only (Vite on port 5173)
npm run dev:server       # Server only (Express on port 3000)
npm run build            # Build both workspaces

# Server (from root or server/)
npm run test -w server       # Run tests once
npm run test:watch -w server # Watch mode

# Client (from root or client/)
npm run lint -w client   # ESLint

# Database
cd server && npx prisma migrate dev   # Run migrations
cd server && npx prisma generate      # Regenerate client after schema changes
```

## Architecture

### Monorepo Structure
- `client/` - React 19 frontend with Vite, TailwindCSS 4, Zustand, shadcn/ui patterns
- `server/` - Express 5 backend with Prisma 7 (PostgreSQL), JWT auth

### Server Layers
```
server/src/
├── routes/        # Express routers, mount at /api/*
├── middleware/    # auth.ts (JWT verify), errorHandler.ts, asyncHandler.ts
├── controllers/   # Request handlers (with .test.ts files)
├── services/      # Business logic (with .test.ts files)
├── lib/
│   ├── db.ts      # Prisma client singleton
│   └── jwt.ts     # signToken/verifyToken functions
└── types/         # express.d.ts extends Request with user
```

### Client Structure
```
client/src/
├── components/    # Page components + ui/ (shadcn primitives)
├── stores/        # auth.store.ts (Zustand with persist)
├── context/       # useAuth.ts hook
└── lib/           # utils.ts (cn helper), validations.ts (Zod schemas)
```

### Data Models (Prisma)
Key entities: User, Role, UserRole, Account, Category, Product, Note, NoteProduct

Relationships:
- User has many Accounts, Notes, UserRoles
- Account has many Notes
- Note has many NoteProducts (junction to Product)
- Category has many Products

### Authentication Flow
- JWT tokens stored in Zustand (persisted to localStorage)
- Server middleware verifies Bearer token on protected routes
- Password hashing with bcrypt

### API Routes
- `/api/auth` - Public (register, login, logout)
- `/api/accounts`, `/api/categories`, `/api/products`, `/api/notes` - Protected (require JWT)

## Environment Setup

Server requires `.env`:
```
DATABASE_URL=postgresql://user:password@localhost:5432/restaurantdb?schema=public
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=7d
```

## Testing

Vitest for server tests. Test files are colocated with source (`*.test.ts`). Services and controllers have unit tests with mocked Prisma.

## Key Conventions

- Service layer handles business logic, controllers handle HTTP concerns
- Async handlers wrap controllers for error propagation to global handler
- Client uses `cn()` utility for conditional Tailwind classes
- Zod schemas in `lib/validations.ts` for form validation

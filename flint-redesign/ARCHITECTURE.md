# Project Architecture

## Folder Structure

All code should be organized according to this folder structure within `src/`:

```
src/
├── app/        # Standard Next.js App Router folder (routes, layouts, pages)
├── client/     # Frontend logic (React components, hooks, client-side utilities)
├── common/     # Code shared between server and client
└── server/     # Backend logic (API handlers, database, server-side utilities)
```

### Folder Responsibilities

| Folder | Purpose |
|--------|---------|
| `app/` | Next.js App Router - pages, layouts, route handlers |
| `client/` | Frontend-only code - React components, hooks, client utilities |
| `common/` | Shared code - types, constants, validation schemas, utilities used by both client and server |
| `server/` | Backend-only code - API logic, database queries, server utilities |

### Guidelines

- **app/** should only contain route-related files (page.tsx, layout.tsx, loading.tsx, etc.)
- **client/** is for all React components, hooks, and browser-specific code
- **server/** is for all server-side logic that should never run on the client
- **common/** is for code that needs to be imported by both client and server

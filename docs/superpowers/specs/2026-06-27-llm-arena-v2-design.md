# LLM Arena v2 — Design Spec

## Overview

Rewrite of LLM Arena as a modern full-stack application. React + Vite frontend, Node.js + Express backend. High cohesion, low coupling architecture.

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite 6, Tailwind CSS 4, Radix UI, Recharts, React Router v7
- **State**: Zustand with immer middleware
- **Backend**: Node.js, Express, TypeScript
- **Build**: npm workspaces monorepo (client, server, shared)
- **Storage**: JSON file (same as original), atomic write + backup rotation

## Architecture

### Directory Structure

```
llm-arena-v2/
├── client/src/
│   ├── app.tsx                 # Root component, router config
│   ├── stores/                 # Zustand stores
│   │   ├── arena.ts            # Core state: entries, blindQueue, revealed
│   │   └── ui.ts               # UI state: sidebar, theme, toast
│   ├── features/               # Feature modules (high cohesion)
│   │   ├── dimensions/         # Dimension browsing, question selection
│   │   ├── blind-test/         # Blind test overlay, thumbnail grid
│   │   ├── scoring/            # Auto-score, manual score, LLM judge
│   │   ├── results/            # Compare table, radar chart, leaderboard
│   │   └── settings/           # API config, import/export
│   ├── shared/                 # Cross-feature shared code
│   │   ├── components/         # Button, Modal, Toast, Sidebar
│   │   ├── hooks/              # useTheme, useKeyboard
│   │   └── utils/              # clipboard, scoring, format
│   ├── data/                   # Static data (questions, autoscore, longcontext)
│   └── types/                  # TypeScript interfaces
├── server/src/
│   ├── index.ts                # Express entry
│   ├── routes/                 # state.ts, llm.ts, models.ts
│   ├── middleware/              # auth.ts, rateLimit.ts
│   └── storage.ts              # JSON file read/write
├── shared/types.ts             # Shared types between client/server
└── package.json                # npm workspaces
```

### State Management

Zustand store with immer middleware. All mutations go through actions.

```typescript
interface ArenaState {
  entries: Entry[];
  nextId: number;
  revealed: boolean;
  addEntry: (entry: Omit<Entry, 'id' | 'blindId'>) => void;
  deleteEntry: (id: number) => void;
  updateScore: (id: number, score: ScoreResult) => void;
  reveal: () => void;
  importData: (data: ArenaExport) => void;
  exportData: () => ArenaExport;
}
```

### Component Pattern

- No inline onclick handlers — all interactions via React event handlers
- No window.xxx global mounts
- Feature components get callbacks via props or Zustand selectors
- Shared components are pure presentational

### Backend Routes

| Route | Method | Purpose |
|-------|--------|---------|
| `/api/state` | GET | Read state |
| `/api/state` | POST | Write state |
| `/api/llm` | POST | Proxy to OpenAI API (streaming + non-streaming) |
| `/api/models` | POST | Fetch model list |

Auth: Bearer token. Rate limit: 300 req/min per IP.

### Scoring System

Same as original:
- **Auto-scored** (code_algo, reasoning, instruction, speed, text): keyword matching via `data/autoscore.ts`
- **Blind-tested** (knowledge, chinese, writing, creative, safety, long_context): human scoring via overlay
- **Frontend code** (code_frontend): thumbnail grid + floating rubric
- **LLM judge**: send to external API via `/api/llm`

### Questions

12 dimensions × 4 difficulty levels. Same question set as original, migrated to TypeScript with proper types.

## Key Improvements Over Original

1. **High cohesion**: Feature-based directory structure, each module self-contained
2. **Low coupling**: Zustand actions as the only state mutation path, no shared mutable globals
3. **Type safety**: TypeScript throughout, shared types between client/server
4. **Modern DX**: Vite HMR, hot reload, proper error overlays
5. **Accessible**: Radix UI primitives for modals, dropdowns, tooltips
6. **Testable**: Pure functions in utils, isolated stores, mockable API layer

## Out of Scope

- Database (keep JSON file storage)
- Authentication system (keep token-based)
- Multi-user support
- Deployment automation

# Project: AICorp
AICorp is an agentic ai company. It is presented as a chatbot with multiple AI Agents and tools working in the background to complete real world tasks for corporations and organisations. 

The concept is that: YOU the user are the company/organisation owner and you are giving instructions to the CEO. The CEO will then give instructions to the other agents to complete the tasks. The agents will use the tools available to them to complete the tasks.

-----

## Tech Stack Dependencies

### Core Framework and Language
- **Next.js** – Updated to `15.5.3`, the latest stable release (supports React 19).
- **React** – Updated to `19.1.1`, the current stable version.
- **React-DOM** – Matched to `19.1.1` (DOM renderer).
- **TypeScript** – Using `5.9.2`, the latest stable TypeScript 5.9 release (no 6.x yet).
- **Node.js** – Target `22.x` LTS runtime (Vercel’s default Node 22 support).  
  In `package.json`, an `engines` field can ensure Node 22+.

### AI SDK Dependencies
- **Vercel AI SDK Core (`ai`)** – `5.0.43`, latest 5.x version (introduces typed chat and Zod 4 support).
- **AI SDK React Hooks (`@ai-sdk/react`)** – `2.0.43`, aligned with AI SDK 5 (AI SDK UI v2 released with SDK 5).
- **OpenAI Provider (`@ai-sdk/openai`)** – `1.3.20`, the latest stable OpenAI provider for AI SDK (v1.x stable; v2 still in canary).

### UI Styling and Components
- **Tailwind CSS** – `4.1.13`, newest 4.x release. Brings new utilities, fully compatible with shadcn’s v4 setup.
- **shadcn/ui** – Not an npm package. Continue using generated shadcn UI components for Tailwind v4.

### Data & Storage
- **Prisma ORM Client (`@prisma/client`)** – `6.16.1`, latest Prisma release.  
  *(Install both client and CLI.)*
- **Prisma CLI (`prisma`)** – `6.16.1`, for migrations and generation, synced with client.
- **Neon Serverless Driver (`@neondatabase/serverless`)** – `1.0.1`, latest stable Neon Postgres driver.
- **Prisma × Neon Adapter (`@prisma/adapter-neon`)** – `6.16.1`, updated alongside Prisma 6.16.x.
- **Vercel Blob Client (`@vercel/blob`)** – `1.1.1`, newest stable release (post 1.0 fixes).

### Authentication
- **NextAuth.js (`next-auth`)** – `4.24.11`, latest stable v4 release.  
  *(v4 recommended for Next 15/React 19; v5 still in beta).*

### Payments
- **Stripe (Server SDK)** – `stripe@18.5.0`, latest Stripe Node.js library.
- **Stripe (Browser JS)** – `@stripe/stripe-js@7.9.0`, latest Stripe.js wrapper library (“basil” version).
- **Stripe React Hooks** – `@stripe/react-stripe-js@4.0.2`, newest React Stripe integration (supports React 19 and Stripe.js v7).

### Validation & Developer Experience
- **Zod** – `4.1.8`, latest v4 patch release. (AI SDK 5 is compatible with Zod 4.x.)
- **ESLint** – `9.35.0`, current ESLint version.
- **ESLint Config for Next** – `eslint-config-next@15.5.3`, matching Next 15.5.3 (official preset).


-----

## Project Structure

.
├─ app/
│  ├─ (site)/
│  │  ├─ layout.tsx
│  │  └─ page.tsx                    # Chat UI with AI SDK UI (talks to CEO only)
│  └─ api/
│     ├─ chat/route.ts               # Only user-facing API (streams from core.ceo)
│     └─ webhooks/
│        └─ stripe/route.ts
│
├─ agents/
│  ├─ index.ts                       # Global agent registry (ids → runner fns)
│  ├─ types.ts                       # Shared agent types/zod
│  ├─ core/                          # “Company leadership”
│  │  ├─ ceo-agent/
│  │  │  ├─ index.ts                 # ceoAgent orchestration (user-facing)
│  │  │  ├─ prompt.md                # CEO operating manual
│  │  │  ├─ config.ts                # model hints, policies, toggles
│  │  │  ├─ schema.ts                # task schema / outputs
│  │  │  └─ tests/ceo.spec.ts
│  │  └─ secretary-agent/
│  │     ├─ index.ts                 # advisory agent; returns ordered plan
│  │     ├─ prompt.md
│  │     ├─ schema.ts                # Plan schema (zod)
│  │     └─ tests/secretary.spec.ts
│  │
│  ├─ research/                      # Research Department (thinking + tool use)
│  │  └─ search-agent/
│  │     ├─ index.ts                 # plans iterative searches; uses tools
│  │     ├─ prompt.md
│  │     ├─ schema.ts
│  │     └─ tests/search-agent.spec.ts
│  │
│  └─ analysis/                      # Analysis Department (agent-level analyzers)
│     └─ consistency-checker-agent/  # ✅ kept here (single source of truth)
│        ├─ index.ts
│        ├─ prompt.md
│        ├─ schema.ts
│        └─ tests/consistency-checker.spec.ts
│
├─ tools/
│  ├─ index.ts                       # Global tool registry (ids → Tool)
│  ├─ types.ts                       # ToolContext, errors, tracing hooks
│  ├─ document/                      # Document Department tools
│  │  ├─ text-create/
│  │  │  ├─ index.ts                 # main tool
│  │  │  ├─ schema.ts
│  │  │  └─ prompt.md                # optional helper snippets
│  │  ├─ text-edit/
│  │  ├─ text-read/
│  │  ├─ table-create/
│  │  ├─ table-edit/
│  │  ├─ table-read/
│  │  ├─ slide-create/
│  │  ├─ slide-edit/
│  │  ├─ slide-read/
│  │  ├─ document-save/
│  │  └─ document-retrieve/
│  │
│  ├─ research/                      # Research Department tools
│  │  ├─ internet-search-perplexity/
│  │  ├─ google-scholar-serp/
│  │  ├─ pubmed/
│  │  ├─ arxiv/
│  │  └─ search-planner/             # used by search-agent
│  │
│  └─ analysis/                      # Analysis Department tools
│     ├─ calculator/
│     └─ table-analyzer/
│
├─ config/
│  ├─ directory.ts                   # Departmental manifest (ids, titles, versions)
│  ├─ models.json                    # model map per env
│  ├─ flags.json                     # feature flags (enable/disable)
│  └─ routing.json                   # optional: CEO/Secretary routing hints
│
├─ lib/
│  ├─ ai/
│  │  ├─ client.ts                   # model client factory (e.g., OpenRouter)
│  │  ├─ stream.ts                   # streamText helpers with tracing
│  │  ├─ memory.ts                   # session memory (Redis/pg)
│  │  └─ tool-runner.ts              # generic invokeTool/invokeAgent helpers
│  ├─ mcp/
│  │  └─ clients.ts                  # optional MCP connectors
│  ├─ rag/                           # (for docs-qa later)
│  ├─ auth/
│  ├─ billing/
│  ├─ observability/                 # logs, metrics, tracing
│  └─ utils/
│     ├─ env.ts                      # zod-validated env loader
│     └─ errors.ts
│
├─ prompts/                          # shared snippets/macros (non-agent-specific)
│  ├─ style-guides.md
│  └─ safety-policies.md
│
├─ tests/
│  └─ e2e.spec.ts                    # end-to-end orchestration tests
│
├─ scripts/
│  ├─ index-registry.ts              # optional: auto-build registries from folders
│  └─ seed.ts
└─ README.md


# AICorp Implementation Plan

## Phase 1: Project Setup and Core Infrastructure
1. **Initialize Project**
   - Set up Next.js 15.5.3 with TypeScript 5.9.2
   - Configure Tailwind CSS 4.1.13 with shadcn/ui components
   - Set up ESLint and Prettier with Next.js defaults

2. **Database & Authentication**
   - Set up Prisma ORM with Neon Postgres
   - Configure NextAuth.js for authentication
   - Implement user session management

3. **AI Infrastructure**
   - Set up Vercel AI SDK 5.0.43
   - Configure OpenRouter for model access
   - Implement streaming response handling

## Phase 2: Core Agents Implementation
1. **CEO Agent**
   - Create base agent structure
   - Implement user-facing chat interface
   - Set up agent routing logic

2. **Secretary Agent**
   - Develop planning capabilities
   - Implement task decomposition logic
   - Create plan validation system

3. **Department Agents**
   - Research Department (search, analysis)
   - Document Department (text, table, slide operations)
   - Analysis Department (data processing)

## Phase 3: Tool Implementation
1. **Document Tools**
   - Text operations (create, edit, read)
   - Table operations (create, edit, read)
   - Slide operations (create, edit, read)
   - Document management (save, retrieve)

2. **Research Tools**
   - Internet search (Perplexity, Google Scholar)
   - Academic databases (PubMed, arXiv)
   - Search planning and optimization

3. **Analysis Tools**
   - Calculator
   - Table analyzer
   - Data consistency checker

## Phase 4: Integration & Testing
1. **Agent-Tool Integration**
   - Connect all agents with their respective tools
   - Implement error handling and retries
   - Set up logging and monitoring

2. **End-to-End Testing**
   - Unit tests for all agents and tools
   - Integration tests for workflows
   - Performance testing

3. **UI/UX Polish**
   - Mobile-responsive chat interface
   - Loading states and error handling
   - User feedback mechanisms

## Phase 5: Deployment & Scaling
1. **Infrastructure**
   - Set up Vercel deployment
   - Configure database backups
   - Implement monitoring and alerts

2. **Security**
   - Implement rate limiting
   - Set up API key management
   - Configure data encryption

3. **Documentation**
   - API documentation
   - User guides
   - Developer onboarding

## Phase 6: Advanced Features
1. **Multi-modal Capabilities**
   - Image generation/analysis
   - Document parsing
   - Data visualization

2. **Collaboration Features**
   - Team workspaces
   - Version control
   - Comments and annotations

3. **Enterprise Features**
   - Role-based access control
   - Audit logging
   - Compliance features

## Dependencies
- Next.js 15.5.3
- React 19.1.1
- Vercel AI SDK 5.0.43
- Prisma 6.16.1
- NextAuth.js 4.24.11
- Tailwind CSS 4.1.13

## Success Metrics
- Response time < 2s for simple queries
- 99.9% uptime
- < 1% error rate
- User satisfaction score > 4.5/5


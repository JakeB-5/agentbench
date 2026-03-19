# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

AgentBench is an AI Agent Evaluation, Testing & Monitoring SaaS platform built with Next.js 16 (App Router). It provides pre-deployment evaluation, CI/CD integration, and real-time cost monitoring for AI agents across frameworks (LangChain, CrewAI, AutoGen, etc.).

## Commands

```bash
# Development
npm run dev           # Start dev server (http://localhost:3000)
npm run build         # Production build
npm run start         # Start production server
npm run lint          # ESLint

# Database
npm run db:generate   # Generate Prisma client after schema changes
npm run db:push       # Push schema changes to database
npm run seed          # Seed database with demo data
```

## Architecture

### Tech Stack
- **Framework**: Next.js 16 with App Router, React 19, TypeScript
- **Styling**: Tailwind CSS 4, Lucide React icons
- **Database**: Prisma 6 ORM with SQLite (production: PostgreSQL)
- **Charts**: Recharts for data visualization

### Data Flow
Pages use mock data (`src/lib/mock-data.ts`) for the dashboard UI and Prisma for the API routes. The frontend is static/SSR pages consuming mock data, while API routes provide a full REST interface backed by the database.

### Key Patterns
- **API Routes**: All under `src/app/api/` following REST conventions. Each route uses Prisma client from `src/lib/prisma.ts` (singleton pattern).
- **Components**: Reusable UI components in `src/components/` - sidebar navigation, stat cards, evaluation table, cost/score charts.
- **Pages**: Each page is a server component under `src/app/[route]/page.tsx`. Dashboard is at `src/app/page.tsx`.
- **Evaluation Simulation**: `POST /api/evaluations` creates an evaluation and simulates async execution via `setTimeout` (placeholder for real background job system).

### Data Model (Prisma)
- `Agent` -> has many `Evaluation` and `CostRecord`
- `EvalSuite` -> has many `Evaluation` (reusable test definitions)
- `Evaluation` -> belongs to Agent + EvalSuite (execution results with score, pass/fail counts)
- `CostRecord` -> token usage and cost tracking per agent
- `BudgetAlert` -> configurable spend thresholds

### Webhook API
`POST /api/webhook/evaluate` accepts Bearer token auth and triggers evaluations from CI/CD pipelines. Expects `agent_id`, `suite_id`, and optional `metadata` (commit_sha, branch).

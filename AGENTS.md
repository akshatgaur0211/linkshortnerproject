<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# LLM Agent Instructions For This Repository

This file is the entrypoint for coding agents working in this project.

## Project Overview
- Project name: LinkShortnerProject.
- Primary goal: build and iterate on a modern authenticated web application using Next.js App Router.
- Current baseline: Clerk authentication shell, shared UI primitives, and database wiring foundation.

## Technology Stack
- Framework: Next.js 16 (App Router).
- Language: TypeScript (strict mode).
- UI runtime: React 19.
- Styling: Tailwind CSS v4.
- Authentication: Clerk.
- Database: Postgres (Neon) via Drizzle ORM.

## Development Tools
- Package manager/runtime scripts: npm.
- Linting: ESLint 9 with eslint-config-next.
- Type checking/build validation: Next.js build pipeline.
- DB tooling: drizzle-kit.

## UI Libraries
- shadcn-compatible patterns and tokens.
- @base-ui/react primitives.
- class-variance-authority for variants.
- clsx and tailwind-merge via shared cn utility.

For detailed guidelines on specific topics, refer to the modular documentation in the '/docs/' directory. It is critically important to ALWAYS read the relevant individual instruction file(s) BEFORE generating any code:

## Additional Instruction Files
- docs/auth-clerk.instructions.md: mandatory for any auth, routing, homepage redirect, or sign-in/sign-up UX change.
- docs/ui-shadcn.instructions.md: mandatory for any UI work; use shadcn UI components only and avoid custom UI components.

## General Coding Principles And Standards
- Keep changes minimal, typed, and reviewable.
- Prefer Server Components by default; use client components only when required.
- Reuse existing primitives and utilities before introducing new abstractions.
- Keep authentication, authorization, and secret handling explicit and secure.
- Validate with lint and build checks for meaningful changes.
- Update documentation whenever behavior, setup, or architecture changes.

## How To Apply These Instructions
- Start with the charter, then apply the domain-specific files relevant to the task.
- ALWAYS read the relevant individual instruction file(s) in '/docs/' before generating any code.
- Repository-specific instructions override generic defaults.
- If rules conflict, prioritize direct user requirements, then AGENTS.md, then referenced files in docs/.
- Keep changes minimal, typed, validated, and documented.

## Scope
- These instructions apply to all files in this repository unless a narrower instruction file says otherwise.
- Additional instruction files are kept directly in docs/.

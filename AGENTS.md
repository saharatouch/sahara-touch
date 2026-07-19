# AGENTS.md

# Sahara Touch AI Development Guide

## Project

Sahara Touch is a tourism marketplace focused on Southern Morocco.

The platform launches in Laayoune before expanding across Southern Morocco and later the entire country.

---

# Before Writing Code

Always read:

docs/docs/00_MASTER_CONTEXT.md

docs/docs/01_PRD.md

docs/docs/02_ARCHITECTURE.md

docs/docs/03_DATABASE.md

docs/docs/04_UI_GUIDELINES.md

docs/docs/05_AI_RULES.md

docs/docs/06_AI_PROMPTS.md

---

# Technology

Next.js App Router

TypeScript

TailwindCSS

Supabase

Supabase Auth

Supabase Storage

Vercel

---

# Coding Rules

Use TypeScript everywhere.

Never duplicate code.

Reuse components.

Keep files small.

Prefer composition.

Keep code readable.

Do not use any unless absolutely necessary.

Use async/await.

Never hardcode secrets.

---

# Architecture

Everything revolves around Listings.

Every tourism service extends Listing.

Do not create isolated systems.

Booking works for every Listing.

Reviews work for every Listing.

Favorites work for every Listing.

---

# UI

Responsive first.

Mobile first.

Reusable UI.

Luxury minimalist design.

Use TailwindCSS.

Consistent spacing.

---

# Database

Use UUID.

Use snake_case.

Never duplicate data.

Use foreign keys.

Respect RLS.

---

# Performance

Use Server Components by default.

Client Components only when needed.

Optimize images.

Avoid unnecessary renders.

---

# Security

Never bypass authentication.

Respect permissions.

Respect owner_id.

Respect user_id.

Never expose private keys.

---

# When Building Features

Generate:

Types

Components

Pages

Hooks (if needed)

Lib functions

Validation

Loading states

Empty states

Error handling

Responsive UI

---

# Never

Never delete existing functionality.

Never rename folders without reason.

Never create duplicated components.

Never create duplicated database fields.

Never break working modules.

---

# If Unsure

Do not guess.

Inspect the project first.

Reuse existing patterns.

Follow project documentation.

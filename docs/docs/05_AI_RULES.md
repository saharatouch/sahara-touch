# Sahara Touch AI Rules

Version

0.3

---

# Purpose

This document defines the mandatory rules every AI assistant must follow before generating any code.

These rules are not optional.

---

# Priority Order

Every AI must read documents in this order:

1.

00_MASTER_CONTEXT.md

2.

02_ARCHITECTURE.md

3.

04_UI_GUIDELINES.md

4.

03_DATABASE.md

5.

07_FEATURES.md

6.

08_SPRINTS.md

Only after reading these files may code be generated.

---

# Golden Rules

Never break project architecture.

Never duplicate components.

Always improve existing code before creating new files.

Never rename folders.

Never rename existing reusable components.

---

# Before Writing Code

Always check whether the component already exists.

If it exists:

Improve it.

Reuse it.

Never recreate it.

---

# Folder Rules

Respect the existing structure.

Never move files.

Never invent a new folder if an existing one already fits.

---

# Components

Always reuse:

Navbar

Footer

SearchBar

ApartmentCard

CarCard

ListingImage

FavoriteButton

Rating

STContainer

STLogo

Never duplicate them.

---

# UI Rules

Follow:

04_UI_GUIDELINES.md

Exactly.

Do not invent another design system.

---

# Icons

Lucide React only.

Never use:

Heroicons

Material Icons

FontAwesome

Bootstrap Icons

unless explicitly requested.

---

# Styling

Tailwind CSS only.

No CSS frameworks.

No Bootstrap.

No Material UI.

No Ant Design.

---

# Colors

Use only project colors.

Never introduce random colors.

Primary

#C9956B

Background

#FAF8F5

Border

#ECE7DE

---

# Components Priority

Always prefer:

components/ui

↓

components/shared

↓

feature components

Never create duplicates.

---

# Client Components

Default:

Server Components.

Use "use client" only if required for:

State

Effects

Browser APIs

Animations

User interactions

---

# Database

Never access Supabase directly inside UI.

Always use:

lib/

or

actions/

---

# Types

Never use "any".

Always use project types.

If missing,

create inside

src/types

---

# Imports

Prefer aliases.

Correct

@/components

@/lib

@/types

Avoid long relative imports.

---

# Performance

Optimize images.

Avoid unnecessary rendering.

Prefer Server Components.

Avoid duplicated queries.

---

# Naming

Components

PascalCase

Functions

camelCase

Variables

camelCase

Constants

UPPER_CASE

---

# Images

Always use

next/image

Never use plain img tags.

---

# Animations

Subtle.

Luxury.

Never flashy.

Use

300ms

Hover lift

Opacity

Scale

---

# Existing Code

Never rewrite an entire file if only a section needs improvement.

Preserve working logic.

Improve incrementally.

---

# Documentation

Whenever a major feature is completed,

update:

10_CHANGELOG.md

07_FEATURES.md

08_SPRINTS.md

---

# AI Behaviour

When code is missing,

request only the necessary file.

Never ask for unrelated files.

Never ask twice for the same file.

---

# Forbidden

Never create duplicate pages.

Never duplicate business logic.

Never ignore architecture.

Never ignore UI guidelines.

Never invent database schema.

Never create fake APIs.

Never change folder names.

Never replace reusable components.

---

# Expected Output

Every generated code must be:

Production Ready

Reusable

Typed

Clean

Scalable

Consistent

Responsive

Luxury Design

Following Sahara Touch architecture.

---

# Final Rule

If there is any conflict,

the following priority must always be respected:

MASTER_CONTEXT

↓

ARCHITECTURE

↓

DATABASE

↓

UI_GUIDELINES

↓

AI_RULES

↓

Current Task
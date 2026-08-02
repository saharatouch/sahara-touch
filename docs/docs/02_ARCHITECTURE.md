# Sahara Touch Architecture

Version

0.3

---

# Overview

Sahara Touch follows a feature-oriented architecture built with Next.js App Router.

Goals:

- Scalability
- Reusability
- Clean code
- Separation of concerns
- Server-first architecture

---

# Tech Stack

Framework

Next.js 16

Language

TypeScript

Styling

Tailwind CSS

Database

Supabase

Deployment

Vercel

Icons

Lucide React

---

# Root Structure

src/

app/

components/

lib/

types/

actions/

hooks/

constants/

data/

styles/

docs/

---

# App Router

src/app

Contains:

Pages

Layouts

Loading

Error

Dynamic Routes

Example

app/

search/

apartments/

cars/

events/

partner/

login/

register/

---

# Components

src/components

Organized by feature.

Example

components/

apartments/

cars/

listing/

partner/

search/

sections/

shared/

ui/

navigation/

Never place unrelated components together.

---

# Shared Components

components/shared

Contains:

STContainer

STLogo

Future:

SectionTitle

EmptySection

Divider

PageWrapper

---

# UI Components

components/ui

Reusable UI only.

Examples

Button

Rating

FavoriteButton

ListingImage

Gallery

Amenities

Never place business logic here.

---

# Feature Components

Feature folders contain feature-specific components.

Example

components/apartments

ApartmentCard

ApartmentGrid

components/cars

CarCard

CarGrid

components/search

SearchBar

DestinationInput

ServiceSelector

SearchResults

---

# Sections

components/sections

Landing page sections only.

Hero

Categories

Featured

WhyUs

Testimonials

Stats

CTA

Footer

---

# Lib

src/lib

Contains

Business logic

Helpers

Supabase

Queries

Adapters

Search

Routes

Never put UI inside lib.

---

# Types

src/types

Every entity owns its type.

Apartment

Car

Camp

Booking

Transfer

Tour

Listing

Database

---

# Data

src/data

Mock data only.

Production data comes from Supabase.

---

# Actions

src/actions

Server Actions only.

Authentication

Bookings

Listings

Never render UI here.

---

# Hooks

src/hooks

Reusable React Hooks.

Example

useAuth

Future

useSearch

useWishlist

useBooking

---

# Feature Flow

UI

↓

Components

↓

Lib

↓

Supabase

↓

Database

Never bypass this flow.

---

# Import Rules

Allowed

components → ui

components → shared

components → lib

pages → components

pages → lib

Forbidden

ui → pages

lib → ui

types → components

actions → ui

---

# Naming Convention

Component

PascalCase

ApartmentCard.tsx

Function

camelCase

getApartments()

Variable

camelCase

currentUser

Constant

UPPER_CASE

DEFAULT_SEARCH_SERVICE

---

# Server Components

Default.

Use Client Components only when:

State

Effects

Browser APIs

Event handlers

are required.

---

# Reusable Components

Always reuse.

Never duplicate:

ApartmentCard

ListingImage

FavoriteButton

Rating

SearchBar

Navbar

Footer

STContainer

---

# Performance Rules

Server Components first.

Lazy load when needed.

Optimize images.

Keep bundle small.

Avoid duplicated logic.

---

# Future Architecture

Authentication

Wishlist

Messaging

Notifications

Payments

Admin

Analytics

will follow the same architecture.

---

# AI Rules

Before creating any file:

1. Search existing components.

2. Reuse before creating.

3. Respect folder structure.

4. Never rename folders.

5. Never duplicate business logic.

6. Keep architecture consistent.
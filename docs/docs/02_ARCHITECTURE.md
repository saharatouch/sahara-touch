# System Architecture

Project: Sahara Touch

Version: 2.0

---

# Overview

Sahara Touch follows a modular and scalable architecture.

The platform is organized around one central engine:

Listing Engine

Every service extends the Listing Engine.

This avoids duplicated code and simplifies maintenance.

---

# High Level Architecture

```
                 Users
                   │
                   ▼
          Next.js Frontend
                   │
      ┌────────────┴────────────┐
      ▼                         ▼
 Supabase Auth           Supabase Database
      │                         │
      └────────────┬────────────┘
                   ▼
             Business Logic
                   │
      ┌──────┬──────┬──────┬──────┐
      ▼      ▼      ▼      ▼
 Listings Booking Community Dashboard
```

---

# Frontend

Framework

Next.js App Router

Language

TypeScript

Styling

Tailwind CSS

Components

Reusable Components

Responsive Design

Server Components by default

Client Components only when necessary.

---

# Backend

Supabase

Authentication

Database

Storage

Row Level Security

Realtime (future)

Edge Functions (future)

---

# Database Design

Central Table

listings

Specific Tables

apartments

cars

camps

events

tours

transfers

Relations

listing.id

↓

specific_table.listing_id

Every service extends listings.

Never duplicate common data.

---

# Folder Structure

```
src/

app/

components/

lib/

types/

hooks/

contexts/

styles/
```

---

# Components

Reusable First

Never duplicate UI.

Small independent components.

Examples

Button

Card

Rating

Gallery

Badge

Modal

Form

Sidebar

Header

Layout

---

# Business Modules

Authentication

Listings

Booking

Favorites

Reviews

Community

Search

Notifications

Partner Dashboard

Admin Dashboard

Payments

Analytics

---

# Listings Engine

Listing is the core entity.

Each Listing contains:

Title

City

Description

Price

Cover Image

Rating

Status

Partner

Specific data belongs to service tables.

---

# Booking Engine

Booking belongs to one Listing.

Booking belongs to one User.

Partner receives booking.

Partner accepts or rejects.

Booking status updates automatically.

---

# Community Engine

Users can:

Create Posts

Upload Images

Write Reviews

Like

Comment

Share Experiences

Community is independent from bookings.

---

# Search Engine

Global search.

Filters by:

City

Type

Price

Rating

Availability

Future

AI Search

Nearby Search

Map Search

---

# Security

Supabase Authentication

RLS Policies

Protected Partner Routes

Protected Admin Routes

Validation on both client and server.

---

# Deployment

Frontend

Vercel

Backend

Supabase

Storage

Supabase Storage

---

# Design Principles

Modular

Scalable

Reusable

Maintainable

Responsive

Fast

Simple

---

# Coding Standards

TypeScript only.

No duplicated logic.

Feature-based organization.

Clean imports.

Meaningful naming.

Reusable components.

Server Actions when appropriate.

Never break existing modules.

---

# Future Architecture

Mobile App

API

AI Assistant

Payments

Notifications

Offline Support

Multi-language

International Expansion
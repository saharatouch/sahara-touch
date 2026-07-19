# Database Documentation

Project: Sahara Touch

Database: PostgreSQL (Supabase)

---

# Philosophy

The database is centered around one core entity:

Listing

Every tourism service extends Listing instead of duplicating common data.

This architecture keeps the project scalable and maintainable.

---

# Core Tables

profiles

Stores user information.

Fields

id

full_name

avatar_url

phone

role

created_at

---

listings

Central table for every service.

Fields

id

owner_id

type

title

slug

description

city

address

price

image_cover

rating

reviews_count

featured

published

created_at

updated_at

---

Service Tables

Each service references listing_id.

apartments

cars

camps

events

tours

transfers

---

bookings

Stores reservations.

Fields

id

listing_id

user_id

status

check_in

check_out

guests

total_price

created_at

---

favorites

Stores saved listings.

id

user_id

listing_id

created_at

---

reviews

Stores reviews.

id

listing_id

user_id

rating

comment

created_at

---

posts

Community posts.

id

user_id

caption

created_at

---

post_images

id

post_id

image_url

---

comments

id

post_id

user_id

content

created_at

---

likes

id

post_id

user_id

---

notifications

id

user_id

title

body

read

created_at

---

Future Tables

payments

messages

partner_requests

analytics

reports

coupons

subscriptions

support_tickets

activity_logs

---

# Storage Buckets

avatars

listing-images

community

documents

---

# Relationships

profiles

↓

listings

↓

bookings

↓

reviews

↓

favorites

Community

↓

posts

↓

comments

↓

likes

---

# Security

Every user owns their profile.

Partners manage only their listings.

Users manage only their bookings.

Admins have full access.

RLS enabled on every table.

---

# Naming Convention

snake_case

UUID primary keys

created_at

updated_at

Foreign Keys end with _id

Boolean starts with is_ or has_ when appropriate.

---

# Indexes

listing_id

user_id

owner_id

city

type

created_at

---

# Future Improvements

Full Text Search

GIS Locations

Realtime Notifications

AI Recommendations
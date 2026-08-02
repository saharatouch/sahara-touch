# Sahara Touch Database

Version

0.3

Database

Supabase PostgreSQL

---

# Overview

Supabase is the single source of truth for all production data.

Never store production data inside JSON files.

JSON files are development mock data only.

---

# Main Tables

profiles

apartments

cars

camps

tours

events

transfers

bookings

reviews

favorites

availability

images

notifications

partner_requests

---

# profiles

Purpose

Store every authenticated user.

Columns

id

full_name

email

phone

avatar

role

city

country

created_at

updated_at

Roles

customer

partner

admin

---

# apartments

Purpose

Luxury stays.

Columns

id

partner_id

title

slug

description

city

address

latitude

longitude

price

bedrooms

bathrooms

guests

rating

reviews_count

image_url

status

created_at

updated_at

---

# cars

Purpose

Rental vehicles.

Columns

id

partner_id

brand

model

year

transmission

fuel

price

city

rating

image_url

status

---

# camps

Purpose

Desert camps.

Columns

id

partner_id

title

city

description

price

rating

image_url

status

---

# tours

Purpose

Tours & Experiences.

Columns

id

partner_id

title

description

city

duration

price

rating

image_url

status

---

# events

Purpose

Local events.

Columns

id

partner_id

title

description

city

date

price

image_url

status

---

# transfers

Purpose

Airport transfers.

Columns

id

partner_id

title

pickup

destination

vehicle

price

status

---

# bookings

Purpose

Reservations.

Columns

id

listing_id

listing_type

customer_id

partner_id

check_in

check_out

guests

total_price

status

created_at

Booking Status

pending

confirmed

cancelled

completed

---

# reviews

Purpose

Customer reviews.

Columns

id

listing_id

customer_id

rating

comment

created_at

---

# favorites

Purpose

Wishlist.

Columns

id

user_id

listing_id

listing_type

created_at

---

# availability

Purpose

Blocked dates.

Columns

id

listing_id

date

status

---

# images

Purpose

Listing galleries.

Columns

id

listing_id

image_url

position

created_at

---

# notifications

Purpose

System notifications.

Columns

id

user_id

title

message

read

created_at

---

# partner_requests

Purpose

Partner applications.

Columns

id

user_id

status

documents

created_at

---

# Storage Buckets

avatars

apartments

cars

camps

tours

events

transfers

documents

---

# Relationships

profiles

↓

apartments

↓

bookings

↓

reviews

favorites

images

availability

---

# Authentication

Supabase Auth

Email

Google

Apple (Future)

Facebook (Future)

---

# Security

Row Level Security

Enabled

Policies

Customer

Partner

Admin

---

# Indexes

id

partner_id

customer_id

listing_id

city

slug

status

---

# Future Tables

payments

transactions

coupons

messages

chat_rooms

analytics

reports

activity_logs

audit_logs

referrals

---

# Development Rules

Never query Supabase directly from UI components.

Always use:

src/lib/

or

src/actions/

for database operations.

---

# AI Rules

Never rename tables.

Never invent columns.

Always use existing schema.

Create migrations instead of modifying production tables manually.
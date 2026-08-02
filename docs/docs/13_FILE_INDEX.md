# Sahara Touch File Index

Version

0.3

---

# Purpose

This document is the complete index of the Sahara Touch codebase.

Every AI must consult this file before requesting code.

It explains:

- where every file lives
- what every file does
- which files are related
- which file should be edited

The AI should request ONLY the necessary file.

---

# Root Structure

src/

actions/

app/

components/

config/

constants/

data/

features/

hooks/

lib/

services/

styles/

types/

---

# ACTIONS

src/actions

auth.ts

Authentication actions.

bookings.ts

Booking server actions.

listings.ts

Listing server actions.

---

# APP ROUTES

src/app

layout.tsx

Root Layout.

page.tsx

Home Page.

globals.css

Global styles.

---

# Apartments

app/apartments

page.tsx

Apartment listing page.

app/apartments/[id]

page.tsx

Apartment details page.

---

# Cars

app/cars

page.tsx

Cars listing.

app/cars/[id]

page.tsx

Car details.

---

# Camps

app/camps

page.tsx

Camp listing.

app/camps/[id]

page.tsx

Camp details.

---

# Events

app/events

page.tsx

Events listing.

app/events/[id]

page.tsx

Event details.

---

# Transport

app/transport

page.tsx

Transfers listing.

app/transport/[id]

page.tsx

Transfer details.

---

# Search

app/search

page.tsx

Search page.

---

# Authentication

app/login

page.tsx

Login page.

app/register

page.tsx

Register page.

---

# Booking

app/bookings

Booking pages.

new

success

cancel

[id]

---

# Partner

app/partner

Dashboard

Analytics

Bookings

Listings

Settings

Profile

Forms

CRUD

---

# COMPONENTS

components/

Main reusable UI.

---

# Apartments

ApartmentCard

ApartmentGrid

---

# Cars

CarCard

CarGrid

---

# Camps

CampCard

---

# Tours

TourCard

TourGrid

---

# Transfers

TransferCard

TransferGrid

---

# Events

EventCard

---

# Home

FeaturedCard

---

# Listing

ListingGallery

ListingHero

ListingInfo

ListingFeatures

BookingCard

Amenities

Reviews

SimilarListings

MapSection

ListingBadge

ListingCard

ListingGrid

---

# Generic Listings

components/listings

ListingCard

ListingGrid

ListingDetailsLayout

---

# Booking

BookingForm

BookingCard

BookingSummary

BookingStatus

---

# Search

SearchBar

DestinationInput

ServiceSelector

SearchResults

SearchDropdown

---

# Navigation

Navbar

AuthButtons

---

# Layout

Footer

---

# Shared

STContainer

STLogo

---

# UI

ListingImage

FavoriteButton

Rating

ImageGallery

Amenities

button

---

# Common

Badge

Button

Card

Checkbox

Dialog

EmptyState

Input

Loader

Modal

PageHeader

Section

Select

Skeleton

StatCard

Switch

Textarea

---

# Partner

PartnerHeader

PartnerSidebar

PartnerStats

PartnerQuickActions

PartnerRecentActivity

PartnerMobileNavigation

PartnerPlaceholder

---

# Partner Forms

ApartmentForm

CampForm

CarForm

EventForm

TransportForm

ChooseListingType

---

# Partner Listing

ListingForm

ListingTable

ListingDetails

ListingImages

ListingLocation

ListingPricing

DeleteListingDialog

ProgressSteps

---

# Partner Gallery

GalleryDropzone

GalleryGrid

GalleryImage

GalleryToolbar

ImageUploader

---

# Partner Hooks

useListingForm

---

# Partner Steps

StepService

StepBasicInfo

StepGallery

StepLocation

StepAmenities

StepPricing

StepAvailability

StepPreview

---

# LIB

src/lib

Contains all business logic.

Current files

apartments.ts

cars.ts

camps.ts

events.ts

tours.ts

transfers.ts

transport.ts

listing.ts

listings.ts

listing-adapters.ts

bookings.ts

auth.ts

search.ts

routes.ts

mock.ts

supabase.ts

utils.ts

---

# LIB ACTIONS

lib/actions

apartments

bookings

camps

cars

events

listings

transport

---

# SUPABASE

lib/supabase

client.ts

server.ts

queries.ts

storage.ts

middleware.ts

database.types.ts

auth.ts

bookings.ts

listings.ts

---

# DATA

Development mock data.

cars

events

experiences

stay

transfers

---

# TYPES

Apartment

Booking

Camp

Car

Database

Event

Experience

Listing

Stay

Tour

Transfer

Transport

---

# HOOKS

useAuth

---

# RULES FOR AI

Before requesting code:

Locate the feature here.

Identify the exact file.

Request ONLY that file.

Never request unrelated files.

Never ask for entire folders.

Never recreate components that already exist.

Always improve existing files first.

---

# FILE REQUEST EXAMPLES

If improving apartment cards:

Request

components/apartments/ApartmentCard.tsx

ONLY.

---

If improving search:

Request

SearchBar.tsx

DestinationInput.tsx

ServiceSelector.tsx

ONLY.

---

If improving navbar:

Request

components/navigation/Navbar.tsx

ONLY.

---

If improving listing gallery:

Request

components/listing/ListingGallery.tsx

ONLY.

---

This document is the authoritative map of the Sahara Touch project.
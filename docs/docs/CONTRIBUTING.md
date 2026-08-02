# Sahara Touch Component Map

Version

0.3

---

# Purpose

This document tells every AI exactly where each component lives.

Before creating a component:

1. Search here.
2. Reuse existing components.
3. Never duplicate.

---

# Home Sections

src/components/sections/

Hero.tsx

Categories.tsx

Featured.tsx

WhyUs.tsx

Testimonials.tsx

Stats.tsx

CTA.tsx

---

# Navigation

src/components/navigation/

Navbar.tsx

AuthButtons.tsx

---

# Layout

src/components/layout/

Footer.tsx

---

# Shared Components

src/components/shared/

STContainer.tsx

STLogo.tsx

---

# UI Components

src/components/ui/

ListingImage.tsx

FavoriteButton.tsx

Rating.tsx

ImageGallery.tsx

Amenities.tsx

button.tsx

---

# Search Components

src/components/search/

SearchBar.tsx

DestinationInput.tsx

ServiceSelector.tsx

SearchResults.tsx

SearchDropdown.tsx

---

# Apartment Components

src/components/apartments/

ApartmentCard.tsx

ApartmentGrid.tsx

---

# Car Components

src/components/cars/

CarCard.tsx

CarGrid.tsx

---

# Camp Components

src/components/camps/

CampCard.tsx

---

# Tour Components

src/components/tours/

TourCard.tsx

TourGrid.tsx

---

# Transfer Components

src/components/transfers/

TransferCard.tsx

TransferGrid.tsx

---

# Event Components

src/components/events/

EventCard.tsx

---

# Featured

src/components/home/

FeaturedCard.tsx

---

# Listing Components

src/components/listing/

Amenities.tsx

BookingCard.tsx

ListingBadge.tsx

ListingCard.tsx

ListingFeatures.tsx

ListingGallery.tsx

ListingGrid.tsx

ListingHero.tsx

ListingInfo.tsx

MapSection.tsx

Reviews.tsx

SimilarListings.tsx

---

# Generic Listing Components

src/components/listings/

ListingCard.tsx

ListingGrid.tsx

ListingDetailsLayout.tsx

---

# Booking Components

src/components/booking/

BookingForm.tsx

BookingCard.tsx

BookingSummary.tsx

BookingStatus.tsx

---

# Partner Components

src/components/partner/

PartnerHeader.tsx

PartnerSidebar.tsx

PartnerStats.tsx

PartnerQuickActions.tsx

PartnerRecentActivity.tsx

PartnerMobileNavigation.tsx

PartnerPlaceholder.tsx

partner-navigation.ts

---

# Partner Forms

src/components/partner/forms/

ApartmentForm.tsx

CampForm.tsx

CarForm.tsx

EventForm.tsx

TransportForm.tsx

ChooseListingType.tsx

---

# Partner Listing Components

src/components/partner/listing/

ListingForm.tsx

ListingTable.tsx

ListingDetails.tsx

ListingImages.tsx

ListingLocation.tsx

ListingPricing.tsx

DeleteListingDialog.tsx

ProgressSteps.tsx

types.tsx

---

# Partner Gallery

src/components/partner/listing/gallery/

GalleryDropzone.tsx

GalleryGrid.tsx

GalleryImage.tsx

GalleryToolbar.tsx

ImageUploader.tsx

gallery.types.ts

---

# Partner Listing Hooks

src/components/partner/listing/hooks/

useListingForm.tsx

---

# Partner Listing Steps

src/components/partner/listing/steps/

StepService.tsx

StepBasicInfo.tsx

StepGallery.tsx

StepLocation.tsx

StepAmenities.tsx

StepPricing.tsx

StepAvailability.tsx

StepPreview.tsx

---

# Common Components

src/components/common/

Badge.tsx

Button.tsx

Card.tsx

Checkbox.tsx

Dialog.tsx

EmptyState.tsx

Input.tsx

Loader.tsx

Modal.tsx

PageHeader.tsx

Section.tsx

Select.tsx

Skeleton.tsx

StatCard.tsx

Switch.tsx

Textarea.tsx

---

# Rules

Never create another:

SearchBar

ApartmentCard

CarCard

ListingImage

FavoriteButton

Rating

Navbar

Footer

STContainer

STLogo

unless explicitly requested.

Always reuse existing components first.
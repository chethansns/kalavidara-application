# Kalavidara-Balaga (ಕಲಾವಿದರ ಬಳಗ) - Project Guide

## 📖 Introduction
Kalavidara-Balaga is Karnataka's premier platform for discovering and booking traditional folk art troupes. From Dollu Kunitha to Yakshagana, we connect event organizers directly with the heart of Karnataka's culture.

## 🚀 Core Features

### 1. Discovery Home
A vibrant introduction to the world of folk arts.
- **Art Form Categories**: Browse troupes by specific art forms.
- **Featured Troupes**: Highlighting verified and top-rated performers.
- **Cultural Spotlight**: Learning about the history of various folk arts.

**[Screenshot Placeholder: Home Page]**

### 2. Intelligent Search & Filtering
Finding the right troupe for your event is easy:
- **Art Form Filter**: Filter by art type (Dollu Kunitha, Pooja Kunitha, Goravara Kunitha, Veeragase, Yakshagana, Kamsale, Nandi Dhwaja).
- **Location Filter**: Search by district (Bengaluru, Mysuru, Shivamogga, Udupi, Mandya, etc.).
- **Availability & Rating**: Find troupes that match your event date and quality expectations.

**[Screenshot Placeholder: Search Results]**

### 3. Troupe Portfolios
Each troupe has a rich profile page featuring:
- **Performance Gallery**: High-quality photos and videos of past shows.
- **Art Form Specializations**: Detailed descriptions of what they offer.
- **Booking Stats**: Total performances, years of experience, and team size.

**[Screenshot Placeholder: Troupe Detail Page]**

### 4. Saved Favorites
Organizers can save troupes they are interested in for future planning.

**[Screenshot Placeholder: Saved Troupes]**

### 5. Artist Profile / Listing
Troupes can manage their own presence:
- Update team details and art forms.
- Upload latest performance media.
- Manage contact information for direct bookings.

**[Screenshot Placeholder: Profile Management]**

---

## 🛠️ Technical Architecture

### Tech Stack
- **TanStack Start**: Provides a robust, full-stack React framework with built-in routing and state management.
- **Tailwind CSS v4**: Utilizes the latest CSS-first configuration for a high-performance design system.
- **Lucide React**: Clean and consistent iconography.

### Data Management
Currently using a robust mock data system in `src/data/troupes.ts`, designed to be easily migrated to a Supabase or PostgreSQL backend.

### Routing
Type-safe routing handled by **TanStack Router**, ensuring a bug-free navigation experience.

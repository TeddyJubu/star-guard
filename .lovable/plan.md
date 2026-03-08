

# Review Gatekeeper — Smart QR Review Router

## Overview
A SaaS web app that helps restaurants protect their online reputation by routing customer feedback based on sentiment. Happy customers get directed to Google Reviews; unhappy customers submit private feedback to management.

## Pages & Features

### 1. Landing Page (Marketing)
- Hero section explaining the product value proposition
- How-it-works steps (Scan → Rate → Route)
- Pricing section ($20/mo per location)
- CTA to sign up

### 2. Auth (Sign Up / Login)
- Email + password authentication via Supabase
- After signup, redirect to dashboard

### 3. Restaurant Dashboard
- **Add/manage locations** — each location gets a unique QR code link
- **QR code generator** — downloadable QR code image for each location (for printing on receipts)
- **Private feedback inbox** — view all 1-3 star feedback submitted privately, with timestamps
- **Analytics overview** — total scans, star distribution, Google redirect count vs private feedback count

### 4. Customer Review Flow (public, no auth required)
- Unique URL per location (e.g., `/r/:locationId`)
- **Step 1**: Restaurant branding (name/logo) + 1-5 star rating selector
- **Step 2 (4-5 stars)**: "Thank you! Share your experience on Google!" with a prominent button linking to the restaurant's Google Maps review page
- **Step 2 (1-3 stars)**: Private feedback form — name (optional), message textarea, submit button. Shows a "Thank you, we'll pass this to management" confirmation

### 5. Database (Supabase)
- **profiles** — user info
- **user_roles** — role-based access (admin/user)
- **locations** — restaurant locations (name, address, google_maps_url, owner user_id)
- **reviews** — all scans/ratings (location_id, rating, feedback_text, created_at, is_private)

### 6. Design
- Clean, modern, mobile-first (customers scan QR on phones)
- Star rating with large tap targets
- Restaurant branding on the review flow page
- Dashboard uses cards, tables, and simple bar charts (recharts)


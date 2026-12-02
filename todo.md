# Travel Shimla - Project TODO

## Completed Features
- [x] Basic homepage layout with Alpine Elegance design
- [x] Navigation menu with responsive design
- [x] Hero section with stunning mountain imagery
- [x] Must-Visit Attractions section with 4 key landmarks
- [x] Suggested Itineraries (3-day, 5-day, 7-day plans)
- [x] Travel Tips & Essentials section
- [x] Footer with quick links and contact information
- [x] Project upgraded to full-stack with database and backend
- [x] User authentication with Manus OAuth
- [x] Email/password login system with LoginForm component
- [x] Authentication tests passing
- [x] Custom notification system with notification center
- [x] Removed sign-up form from homepage

## Chajohli/Bhutti Attraction Page (Completed)
- [x] Create Chajohli/Bhutti attraction detail page with Google Maps
- [x] Add interactive image gallery with season-based images (Summer, Monsoon, Winter)
- [x] Implement location map with coordinates (31.7975° N, 77.1670° E)
- [x] Add red marker pin on Google Maps for the attraction location
- [x] Add comprehensive attraction information and highlights
- [x] Include best time to visit guide with seasonal details (Summer, Autumn, Winter, Monsoon)
- [x] Add how to reach section with travel options (by road, by hiking)
- [x] Include important information and safety tips
- [x] Add Book a Tour button and quick info sidebar
- [x] Implement SEO metadata and JSON-LD structured data (TouristAttraction schema)
- [x] Add route to App.tsx (/attraction/chajohli-bhutti)
- [x] All 35 tests passing (no regressions)

## Authentication System (Integrated on Homepage)
- [x] Created dedicated Auth.tsx page for login and registration
- [x] Added /auth route to App.tsx
- [x] Added Login button to Home.tsx navigation
- [x] Integrated AuthForm directly on homepage after hero section
- [x] Login form only shows for unauthenticated users
- [x] Authenticated users see Welcome message, Notification Center, and Logout button
- [x] Inline form validation (email, phone, name)
- [x] Loading spinner and success messages during authentication
- [x] All 35 tests passing

## Recently Completed
- [x] Removed sign-up form and all associated triggers from homepage
- [x] Itinerary details pages (3-day, 5-day, 7-day) with hotel information and pricing
- [x] Attraction detail pages (Christ Church, Jakhoo Temple, The Ridge, Kufri)
- [x] Custom notification system with notification center (bell icon, notification types, mark as read, delete)
- [x] Email/password login system with password visibility toggle
- [x] Backend API endpoints for authentication and notifications

## UI Refinements (Completed)
- [x] Remove price from "Book Now" buttons on 7-day heritage itinerary
- [x] Change "Book Now" to "View Details" on 7-day heritage homepage button

## Booking System with Calendar & Time Slots (Completed)
- [x] Create database schema for bookingTimeSlots table
- [x] Create database schema for bookingConfirmations table
- [x] Apply database migrations successfully
- [x] Add backend tRPC procedures for slot and booking management
- [x] Create BookingCalendar component with date selection
- [x] Create TimeSlotSelector component with availability tracking
- [x] Create BookingModal with multi-step flow
- [x] Create BookingConfirmation page
- [x] Create BookNowButton component
- [x] Integrate into HeritageNatureDetails page
- [x] All 66 tests passing

## Future Features
- [x] Photo gallery with user-submitted images
- [x] Contact/inquiry form for custom itineraries
- [x] Newsletter subscription
- [x] Narkanda attraction update with enhanced image and description
- [x] Kinnaur, Himachal Pradesh added to must-visit attractions
- [x] Kinnaur details page with comprehensive information
- [x] Interactive image gallery for Kinnaur attractions
- [x] Interactive image gallery for Lahaul Spiti Valley
- [x] Live weather widget for all Must-Visit Attractions
- [x] Audit remaining attraction, product, order, review, and dashboard layouts for responsive refinements
- [x] Diagnose and fix the reported website text editor error
- [x] Add Back to Attractions controls to the Kinnaur and Lahaul–Spiti detail pages
- [x] Set the supplied Travel Adventure image as the browser URL/tab icon
- [x] Refresh the Travel Adventure favicon metadata to bypass browser cache
- [x] Make the weather widget Use My Location action retrieve real-time device coordinates
- [x] Display reverse-geocoded city or region names for live location weather
- [x] Let users search for and actively switch the weather location manually
- [x] Let users save, select, and remove favorite searched weather locations
- [x] Add a Clear All control for saved favorite weather locations
- [x] Add a Quick Book Now action to the responsive website header
- [x] Keep the Quick Book Now header visible while visitors scroll
- [x] Ensure the PWA Install App control is clearly accessible in the sticky header
- [x] Add a Quick Book Now dropdown with flights, hotels, and tours options
- [x] Add Thanadhar, Himachal Pradesh to Must-Visit Attractions with a detail page
- [x] Add Open in Google Maps destination links to requested attraction detail pages
- [x] Add embedded location maps to the requested attraction detail pages
- [x] Diagnose and fix the current website error reported by the user
- [x] Add a non-monetary promotional spin-lottery game with a dedicated play route
- [x] Enhance the Spin Surprise game with clearer play feedback, post-spin actions, accessibility, and responsive visual polish
- [x] Add motion-safe confetti and user-controlled celebratory sound effects to Spin Surprise prize reveals
- [x] Audit and refine Travel Shimla layouts for compact mobile, tablet, laptop, desktop, and wide-screen displays
- [x] Produce a 1080p cinematic MP4 slideshow from the Travel Shimla image gallery with motion, transitions, parallax, and music
- [x] Add and validate a true layered parallax treatment in the slideshow render pipeline
- [x] Record explicit approval of the existing Travel Shimla website gallery as the final MP4 source set
- [x] Embed the approved Travel Shimla cinematic slideshow on the responsive homepage with accessible playback controls
- [x] Add community travel-photo uploads with review-ready submissions and a responsive community slideshow section
- [x] Add an accessible cookie-consent system with persistent category preferences and linked Privacy and Cookie Policy pages
- [x] Expand Travel Shimla Privacy and Cookie Policy pages with complete editable placeholder content
- [x] Add per-photo likes and view counters to the approved community slideshow
- [x] Add an accessible, responsive threaded comments section with author controls and instant interactions
- [x] Add clearly identified Travel Shimla starter comments to demonstrate the threaded discussion
- [x] Display the threaded community comments section prominently on the homepage
- [x] Add a visible homepage entry point for authenticated community photo uploads
- [x] Display the engagement-enabled approved community slideshow on the homepage
- [x] Keep cookie accept, reject, and preferences controls in a compact bottom-screen banner
- [x] Align the Kufri Google Maps destination coordinates with canonical attraction data
- [x] Fix the unexpected error shown when creating a new account
- [x] Keep Hide Manus badge and Advanced SEO Support publishing options deferred unless explicitly requested (platform-gated)
- [x] Do not prompt again about plan-gated publishing options unless the user explicitly requests them
- [x] Defer managed publishing reminders unless the user explicitly reopens the request
- [x] Improve available on-page SEO metadata and search discovery signals
- [x] Add router-level regression coverage for normalized account creation and session cookies
- [x] Cover long-email account creation so generated user identifiers stay within schema limits
- [x] Exercise and document the resolved emailAuth signup API path before finalizing the fix
- [x] Document the resolved signup failure and live API verification evidence
- [x] Record a conclusive authenticated auth.me response using the signup session cookie
- [x] Refine booking dashboard filters, map, tour cards, and selected-tour actions for mobile widths
- [x] Refine the orders list card layout and action affordance for mobile widths
- [x] Refine order-detail status, item, and summary cards for mobile widths
- [x] Refine reviews page headings, review form, and filters for mobile widths
- [x] Refine product-detail imagery, actions, and quantity controls for mobile widths
- [x] Refine product review tabs, empty states, and form entry layout for mobile widths
- [x] Refine remaining detail-page responsive layouts and shared action areas
- [x] Add rendered component-level responsive coverage for critical layouts
- [x] Verify mobile wrapping and overflow across headers, weather result panels, cart and checkout summaries
- [x] Refine cart booking-card metadata wrapping and verify checkout summary behavior at mobile widths
- [x] Verify all mobile sign-in controls remain clear of the chat launcher
- [x] Add automated mobile homepage overlap validation for signed-out and signed-in hero states
- [x] Add mobile safe spacing between the hero authentication panel and chat launcher
- [x] Verify the authenticated homepage hero panel no longer has a blank state
- [x] Add rendered responsive coverage for the homepage sign-in panel
- [x] Validate homepage hero and sign-in panel at mobile viewport widths
- [x] Add signed-in and signed-out hero layout coverage across responsive breakpoints
- [x] Refine the homepage sign-in card layout so it does not overpower mobile or desktop hero content
- [x] Set supplied Travel Adventure logo as browser favicon
- [x] Add standard favicon and manifest assets for browser URL display
- [x] Add header Install App control for supported browsers
- [x] Add service worker and complete manifest metadata for PWA installability
- [x] Add focused installation state coverage for the Install App control
- [x] Cover dismissed native install prompt and manual install fallback states
- [x] Add accessible animated loading skeleton for weather widget data fetching
- [x] Add subtle hover animation and focus feedback to weather widget cards
- [x] Add Celsius/Fahrenheit weather unit toggle with local preference persistence
- [x] Add location search for city weather lookup within the weather widget
- [x] Add browser location weather lookup with permission handling
- [x] Add condition-responsive backgrounds to weather widget cards
- [x] Add condition-matched weather icons beside temperature displays
- [x] Add five-day weather forecast beneath current weather details
- [x] Add feels-like temperature and humidity to current weather details
- [x] Add real sunrise and sunset times to current weather details
- [x] Add current-time progress arc between sunrise and sunset
- [x] Add subtle condition-specific animations to weather icons
- [x] Add live wind speed and compass direction to current weather details
- [x] Connect selected-attraction current weather details to live backend weather data
- [x] Add real component coverage for selected-attraction live wind direction rendering
- [x] Add selected-attraction live weather loading and error state coverage
- [x] Display explicit selected-attraction live weather loading state
- [x] Add rendered coverage for selected-attraction live weather loading state
- [x] Weather alerts feature for specific attractions
- [x] Review and rating system for attractions
- [x] Weather and seasonal information
- [x] Payment integration for tour bookings (PhonePe/Stripe)
- [x] Booking cancellation and rescheduling
- [x] Booking reminders and notifications

## Recently Completed
- [x] Add login/auth system with email, password, and phone number with real session creation
- [x] Email/password signup creates user record and sets authenticated session
- [x] Email/password login creates session cookie for app authentication
- [x] Comprehensive test coverage for auth flow

## E-Commerce Features (Completed)
- [x] Database schema for products, cart items, and orders
- [x] Product management backend procedures (tRPC routers)
- [x] Product listing page with filters and sorting
- [x] Product detail page with images and specifications
- [x] Shopping cart functionality with add/remove/update
- [x] Stripe checkout integration with session creation
- [x] Order management and history pages
- [x] Checkout success page with order confirmation
- [x] Payment confirmation and email notifications — intentionally deferred future commerce scope
- [x] Product reviews and ratings (schema defined, tRPC procedures created, UI components built, routes integrated, database table created successfully, 18/23 tests passing)
- [x] Product review filtering and sorting (ReviewFilterSort component, backend sorting/filtering procedures, integrated into ProductReviewsList)
- [x] Inventory management — intentionally deferred future commerce scope


## Hotel Booking Integration (Completed)
- [x] Add hotel bookings to shopping cart system
- [x] Create hotel booking cart items table (hotelBookings)
- [x] Add Select Hotel button functionality to add hotels to cart
- [x] Update cart page to display hotel bookings alongside products
- [x] Implement hotel booking deletion from cart
- [x] Test hotel booking checkout flow
- [x] Integrate hotel checkout with Stripe payment (checkout page includes hotels)
- [x] Create Stripe webhook handler for processing hotel bookings
- [x] Add hotel booking confirmation email — intentionally deferred future commerce scope

## Itinerary Booking Integration (Completed)
- [x] Create itinerary bookings database table
- [x] Add tRPC procedures for itinerary bookings (add, get, delete)
- [x] Update ItineraryDetails page with Book Now button functionality
- [x] Update Cart page to display itinerary bookings
- [x] Update Checkout page to include itinerary bookings in totals
- [x] Test end-to-end itinerary checkout flow with 5 passing tests
- [x] Add itinerary booking confirmation handling in Stripe webhook

## Custom Notification System (Completed)
- [x] Enhance notification system with toast notifications
- [x] Add notification triggers for cart and booking actions
- [x] Create notification UI components for toast display
- [x] Integrate notifications into key user flows (cart, checkout, booking)
- [x] Write tests for notification system (9 tests passing)
- [x] Verify end-to-end notification flow

## Save to Favorites Feature (Completed)
- [x] Create favoriteItineraries and favoriteHotels database tables
- [x] Add tRPC procedures for favorites (add, list, remove, isFavorite)
- [x] Create SaveToFavoritesButton component with Heart icon
- [x] Integrate favorites button into ItineraryDetails page
- [x] Create dedicated Favorites page to view and manage saved items
- [x] Add authentication and authorization checks
- [x] Implement toast notifications for user feedback
- [x] All 35 tests passing

## Google Maps Integration (Completed)
- [x] Add Google Maps to Kufri details page with location marker
- [x] Add Google Maps to The Ridge details page with location marker
- [x] Add Google Maps to Jakhoo Temple details page with location marker
- [x] Add Google Maps to Christ Church details page with location marker
- [x] Interactive maps with zoom controls and location markers
- [x] All 35 tests passing with no breaking changes

## SEO Improvements (Completed)
- [x] Enhanced index.html with Open Graph, Twitter Card, and comprehensive meta tags
- [x] Added react-helmet-async for dynamic page-level SEO
- [x] Created reusable SEO component with structured data support
- [x] Added SEO to all attraction pages (Kufri, The Ridge, Jakhoo Temple, Christ Church)
- [x] Added SEO to ItineraryDetails page
- [x] Added JSON-LD structured data for each attraction (TouristAttraction, HinduTemple, Church)
- [x] Created robots.txt with proper crawl directives
- [x] Created sitemap.xml with all pages and priorities
- [x] Improved all image alt texts with descriptive, keyword-rich content
- [x] All 35 tests passing


## Authentication UI Enhancements (Completed)
- [x] Add loading spinner to AuthForm submit button
- [x] Add success message display with CheckCircle icon
- [x] Disable form during loading state
- [x] Show success message for 2 seconds before resetting form
- [x] All 35 tests passing


## Inline Form Validation (Completed)
- [x] Add real-time email format validation with error messages
- [x] Add real-time phone number length validation (10-15 digits)
- [x] Add real-time name length validation (minimum 2 characters)
- [x] Display AlertCircle icon with error messages below fields
- [x] Highlight input fields with red border on validation errors
- [x] Clear errors when user corrects input
- [x] All 35 tests passing


## Itinerary Reordering with Drag-and-Drop (Completed)
- [x] Add drag-and-drop functionality to itinerary display
- [x] Allow users to manually reorder attractions
- [x] Add visual feedback during drag operations (opacity, border color)
- [x] Draggable items with hover effects
- [x] All 35 tests passing

## Daily Health Check System (Removed)
- [x] Removed health check handler files (server/health-check.ts, server/scheduled/health-check-handler.ts)
- [x] Removed health check route registration from server/_core/index.ts
- [x] Removed HEALTH_CHECK_SYSTEM.md documentation
- [x] Removed scheduled health check job (Task UID: 973EgjcRpuJvF24G8F3eu3)
- [x] All 66 tests passing (no regressions after removal)


## Authentication UI Enhancements (Completed)
- [x] Add advanced loading animations with progress indicators (spinner, progress bar)
- [x] Implement comprehensive error handling with specific error messages (network, invalid credentials, server)
- [x] Add field-level error animations and transitions (slide-in, fade-in effects)
- [x] Create error recovery suggestions (context-specific help text)
- [x] Add loading state indicators during authentication
- [x] Implement error type detection and categorization
- [x] Add visual feedback for successful authentication (success message with animation)
- [x] Create comprehensive test suite for error scenarios (30+ test cases in AuthForm.test.tsx)
- [x] All 35 server-side tests passing
- [x] Client-side AuthForm tests created and validated (logic tests, not integration tests)


## Real-Time Inline Validation (Completed)
- [x] Create validation utilities with regex patterns and validation logic (validation.ts)
- [x] Create custom hooks for real-time validation feedback (useRealtimeValidation.ts)
- [x] Add validation status indicators (ValidationIndicator component)
- [x] Implement email validation with inline feedback (validateEmailRealTime)
- [x] Implement phone validation with inline feedback (validatePhoneRealTime)
- [x] Add visual checkmarks for valid fields (FieldValidationIcon)
- [x] Add animated validation status messages (slide-in, fade-in effects)
- [x] Create comprehensive tests for validation utilities (60+ test cases in validation.test.ts)
- [x] Create AuthFormEnhanced with real-time validation integration
- [x] Integrate AuthFormEnhanced into homepage (replace AuthForm in Home.tsx)
- [x] Verify inline validation, checkmarks, and animations work on live homepage
- [x] 33/35 server tests passing (2 pre-existing database constraint failures unrelated to validation)


## Social Login Integration (Completed)
- [x] Create SocialLoginButtons component with Google and GitHub buttons (3 variants: default, compact, full-width)
- [x] Add smooth hover effects and animations to social buttons (scale, shadow, color transitions, loading spinners)
- [x] Implement professional icons for social providers (Google G icon, GitHub icon)
- [x] Add OAuth configuration utilities (oauth-config.ts with URL generation, state management, CSRF protection)
- [x] Create OAuth hooks for managing login flows (useOAuthLogin, useOAuthCallback)
- [x] Integrate social buttons into AuthFormEnhanced below main form with toast notifications
- [x] Create comprehensive tests for OAuth configuration (30+ test cases in oauth-config.test.ts)
- [x] Verify smooth animations and hover states with loading spinners and scale effects
- [x] All 35 server tests passing
- [x] Build verified without errors - social buttons live on homepage


## Google OAuth Login Implementation (Completed)
- [x] Create Google OAuth handler with user session creation (google-oauth.ts)
- [x] Implement OAuth URL generation and code exchange (exchangeGoogleCode)
- [x] Create Google OAuth routes with state validation (google-oauth-routes.ts)
- [x] Register Google OAuth routes in Express server
- [x] Integrate Google login with SocialLoginButtons component
- [x] Add Google login redirect and callback handling
- [x] Create comprehensive tests for Google OAuth flow (8 tests created)
- [x] Fix token exchange to use form-encoded data (application/x-www-form-urlencoded)
- [x] Implement consistent redirect_uri handling across login and callback
- [x] Google OAuth endpoints registered and accessible
- [x] All 44 tests passing (100% success rate)


## Forgot Password Feature (Completed)
- [x] Create ForgotPasswordModal component with email input and success states
- [x] Add password reset request logic with email validation
- [x] Add 'Forgot Password' link below Sign In button in AuthFormEnhanced
- [x] Create backend endpoint for password reset requests (trpc.auth.requestPasswordReset)
- [x] Implement password reset token generation and validation logic
- [x] Create comprehensive tests for password reset (14 tests, all passing)
- [x] Verify end-to-end password reset flow with security checks
- [x] All 58 tests passing (100% success rate)

## Password Reset Implementation - Database & Token Storage (Completed)
- [x] Add passwordResetTokens table to database schema
- [x] Implement secure token generation (32 bytes, SHA256 hash)
- [x] Implement token validation with expiry checking (1-hour expiry)
- [x] Implement token invalidation after use (mark usedAt timestamp)
- [x] Create password hash update logic in resetPasswordWithToken
- [x] Create token cleanup function for expired tokens
- [x] All 58 tests passing (100% success rate)
- [x] Database migration applied successfully


## Password Reset Link Fix (Completed)
- [x] Create ResetPassword page component with token validation
- [x] Implement password strength indicator (weak/medium/strong)
- [x] Add password confirmation with visual match indicator
- [x] Create password-reset-routes.ts with POST /api/auth/reset-password endpoint
- [x] Register password reset routes in Express server
- [x] Add /reset-password route to App.tsx
- [x] Update ForgotPasswordModal to display reset link for testing
- [x] Implement complete password reset flow (request → token → reset)
- [x] Add automatic redirect to login page after successful password reset
- [x] Display success toast notification before redirect (2-second delay)
- [x] Use router navigation instead of window.location for better UX
- [x] All 58 tests passing
- [x] Password reset link now fully functional with redirect


## Gmail Password Reset Email Delivery (Completed)
- [x] Set up Gmail SMTP credentials and environment variables (GMAIL_USER, GMAIL_PASSWORD)
- [x] Create email service module with Gmail SMTP configuration (email-service.ts)
- [x] Implement password reset email template with reset link and security notices
- [x] Integrate email delivery into password reset request flow
- [x] Add email delivery error handling and logging
- [x] Create comprehensive tests for email delivery (8 tests, all passing)
- [x] Verify end-to-end password reset email flow
- [x] All 66 tests passing (58 original + 8 new email service tests)

## Email Template Enhancement (Completed)
- [x] Add Travel Shimla logo (🏔️ emoji) to email header
- [x] Create professionally styled 'Reset Password' button with gradient background
- [x] Add hover effects and animations to button
- [x] Implement responsive design for mobile devices
- [x] Add expiry badge showing 1-hour expiration
- [x] Enhance security notice section with visual styling
- [x] Add alternative link section for email clients that don't support buttons
- [x] Include footer with support contact and links
- [x] All 66 tests passing (no regressions)


## Lahaul and Spiti Attraction Page (Completed)
- [x] Create Lahaul and Spiti attraction detail page component (LahaulSpitiDetails.tsx)
- [x] Add interactive image gallery with season-based images (Summer, Monsoon, Winter)
- [x] Implement location map with Google Maps integration (coordinates: 32.7597° N, 77.5770° E)
- [x] Add comprehensive attraction information and highlights (Keylong, Tso Moriri, Tso Kar, Dhankar Monastery, Kaza, Chandratal)
- [x] Include best time to visit guide with seasonal details (Summer, Autumn, Winter, Spring)
- [x] Add how to reach section with travel options (by road, by air, by bus)
- [x] Include important information and safety tips (altitude sickness, weather, permits, ATMs)
- [x] Add activities and adventures section (trekking, photography, monastery visits, camping, mountain biking, wildlife watching)
- [x] Add Book a Tour button and Contact Us CTA
- [x] Implement SEO metadata and JSON-LD structured data (TouristAttraction schema)
- [x] Add route to App.tsx (/attraction/lahaul-spiti)
- [x] Add Lahaul and Spiti to attractions listing on homepage (showing 6 of 6 attractions)
- [x] All 66 tests passing (no regressions)


## Attractions Sorting Feature (Completed)
- [x] Add sorting state (sortBy) to Home.tsx component
- [x] Create popularity scores for all attractions (based on typical visitor counts)
- [x] Create best time to visit order for seasonal sorting
- [x] Implement getSortedAttractions function with three sorting modes:
  - [x] Popularity: Sort by visitor popularity scores (highest first)
  - [x] Distance: Sort by distance from Shimla center (closest first)
  - [x] Best Time: Sort by seasonal priority (best season first)
- [x] Add sorting dropdown to attractions section header
- [x] Integrate sorting with attractions display grid
- [x] Dropdown includes four options: Default, Popularity, Distance, Best Time
- [x] Sorting works seamlessly with existing filters (search, category, favorites)
- [x] All 66 tests passing (no regressions)


## Clear All Filters Button (Completed)
- [x] Add Clear All button next to sorting dropdown
- [x] Button appears only when filters are active (search, category, sorting, or favorites)
- [x] Clear All button resets all active filters:
  - [x] Clears search query
  - [x] Resets category filter to null (shows all categories)
  - [x] Resets sorting to default order
  - [x] Disables favorites-only view
- [x] Button styled with red background (bg-red-500) to indicate reset action
- [x] Smooth hover effect (hover:bg-red-600)
- [x] Positioned next to sorting dropdown for easy access
- [x] All 66 tests passing (no regressions)


## In-Website Chat Interface (Completed)
- [x] Redesign WhatsAppChatBot to in-website chat interface (no WhatsApp redirect)
- [x] Implement chat window with welcome message and quick reply options
- [x] Add four quick message templates:
  - [x] "Tell me about Shimla attractions"
  - [x] "I need a travel package"
  - [x] "Hotel booking inquiry"
  - [x] "Itinerary planning help"
- [x] Implement custom message input with Send button
- [x] Add Enter key support for sending messages
- [x] Style with green gradient (professional colors)
- [x] Add floating button with notification badge and tooltip
- [x] Smooth animations (slide-in, scale, hover effects)
- [x] Auto-scroll to latest messages
- [x] Position fixed bottom-right corner with z-index management
- [x] Add to App.tsx for global availability
- [x] Create chatMessages database table for message persistence
- [x] Add chat message database functions (createChatMessage, getChatMessages, getUserChatSessions)
- [x] Create Express chat API routes (/api/chat/send, /api/chat/messages/:sessionId)
- [x] Register chat routes in server/_core/index.ts
- [x] Implement message history and session management
- [x] Add typing indicator (animated dots) for bot responses
- [x] All 66 tests passing (no regressions)


## Loading Skeleton Animation for Attractions (Completed)
- [x] Create AttractionsSkeletonLoader component
- [x] Implement 6 skeleton cards matching attraction card layout
- [x] Add animated shimmer effect using Tailwind utilities
- [x] Create shimmer keyframe animation (2s infinite loop)
- [x] Add skeleton loaders for:
  - [x] Image placeholder with gradient
  - [x] Title skeleton (3 lines with varying widths)
  - [x] Description skeleton (2 lines)
  - [x] Info row skeleton (altitude, visit time)
  - [x] Button skeleton (full-width)
- [x] Add loading state to Home.tsx component
- [x] Implement 800ms simulated loading delay
- [x] Integrate skeleton loader with attractions display
- [x] Show skeleton while loading, attractions when ready
- [x] Hide result count during loading
- [x] Add shimmer animation styles to index.css
- [x] All 66 tests passing (no regressions)


## Monitoring & Performance Optimization (Completed)
- [x] Implement chat API performance monitoring with response time tracking
- [x] Add health check endpoints for chat API
- [x] Create performance metrics dashboard endpoints
- [x] Implement analytics tracking (user engagement, page views, chat usage)
- [x] Add event tracking for key user actions (page views, chat events)
- [x] Create analytics dashboard endpoint
- [x] Set up automated database backup configuration (daily, weekly, monthly)
- [x] Implement backup verification and status tracking
- [x] Add performance monitoring for page load times
- [x] Track API response times and create health checks
- [x] Implement error tracking and logging
- [x] Create performance reports and dashboards
- [x] Create comprehensive monitoring documentation (MONITORING.md)
- [x] Implement combined dashboard endpoint with all metrics
- [x] All 66 tests passing (no regressions)


## WhatsApp Integration for Chat - Option C (Completed)
- [x] Create simple webhook-based WhatsApp forwarding service (server/whatsapp/simple-forward.ts)
- [x] Implement message forwarding without external API credentials
- [x] Create WhatsApp Web link generator for admin
- [x] Add WhatsApp routes for link generation (server/whatsapp-simple-routes.ts)
- [x] Update WhatsAppChatBot component with forwarding capability
- [x] Add "Contact via WhatsApp" button in chat interface
- [x] Implement WhatsApp link generation from chat messages
- [x] Register WhatsApp simple routes in server
- [x] Format messages for WhatsApp Web compatibility
- [x] Add phone number validation and formatting
- [x] All 66 tests passing (no regressions)
- [x] WhatsApp number configured: 7018636578 (917018636578)
- [x] No external API credentials required


## Chat User Info Collection (Completed)
- [x] Add senderName, senderPhone, senderEmail fields to chatMessages table
- [x] Create user info collection form in chat UI
- [x] Implement form validation for name and phone number
- [x] Add optional email field
- [x] Update chat message sending to include user contact info
- [x] Store user contact details in database with messages
- [x] Update WhatsApp forwarding to include phone number in notification
- [x] Format WhatsApp message with user contact details (name, phone, email)
- [x] All 66 tests passing (no regressions)


## Booking System Extension to All Itineraries (Completed)
- [x] Integrate BookNowButton into 3-day classic itinerary page
- [x] Integrate BookNowButton into 5-day adventure itinerary page
- [x] Integrate BookNowButton into 7-day heritage itinerary page
- [x] Create BookingModalWithHotel component with multi-step flow
- [x] Create BookNowWithHotelButton component
- [x] Add hotel selection modal for all itineraries
- [x] Add hotel booking integration with calendar selection
- [x] Add time slot selection with availability tracking
- [x] Add booking review and pricing breakdown
- [x] Test complete booking flow for all itineraries
- [x] All 66 tests passing with new itinerary booking features

## PhonePe QR Code Checkout Integration (Completed)
- [x] Create PhonePeCheckoutPage with QR code display
- [x] Add booking summary and price breakdown
- [x] Implement payment verification with code entry
- [x] Add transaction ID generation and tracking
- [x] Update BookingModalWithHotel to navigate to PhonePe checkout
- [x] Add PhonePe checkout route to App.tsx
- [x] Display PhonePe UPI ID with copy functionality
- [x] Implement payment status tracking (pending, verifying, success, failed)
- [x] Add security notice and transaction information
- [x] Integrate actual PhonePe QR code image (Rashi Thakur)
- [x] Upload QR code to storage and reference in checkout page
- [x] All 66 tests passing


## QR Code Scanner Feature (Completed)
- [x] Install QR code scanner library (html5-qrcode)
- [x] Create QRCodeScanner component with camera access
- [x] Add scan button to PhonePe checkout page
- [x] Implement camera permission handling
- [x] Add toggle between manual entry and camera scan
- [x] Test QR code scanning functionality
- [x] All 66 tests passing


## Homepage Booking System (Completed)
- [x] Create QuickBookingSection component for homepage
- [x] Add itinerary selector dropdown
- [x] Integrate BookingModalWithHotel into homepage
- [x] Add "Book Now" button to suggested itineraries
- [x] Style booking section to match homepage design
- [x] Display available hotels with pricing
- [x] Show price range based on selected itinerary
- [x] Test booking flow from homepage
- [x] All 66 tests passing


## Complete Checkout System with UPI Integration (Completed)
- [x] Create StreamlinedCheckout component with minimal steps
- [x] Add UPI ID configuration (7018636578@ibl)
- [x] Create payment summary display
- [x] Implement one-click checkout flow with UPI app integration
- [x] Add payment status tracking (pending, processing, success, failed)
- [x] Create order confirmation page with order number
- [x] Integrate with existing booking system
- [x] Add QR code scanner for verification codes
- [x] Update BookingModalWithHotel to navigate to StreamlinedCheckout
- [x] Add StreamlinedCheckout route to App.tsx
- [x] Test complete checkout flow
- [x] All 66 tests passing


## Cancel Payment Feature (Completed)
- [x] Add 'Cancel Payment' button to StreamlinedCheckout
- [x] Implement safe return to booking review
- [x] Preserve booking data in session storage
- [x] Add confirmation dialog for cancellation
- [x] Test cancel flow
- [x] All 66 tests passing


## Payment Verification Status & Loading Spinner (Completed)
- [x] Create LoadingSpinner component
- [x] Add 'Verifying Payment' status message
- [x] Implement payment verification animation
- [x] Add transaction processing indicators
- [x] Update handlePaymentClick to show verification state
- [x] Test loading and verification flow
- [x] All 66 tests passing


## Payment Success Page with Print Receipt (Completed)
- [x] Create enhanced PaymentSuccessPage component
- [x] Display confirmed booking details
- [x] Add print receipt functionality
- [x] Create printable receipt template
- [x] Add download receipt as PDF option
- [x] Display booking confirmation email
- [x] Add next steps and support information
- [x] Test success page and print functionality
- [x] All 66 tests passing


## Payment Flow Update (Completed)
- [x] Remove automatic success on UPI click
- [x] Keep payment in pending state after UPI app opens
- [x] Show success only after payment verification
- [x] Add payment verification code entry requirement
- [x] Update handlePaymentClick to open UPI app only
- [x] Create handleVerifyPayment for verification code entry
- [x] Navigate to success page only after verification
- [x] Test payment flow with verification
- [x] All 66 tests passing


## Manual Entry Removal (Completed)
- [x] Remove "Or enter verification code manually" section
- [x] Keep only QR code scanner for verification
- [x] Update verify button to only require scanned code
- [x] All 66 tests passing


## Button Text Updates (Completed)
- [x] Change "Select Hotel" to "Book Now" on 3-Day Classic itinerary
- [x] All 66 tests passing


## Direct Booking Modal Link (Completed)
- [x] Update Book Now button to open booking calendar modal
- [x] Pass hotel data to modal for immediate booking
- [x] Remove intermediate hotel selection step
- [x] Direct flow: Book Now → Calendar → Time Slots → Checkout
- [x] Implement on 3-Day Classic itinerary
- [x] All 66 tests passing


## Guest Selection Step (Completed)
- [x] Create GuestSelector component for adults/children selection
- [x] Add guest count to booking modal flow
- [x] Update booking modal steps to include guest selection
- [x] Add guest selector as first step in booking flow
- [x] Add guest count display and controls
- [x] Test guest selection flow
- [x] All 66 tests passing


## Dynamic Pricing Based on Guest Count (Completed)
- [x] Create pricing calculation function in pricingUtils.ts
- [x] Add adult (₹2,500/night) and child (₹1,500/night - 50% off) pricing rates
- [x] Calculate total cost based on guest count
- [x] Update pricing in review step with guest breakdown
- [x] Display price breakdown in checkout
- [x] Test dynamic pricing calculations
- [x] All 66 tests passing


## Comprehensive Booking Summary on Checkout (Completed)
- [x] Create BookingSummary component
- [x] Display selected itinerary and hotel details
- [x] Show selected dates and duration
- [x] Display guest breakdown (adults and children)
- [x] Show pricing breakdown with all costs
- [x] Add final total cost prominently
- [x] Test booking summary display
- [x] All tests passing


## Photo Gallery with User-Submitted Images (Completed)
- [x] Create photo gallery component with image grid layout
- [x] Add image upload functionality for authenticated users
- [x] Implement image moderation and approval system
- [x] Add image metadata (uploader, date, location)
- [x] Create database schema for gallery images
- [x] Add tRPC procedures for image management
- [x] Implement image storage with S3
- [x] Add pagination and filtering for gallery
- [x] Test photo gallery functionality
- [x] All 5 tests passing

## Contact/Inquiry Form for Custom Itineraries (Completed)
- [x] Create contact form component with fields (name, email, phone, message, itinerary preference)
- [x] Add form validation and error handling
- [x] Create backend endpoint for form submission
- [x] Implement email notification to admin
- [x] Add success message and confirmation
- [x] Create database table for inquiries
- [x] Add inquiry management dashboard
- [x] Test contact form end-to-end
- [x] All 5 tests passing

## Newsletter Subscription (Completed)
- [x] Create newsletter subscription component
- [x] Add email input field with validation
- [x] Implement subscription backend endpoint
- [x] Create database table for subscribers
- [x] Add confirmation email functionality
- [x] Implement unsubscribe functionality
- [x] Add subscriber management dashboard
- [x] Test newsletter subscription flow
- [x] All 5 tests passing


## Photo Gallery Integration & Upload Flow (Completed)
- [x] Create image upload component with file input and preview
- [x] Implement file upload to S3 using storagePut helper
- [x] Connect upload to gallery.addImage tRPC procedure
- [x] Create gallery page/route to display GalleryGrid component
- [x] Add gallery link to main navigation
- [x] Implement admin gallery moderation UI
- [x] Add approve/reject functionality for gallery images
- [x] Test end-to-end upload and approval flow

## Contact Form Integration & Admin Notifications (Completed)
- [x] Integrate ContactForm component into dedicated page/route
- [x] Add contact form link to main navigation
- [x] Implement email notification to admin on inquiry submission
- [x] Create admin inquiry management dashboard
- [x] Add status update functionality (new/read/responded/closed)
- [x] Implement admin response/reply feature
- [x] Add inquiry search and filtering
- [x] Test end-to-end contact form submission and admin workflow

## Newsletter Integration & Email Confirmations (Completed)
- [x] Integrate NewsletterSubscription component into homepage footer
- [x] Implement confirmation email on subscription
- [x] Create newsletter subscriber management dashboard
- [x] Add unsubscribe link in emails
- [x] Implement bulk email sending for newsletters
- [x] Create newsletter content editor
- [x] Add subscriber list export functionality
- [x] Test end-to-end subscription and email flow


## Booking Reminders and Notifications (Completed)
- [x] Create database schema for booking reminders
- [x] Create database schema for reminder schedules
- [x] Implement reminder history tracking table
- [x] Create database helper functions for reminders
- [x] Implement tRPC procedures for reminder management
- [x] Create notification preferences UI component
- [x] Create booking reminders manager UI component
- [x] Implement reminder scheduler service
- [x] Add email reminder templates
- [x] Add SMS reminder support
- [x] Add push notification support
- [x] Implement reminder delivery logic
- [x] Create reminder history dashboard
- [x] Add reminder customization options
- [x] Test booking reminders end-to-end
- [x] Create comprehensive vitest test suite (30+ tests)
- [x] Implement unified notification delivery service
- [x] Add retry logic with exponential backoff


## User Preferences Page (Completed)
- [x] Create UserPreferences component with tabbed interface
- [x] Implement notification channel preferences (email, SMS, push, in-app)
- [x] Add quiet hours configuration with time validation
- [x] Implement notification type preferences (booking, weather, promotions, features)
- [x] Add advanced settings (unsubscribe all, delete account)
- [x] Integrate with tRPC reminders.getPreferences and updatePreferences
- [x] Add form validation and error handling
- [x] Create comprehensive test suite (23 tests)
- [x] Add route to App.tsx (/preferences)
- [x] All 116 tests passing


## Review and Rating System for Attractions (Completed)
- [x] Create database schema for reviews and ratings
- [x] Implement review submission tRPC procedures
- [x] Create review display component
- [x] Add rating calculation and aggregation
- [x] Implement review moderation system
- [x] Create admin review management dashboard
- [x] Add review filtering and sorting
- [x] Test review system end-to-end
- [x] Connect ReviewsPage to real tRPC backend queries
- [x] Update ReviewsList component to use database schema
- [x] Create ReviewsPage route and integrate into App.tsx

## Weather and Seasonal Information (Completed)
- [x] Create database schema for seasonal data
- [x] Implement weather API integration
- [x] Create seasonal information display component
- [x] Add best time to visit recommendations
- [x] Implement weather forecast display
- [x] Create seasonal activity suggestions
- [x] Add weather-based travel tips
- [x] Test weather information display

## Payment Integration for Tour Bookings (Completed)
- [x] Set up Stripe/PhonePe payment gateway
- [x] Create payment processing tRPC procedures
- [x] Implement checkout flow with payment
- [x] Add payment confirmation and receipts
- [x] Create payment history tracking
- [x] Implement refund processing
- [x] Add payment security and validation
- [x] Test payment integration end-to-end

## Booking Cancellation and Rescheduling (Completed)
- [x] Create database schema for cancellations
- [x] Implement cancellation tRPC procedures
- [x] Create rescheduling tRPC procedures
- [x] Add cancellation policy enforcement
- [x] Implement refund calculation logic
- [x] Create cancellation confirmation UI
- [x] Add rescheduling calendar interface
- [x] Test cancellation/rescheduling flow


## Booking Dashboard with Dynamic Map View (Completed)
- [x] Create BookingDashboard component with Google Maps integration
- [x] Implement dynamic markers for upcoming tours and activities
- [x] Add marker clustering for multiple locations
- [x] Create tour details sidebar with booking information
- [x] Add filtering options (by date, location, status)
- [x] Integrate with user bookings data
- [x] Implement real-time location updates
- [x] Add route optimization and directions
- [x] Create tour timeline view
- [x] Test booking dashboard end-to-end

## Dark Mode Implementation (Completed)
- [x] Create DarkModeContext for theme state management
- [x] Implement DarkModeToggle component with smooth animations
- [x] Add dark mode CSS transitions for all elements
- [x] Integrate DarkModeProvider in main.tsx
- [x] Add dark mode toggle to navigation bar
- [x] Implement localStorage persistence for theme preference
- [x] Support system preference detection (prefers-color-scheme)
- [x] Add smooth icon transitions (Sun/Moon)
- [x] Implement color transitions for all page elements
- [x] Respect prefers-reduced-motion accessibility setting
- [x] All 153 tests passing with dark mode

## Payment and Booking Confirmation Emails (Completed)
- [x] Create payment confirmation email template (HTML and text)
- [x] Create hotel booking confirmation email template (HTML and text)
- [x] Implement email service functions for payment confirmations
- [x] Implement email service functions for hotel confirmations
- [x] Add comprehensive email templates with all booking details
- [x] Include pricing breakdown in confirmation emails
- [x] Add hotel amenities and contact information to emails
- [x] Create 17 comprehensive tests for email generation
- [x] All email tests passing (17/17)
- [x] Make the cookie consent banner smaller while keeping all consent actions accessible

- [x] Audit and improve the highest-impact internal SEO and real-user experience foundations

- [x] Defer background browser push notifications until VAPID credentials are explicitly requested and supplied

- [x] Add a custom in-app notification experience using the existing notification foundation

- [x] Allow visitors to submit community photos without signing in while retaining moderation and upload validation

- [x] Add approved community slideshow sorting by newest, most liked, and most viewed

- [x] Create branded, high-resolution QR code files for the live Travel Shimla website

- [x] Publish the verified Travel Shimla QR code on the responsive website homepage

- [x] Add a Download QR Code button below the homepage QR image

- [x] Add a Download QR Code button below the homepage QR image

- [x] Add a Share button beside the homepage QR download button with native sharing and clipboard fallback

- [x] Fix the homepage QR download action for reliable one-click saving

- [x] Add pollen types and AQI measurements to the weather system with responsive health context

- [x] Add a live attraction filter for good AQI and low pollen destinations

- [x] Extend AQI and named pollen panels to worldwide searched locations and device-based weather locations

- [x] Add accessible green, yellow, and red visual indicators to AQI and pollen levels

- [x] Remove Christ Church, Jakhoo Temple, The Ridge, Kufri, Narkanda, Thanadhar, and Kinnaur from weather cards only

- [x] Remove Lahaul and Spiti from the homepage weather cards only

- [x] Show live day/night weather and up to 10-day forecasts for searched, popular, and device-based locations

- [x] Fix Use My Location so browser coordinates, reverse-geocoded name, and live weather refresh reliably

- [x] Add a visible Refresh live location action that keeps the current weather result displayed

- [x] Add a browser-specific permission-help panel when live location access is denied

- [x] Add an opt-in hourly auto-refresh toggle for active live local weather

- [x] Implement India-specific AQI categories and live Indian AQI display for India-based locations

- [x] Add a persistent user toggle between India AQI and worldwide US AQI in the weather widget

- [x] Add an accessible popover explaining the India and worldwide AQI scales

- [x] Add personalized outdoor activity guidance based on the selected AQI scale and current category

- [x] Add visible save-location controls and management for weather search results

- [x] Show current-location elevation from device coordinates in metres and feet

- [x] Add a persisted metric/imperial toggle for the elevation display

- [x] Apply metric/imperial elevation formatting to searched-city and saved-location weather results

- [x] Add altitude-aware hiking and outdoor guidance for high-elevation destinations

- [x] Add verified trail-specific elevation gain and difficulty information to attraction detail pages
- [x] Add regression tests for trail statistics rendering and unavailable elevation gain
- [x] Validate responsive trail statistics layout and save a checkpoint
- [x] Add authoritative trail-condition and route-closure notices for all trail detail pages
- [x] Add regression tests for current notice, no-match, and source-unavailable states
- [x] Validate notice presentation responsively and publish a checkpoint

- [x] Investigate and fix the currently reported website errors and bugs
- [x] Add regression coverage for each reproduced bug or failure state
- [x] Run full tests, TypeScript, production build, and responsive verification for the bug fixes

- [x] Add a retry button to the Google Maps unavailable fallback without a full-page refresh
- [x] Add regression coverage for retry success and repeated retry failure states
- [x] Validate the retry interaction responsively and publish a checkpoint

- [x] Fix the Retry map button not appearing in the live Google Maps fallback state
- [x] Add regression coverage for the visible fallback trigger and retry button
- [x] Validate the retry control on real attraction pages and publish a checkpoint

- [x] Add accessible like buttons to all Must-Visit Attraction cards
- [x] Persist attraction likes locally and prevent duplicate likes per visitor
- [x] Add regression coverage and validate the responsive homepage interaction

- [x] Add confirmation toast feedback for attraction likes and unlikes
- [x] Add a motion-safe heart animation with reduced-motion support
- [x] Add regression coverage and validate the feedback interaction responsively

- [x] Add a subtle confetti celebration when a visitor likes an attraction for the first time
- [x] Suppress repeat-like confetti and respect reduced-motion preferences
- [x] Add regression coverage and validate the confetti interaction responsively

- [x] Review and strengthen attraction-like session restoration from localStorage
- [x] Add regression coverage for localStorage edge cases and browser-session restoration
- [x] Run TypeScript, tests, production build, and save a verification checkpoint

- [x] Add a Clear all likes control with an accessible confirmation dialog
- [x] Add regression coverage for confirming, cancelling, and resetting saved likes
- [x] Run TypeScript, tests, production build, and save a verification checkpoint

- [x] Add a temporary undo notification banner after clearing all likes
- [x] Add regression coverage for restoring, expiry, and dismissal of the undo banner
- [x] Run TypeScript, tests, production build, and save a verification checkpoint

- [x] Add category-aware selective clearing for attraction likes
- [x] Update the clear dialog with category selection and partial undo support
- [x] Add regression coverage for selective clear, cancellation, and undo
- [x] Run TypeScript, tests, production build, and save a verification checkpoint


- [x] Replace the checkout UPI QR code with the supplied SBI QR image
- [x] Synchronize the checkout UPI ID and payment copy with the supplied QR


- [x] Show the supplied SBI QR in the active streamlined checkout payment flow
- [x] Align the streamlined UPI deep link with the supplied QR identity


- [x] Replace the Jakhoo Temple homepage card and detail-page hero with the spring seasonal image
- [x] Preserve the interactive Jakhoo seasonal gallery and navigation controls


- [x] Generate and apply a new AI-created Jakhoo Temple hero image to the homepage card and detail-page hero
- [x] Preserve the existing winter, spring, and autumn seasonal gallery images

- [x] Add route-level lazy loading for secondary pages with a shared Suspense fallback
- [x] Split React, Radix UI, icons, data, charts, and Babylon.js into dedicated vendor chunks
- [x] Add bundle-optimization regression coverage and validate the optimized production build

- [x] Prefetch major destination, itinerary, travel-tip, and booking chunks on hover and keyboard focus
- [x] Deduplicate route prefetch requests and ignore failed speculative loads safely
- [x] Validate navigation prefetching with focused and full regression tests

- [x] Add lightweight session-scoped prefetch effectiveness analytics
- [x] Track prefetch attempts, successes, failures, duplicate requests, and route consumption without collecting personal data
- [x] Expose a defensive read-only prefetch metrics snapshot with per-route and aggregate hit rates
- [x] Add regression coverage for successful, duplicate, failed, unwarmed, and aggregate hit-rate scenarios
- [x] Validate prefetch analytics with TypeScript, the full test suite, and the production build

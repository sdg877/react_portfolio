# Personal Portfolio

Completed: March 2025
Major Updates: November 2025, September 2026 & December 2026
Live Site: [sylviadrakegill.com](https://www.sylviadrakegill.com/)

---

## Description

This personal portfolio was built using React to showcase my projects, skills, and background as a software developer. Designed with modularity and clean UI/UX principles in mind, the platform provides potential employers and visitors with an interactive look into my technical proficiency, design aesthetic, and engineering capabilities.

---

## Key Features & Major Updates

### December 2026 Update
*   Photo Gallery Filters: Added category, month, and year filters to the photo gallery, with filter and view preferences saved between visits.
*   Thumbnail Performance: Introduced a build script (using Sharp) that generates compressed, resized thumbnails, so the thumbnail strip loads small images instead of full-resolution photos.
*   Stable Slideshow Layout: Fixed-height image frame so landscape and portrait photos display at consistent dimensions without shifting the page layout.

### September 2026 Update
*   Interactive Photo Gallery & World Map: Introduced an interactive Leaflet-powered world map integrated with custom map pins matching the site's design palette. Clicking a pin isolates photos taken at that location into popups featuring thumbnail grids and an interactive lightbox overlay (equipped with keyboard/touch navigation and date/location metadata).
*   Streamlined UI & Custom Controls: Added collapsible view toggles that automatically context-switch between the map view and the main photo gallery, streamlining filter visibility.

### November 2025 Update
*   Dynamic Data Management: Refactored project data handling from static components into a centralized, dynamic structure for improved scalability and easier maintenance.
*   Combined Background & Skills: Consolidated background information and technical skills into a unified, cohesive layout.
*   Live Weather Widget & Details: Integrated location-based weather fetching (with automatic fallback to London if location permissions are denied). Features a quick-view widget alongside hourly and daily breakdown popups.
*   GitHub Contribution Graph: Integrated a dynamic GitHub contribution graph using GraphQL to showcase real-time commit activity.
*   New Pages & Security: Added a dedicated Services page, a custom 404 Error page, and implemented a honeypot field on the contact form to eliminate spam submissions via EmailJS.

### Core Site Features
*   Light / Dark Mode: Toggle with automatic system preference detection and theme persistence.
*   Contact & Notifications: EmailJS contact form integration backed by instant toast notifications (react-toastify).
*   Animations: High-performance smooth transitions powered by Framer Motion.
*   Responsive Design: Mobile-first layout optimized for all device sizes.

---

## Technologies Used

*   Frontend: React, JavaScript (ES6+), HTML5, CSS3 / CSS Modules
*   Mapping & Location: Leaflet, React-Leaflet, OpenStreetMap API
*   APIs & Data Fetching: Axios, GraphQL (GitHub API), Open-Meteo API
*   Animations & UI Utilities: Motion (Framer Motion), React Toastify, Lucide React / React Icons
*   Image Processing: Sharp (thumbnail generation)
*   Services & Environment: EmailJS, Dotenv

---

## Engineering Highlights & Learnings

*   State & Context Management: Managed complex UI state flows across multi-view galleries, lightboxes, weather modal popups, and theme switches.
*   Third-Party Integrations: Handled multi-API synchronization (Open-Meteo, OpenStreetMap, Leaflet, and GitHub GraphQL) with graceful fallback handling for denied browser permissions.
*   Spam Prevention & Form Security: Designed honeypot logic to reduce automated contact form spam without degrading user experience.
*   Performance & Asset Loading: Generated lightweight thumbnails at build time and lazy-loaded the thumbnail strip, keeping full-resolution images for the main slideshow and lightbox only.

---

## Running Locally

```bash
npm install
node scripts/make-thumbs.js   # generate gallery thumbnails
npm start
```

Run `node scripts/make-thumbs.js` again whenever new photos are added to `src/Assets/Images/Gallery`.

---

## Future Improvements

*   Add a dedicated tech blog to document development learnings and project case studies.
*   Introduce multi-language support (i18n).
*   Continue refining accessibility (WCAG compliance) and performance metrics.
# Project Specification: "TrustCycle" - Static Corporate Portfolio Website

## 1. Role & Objective
Act as a Creative Frontend Developer and 3D Specialist. Build a static, high-performance single-page website (SPA) for a premium waste disposal company.
*Constraint:* This is a static site (no backend). The goal is to convert visitors into clients by visually demonstrating our high-tech process and building extreme trust through design.

## 2. Content & Section Requirements

### A. Hero Section: The Hook
•⁠  ⁠*Headline:* "Disposal You Can Verify. Trust You Can See."
•⁠  ⁠*Visual:* Full-screen 3D experience (details below).
•⁠  ⁠*CTA:* Two buttons: "Schedule Pickup" (Links to a contact form/WhatsApp) and "Emergency Service" (Red button, ⁠ tel: ⁠ link).

### B. Feature Showcase (Grid Layout)
•⁠  ⁠*Video Assurance:* Instead of a live login, show a looped high-quality demo video of a package being recycled with a mock UI overlay showing "Verified by [Staff Name]." Text: "Every disposal is recorded for your peace of mind."
•⁠  ⁠*Live Status Demo:* A static interactive graphic. When the user hovers over "Step 1," "Step 2," "Step 3," the graphics change to explain how the real-time tracking will work when they hire us.
•⁠  ⁠*Missed Pickup Guarantee:* A bold typography section explaining our "Auto-Recovery Promise."

### C. "Emergency Response" Section
•⁠  ⁠*Design:* A "Dark Mode" strip that grabs attention.
•⁠  ⁠*Content:* "Hazards don't wait. Neither do we."
•⁠  ⁠*Interaction:* A pulsing "Call Now" button that follows the user on mobile screens.

### D. Trust & Staff
•⁠  ⁠*Static Team Cards:* High-res photos of staff with 3D tilt effects on hover. Show badges like "Hazmat Certified" and "5-Year Veteran."
•⁠  ⁠*Certifications:* A scrolling marquee (infinite loop) of ISO certifications and environmental partner logos.

## 3. Tech Stack (Static Optimized)

•⁠  ⁠*Core Framework:* *React (Vite)* - for a lightweight, fast static build.
•⁠  ⁠*Routing:* *React Router* (if multi-page) or simple scroll navigation.
•⁠  ⁠*Styling:* *Tailwind CSS* - for layout and typography.
•⁠  ⁠*UI Animations:* *Framer Motion* - for standard DOM animations (fading text, sliding buttons).
•⁠  ⁠*Icons:* *Lucide React*.
•⁠  ⁠*Forms:* *EmailJS* or *Formspree* - (Crucial: allows you to receive contact form submissions via email without a backend).

## 4. Three.js & Animation Strategy

We need to use *React-Three-Fiber (R3F)* to make the site feel premium without slowing it down.

*Concept 1: The "X-Ray" Hero (Interactive)*
•⁠  ⁠*Object:* A 3D waste bin or shipping container in the center.
•⁠  ⁠*Interaction:* As the user moves their mouse, the container becomes semi-transparent (X-ray shader), revealing organized, segregated recyclables inside.
•⁠  ⁠*Meaning:* Symbolizes our transparency. Nothing is hidden.

*Concept 2: The Scroll-Triggered Journey*
•⁠  ⁠*Background:* A 3D path (using ⁠ Three.js CatmullRomCurve3 ⁠) that winds down the page.
•⁠  ⁠*Camera:* As the user scrolls down the HTML page, the 3D camera moves along this path, passing by 3D floating icons representing "Pickup," "Transport," and "Recycling Plant."
•⁠  ⁠*Library:* Use *ScrollControls* from ⁠ @react-three/drei ⁠ to sync the HTML scrollbar with the 3D camera.

## 5. Deliverables
1.  Setup a *Vite + React + TypeScript* project structure.
2.  Install ⁠ three ⁠, ⁠ @types/three ⁠, ⁠ @react-three/fiber ⁠, ⁠ @react-three/drei ⁠, and ⁠ framer-motion ⁠.
3.  Create the *Hero Component* with the "X-Ray Bin" effect described above.
4.  Create a responsive *Navbar* that floats above the 3D canvas.
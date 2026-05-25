# Chris Bodybuilding Blog Implementation Plan

## Overview
A modern, mobile-first bodybuilding site and blog with a synthwave/retro-futuristic aesthetic.

## Tech Stack
- **Framework:** Astro (Static Site Generation)
- **CMS:** Decap CMS (Git-based, stored in `/public/admin/`)
- **Styling:** Vanilla CSS with custom synthwave tokens
- **Hosting:** Netlify
- **Forms:** Netlify Forms

## Design System
- **Background:** `#050505` (Deep Black)
- **Primary Accent:** `#ff00ff` (Neon Magenta)
- **Secondary Accent:** `#00ffff` (Neon Cyan)
- **Typography:** Bold, clean headers and accessible body text.

## Page Map
- **Home:** Hero section, Featured Posts, Prep Log ticker.
- **Blog:** Listing of all public posts.
- **About:** Personal brand story.
- **Coaching:** (Hidden for launch).
- **Contact:** Netlify Form.

## Content Models
- **Blog Posts:** Title, Date, Image, Body, Tags, Visibility.
- **Prep Logs:** Date, Weight, Weeks Out, Photos, Notes.

## Next Steps
1. Scaffold Astro file structure.
2. Build global synthwave CSS theme.
3. Setup Decap CMS configuration.
4. Implement Home Page Hero.
5. Setup Blog and Prep Log listing pages.
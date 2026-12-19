AK STUDY POINT - WORKING STATIC WEBSITE
========================================
UPLOAD STRUCTURE (IMPORTANT)
1. Extract this ZIP.
2. Open your GitHub repository: ak-study-point
3. Upload the CONTENTS of this folder directly into the repository root.
4. Do not upload the outer folder itself.
5. Keep index.html, style.css, app.js and logo.svg together at the top level.
6. Commit changes. Cloudflare Pages should automatically deploy.

CLOUDFLARE PAGES SETTINGS
- Framework preset: None
- Build command: leave EMPTY
- Build output directory: /
- Root directory: /
If Cloudflare's output directory field does not accept /, use . (dot).

WHAT WORKS
- Multi-page responsive website and navigation
- Mobile menu
- Study material search/filter (sample entries)
- Contact form opens the visitor's email app; it does not store messages
- Calculator, digital clock and external dictionary search
- Back-to-top button

IMPORTANT LIMITATIONS
This is a static front-end website. It does NOT yet include a secure admin login,
database, PDF upload/storage, analytics, or server-side contact form. Do not use
admin pages from the previous package as if they were connected. A real admin
system requires backend configuration and secure secrets.
No student login is included.

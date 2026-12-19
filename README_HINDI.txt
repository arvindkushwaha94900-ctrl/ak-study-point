AK STUDY POINT — COMPLETE WEBSITE PACKAGE
Brand: AK Study Point
Founder: Arvind Kushwaha | Founder & Educator
Tagline: Your Learning, Your Success.
Live domain target: https://ak-study-point.pages.dev

IS PACKAGE MEIN KYA HAI
- Responsive multi-page website: Home, About, Study Material, Subjects, Exam Preparation, Blog, Learning Tools, Contact, Privacy Notice.
- Correct AK logo (old incorrect M logo replaced).
- Mobile navigation, search/filter, local bookmarks, reading preferences, font size, high contrast.
- Calculator, unit converter, digital clock, English dictionary lookup.
- PDF reader view (browser download/screenshot ko poori tarah block nahi kiya ja sakta).
- Cloudflare Pages Functions backend source.
- Secure admin login: password PBKDF2 hash, HttpOnly Secure session cookie.
- Admin content CRUD: add/edit/delete notes, subjects, articles, updates, FAQs, exam resources.
- Contact form database storage.
- Basic page-view analytics.
- Optional PDF upload to Cloudflare R2 (15 MB max per PDF).
- D1 SQL migration, robots.txt, sitemap.xml.

IMPORTANT — YE AUTOMATICALLY CONFIGURE NAHI HOTA
GitHub par files upload aur Cloudflare par deploy karna static site ke liye enough tha. Ab secure admin/database/PDF upload chalane ke liye Cloudflare mein D1 + R2 bindings configure karna hoga. Is package ko upload karne se admin apne aap active nahi hota.

GITHUB UPDATE
1. ZIP extract karo.
2. Is folder ke andar ki SAARI files aur folders (functions, migrations samet) GitHub repository ke root par upload karo.
3. Existing same-name files replace/overwrite karo; index.html, app.js, style.css, logo.svg, baaki HTML pages, functions/ aur migrations/ sab upload hone chahiye.
4. Commit changes. Cloudflare Pages connected GitHub se automatic deploy karega.
5. Deploy complete hone ke baad website refresh karo.

CLOUDFLARE BACKEND SETUP (OWNER ACTION REQUIRED)
A. D1 database:
1. Cloudflare Dashboard > Workers & Pages > D1 SQL Database > Create database.
2. Name: ak-study-point-db.
3. Database ke Console/SQL page mein migrations/0001_init.sql ka poora SQL paste karke execute karo.
4. Pages project ak-study-point > Settings > Functions > D1 database bindings > Add binding.
5. Variable name: DB. Database: ak-study-point-db. Save. Naya deployment trigger karo.

B. Secure one-time admin setup:
1. Cloudflare Pages project > Settings > Variables and Secrets > Add secret.
2. Name: ADMIN_SETUP_KEY. Value: ek lamba random secret banao (kam se kam 32 random characters). Is secret ko kisi ke saath share mat karo aur ChatGPT mein paste mat karo.
3. Save and redeploy.
4. Open https://ak-study-point.pages.dev/admin-setup.html
5. Apna admin email, strong unique password (12+ characters), aur ADMIN_SETUP_KEY enter karke account create karo.
6. Account banne ke baad Cloudflare mein ADMIN_SETUP_KEY ko delete/rotate karo. Setup endpoint existing admin ke baad dobara account create nahi karega.
7. Admin login: https://ak-study-point.pages.dev/admin.html

C. Optional PDF storage:
1. Cloudflare Dashboard > R2 Object Storage > Create bucket: ak-study-point-files.
2. Pages project > Settings > Functions > R2 bucket bindings > Add binding.
3. Variable name: FILES. Bucket: ak-study-point-files. Save and redeploy.
4. Admin dashboard mein content add/edit karte waqt PDF upload field use karo (max 15 MB).
5. Agar R2 setup nahi kiya, PDF upload unavailable rahega; external HTTPS PDF URL use kar sakte ho.

D. Deployment settings:
- Framework preset: None
- Build command: blank
- Build output directory: / (or dashboard's root/default for repository)
- Root directory: blank
- Ensure Functions/ folder is included in GitHub repository root.

ADMIN FEATURES
- Login, logout, session check.
- Add/edit/delete: Study note, Subject, Blog article, Latest update, FAQ, Exam resource.
- Publish/draft control.
- PDF upload if R2 is configured.
- Contact message inbox.
- Basic page-view analytics.

HONEST LIMITATIONS
- Website hosting and D1/R2 free quotas depend on Cloudflare's current plan and can change. Free unlimited storage/traffic is not promised.
- PDF upload needs R2; no backend works until DB and bindings are configured.
- Read-only PDF display cannot prevent screenshots, browser saving, or copying in all circumstances.
- Social accounts are not fabricated; add real links only after creating official accounts.
- Founder photo has not been inserted because a usable original photo file is not present in this package. Current profile uses AK monogram.
- Initial study subjects are category starters, not complete verified chapter notes. Admin must publish checked educational content. Do not publish copied copyrighted textbook material without permission.
- Analytics is basic page-view counting, not a full tracking suite.
- No student accounts, online tests, notification bell, or student publishing (as requested).
- Contact submissions are stored in D1 once configured; add a retention/deletion process and update privacy notice before collecting real personal data.
- Security hardening such as rate limiting, backups, audit logs, and account recovery should be added before high-traffic production use.

PRIVACY
The site stores bookmarks/preferences/history in the visitor's own browser local storage. Contact messages and admin content are stored in Cloudflare D1 after setup. PDF files are stored in Cloudflare R2 after setup. Keep admin credentials private.

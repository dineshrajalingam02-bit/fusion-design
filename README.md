# FDC Designz and Constructions

Original, lightweight, multi-page static website. Runs on ordinary static hosting or XAMPP without a JavaScript framework or production dependencies.

Local preview: **http://localhost/fusion-design/**

## Pages

- `index.html`: Home
- `about.html`: About and approach
- `team.html`: Nine client-supplied team members and roles
- `mission.html`: Sustainability mission and guiding principles
- `services.html`: Architecture, construction, interiors, and HVAC, with four sectors under each
- `projects.html`: Filterable client-supplied project collection
- `projects/*.html`: 28 project galleries and three clearly labelled archived stock concepts
- `contact.html`: Client contact links, two office addresses, and local inquiry review/download
- `preview-notes.html`: Preview disclosures and image credits
- `404.html`: Custom error page

## Editing

Edit `content.mjs` for company details, team, offices, services, and studio copy. `client-portfolio.mjs` contains the supplied project collection, image dimensions, and source links; its assets are in `assets/client/`. Edit shared templates in `tools/build.mjs`. Run `npm run build` to regenerate the HTML. Node.js is required only for regeneration. No dependency installation is needed to build or serve the website.

The client-supplied `FUSION WEBSITE RDMP.docx` provides the current company copy, three homepage slide messages, service order, nine team members, mission, and contact details. Wording has been refined for the website. The Bengaluru office was removed at the user’s request; only Chennai and Hosur office addresses are published. The supplied `FOR WEBSITE-20261221T123442Z-1-001.zip` contains 102 images (99 unique files after hash deduplication), with selected images retained after the requested project removals. The retained commercial, architecture, and upcoming-project galleries are included. The later client-supplied Drive folder adds all 425 photos from 22 construction and interior project folders, including 163 HEIC/HEIF images converted to browser-compatible JPEG. The existing OMR gallery is merged with its matching source folder. The website now has 28 project galleries and 441 unique archive images, with responsive thumbnails. Only explicit source labels determine status: on-site sets are Ongoing, completed-site sets are Completed, and other albums retain their discipline without an invented status. Gallery subheadings preserve On Site, Completed Site, Renders, and Design Studies groupings. Videos are not part of the photo import. Removed project records and image metadata are archived locally under review/. Archive paths and original hashes are recorded in `client-portfolio.mjs`. Photographs and visualisations are presented without invented completion dates. The first two homepage slides now use `assets/banner/Futuristic Villa at Twilight.png` and `assets/banner/Futuristic Organic Villa with Lagoon Pool.png`, respectively, through optimized JPEG variants. The six-second autoplay, 1.6-second fade, studio folds, and About tabs remain in use. The supplied `3rd Slide.jpg` replaces the third homepage photograph. Original service descriptions retain two lines, four sectors under every service, and Construction content left/image right on desktop.

Shared design tokens are at the top of `assets/site.css`. The updated design follows the supplied dark reference: charcoal backgrounds, gold accents, geometric uppercase headlines, a vertical hero title, offset photographs, and overlapping panels. About, Services, Projects, and Contact share this same dark hero composition, replacing their earlier pale banners. Project details use offset photographs and overlapping title panels; services and the inquiry form use matching dark panels and gold rules. Mobile layouts stack the title panel and photograph. Montserrat is self-hosted under the SIL Open Font License, included with the assets. The gold accent follows the supplied logo.

Project images have 640px and larger variants with `srcset`, explicit dimensions, eager loading for primary images, and lazy loading below the first section. All essential content, navigation, project links, and direct image links remain available without JavaScript. Filters, the mobile disclosure menu, gallery dialog, and inquiry review progressively enhance the static documents. Reduced-motion preferences disable animations.

`site.logo` points to `assets/fusions-logo.png`, a transparent web version prepared from the supplied gold mark using the built-in image tool. Header and footer pair the mark with the company name. The accent is now gold. Preparation details and the exact prompt are recorded in `review/logo-preparation.json`. A favicon is omitted because the detailed gradient mark has not been verified at small sizes.

The Windows environment had no working Python runtime, so the UI/UX skill's searchable database could not run. The implementation follows its supplied accessibility and responsive-layout guidance directly.

## Inquiry form

The form is deliberately preview-only. It validates required fields and email format, displays an editable review, and downloads a plain text brief. It does not transmit data, store personal information, or claim to have sent an inquiry. With JavaScript disabled, the review action remains disabled and an explanation is shown.

To activate delivery:

1. Confirm the recipient and whether email or a CRM should receive inquiries.
2. Add a secure server endpoint or approved form provider. Keep credentials on the server.
3. Validate and limit inputs on the server, add spam protection and rate limiting, and define retention.
4. Approve the privacy notice and any consent requirements.
5. Replace preview feedback with real pending, delivered, and failed states; test delivery and failure handling.

Client-supplied phone, email, WhatsApp, and office details are populated in `content.mjs`. Address links open Google Maps searches. These direct contact links work independently of the draft form. Adding contact details does not activate form delivery.

## Photography and reference

The initial brief linked the light reference. The later user-supplied `reference/` capture contains the dark homepage, its stylesheet and dependencies, and an About page with unresolved original asset paths. The redesign follows this supplied dark art direction. Its vertical title, offset hero image, overlapping caption, folding studio panels, uppercase headings, tabbed About introduction, and large footer inform the updated layout. The implementation uses original HTML/CSS/JS and the previously downloaded licensed illustrative photography; it does not execute or ship the captured template scripts as FDC assets.

Run `node tools/audit-reference.mjs` to inventory all 85 captured assets, the two HTML pages, source mappings, checksums, section structures, and missing local references. Results are saved in `review/reference-audit.json`. A snapshot of the previous light version is retained in `review/before-redesign/`. The website is not claimed to be a pixel-identical copy: photography and unverified business content differ, and rendered visual comparison remains blocked by the browser tool.

Supporting stock images were downloaded from Unsplash. Their identifiers and descriptions are in `content.mjs`, with source links on `preview-notes.html`. They remain illustrative imagery in homepage and editorial sections. Archived concepts are explicitly labelled as stock studies. Client-supplied project images are separate, grouped by their source folders, and recorded in `client-portfolio.mjs`. Upcoming Goa Villas and Resto Bar entries retain their supplied status. Large client images are limited to 1920px on their longest edge, with responsive thumbnails and correct intrinsic dimensions.

## Verification

Run `npm ci` to install the development-only DOM test library, then:

```text
npm run build
npm run check
node tools/check.mjs --http
```

The last command expects XAMPP at the local preview URL above. Checks cover page structure, unique titles and descriptions, image attributes, labels, IDs and anchors, local links and assets, active navigation, mobile menu states and focus, desktop resize recovery, project filters, gallery controls and focus return, form errors, service preselection, safe rendering of user text, review/edit behavior, download creation, and direct HTTP responses. They also check custom 404 behavior and restrictions on serving development source.

These are DOM and HTTP checks, not a browser rendering test. The embedded browser still reports that its access host is unavailable. On the earlier attempt, Windows Computer Use also stopped because it could not confidently determine the browser URL for policy enforcement. Therefore desktop/mobile screenshots, rendered page inspection, native dialog Escape handling, actual downloaded file contents, visual focus appearance, and image crop refinements remain unverified. Updated checks cover manual hero selection and keyboard controls, folding studio panels, and About tabs with keyboard navigation.

Before publication, visually review Home, About, Projects, each Project Detail, and Contact at 390px and 1440px widths. Check at 320px and with 200% zoom as well. Verify touch and keyboard menus, Escape, Tab order, each portfolio filter, dialog image navigation and focus return, invalid and valid form paths, and the downloaded brief. This limitation is a tooling blocker, not a claimed successful visual review.

## Client information still needed

- Original vector logo, if available, for replacing the prepared raster version.
- The mission image mentioned in the DOCX is not embedded in the document. The Mission page temporarily retains existing illustrative imagery.
- Optional team portraits and any further project descriptions, completion dates, or credits.
- Inquiry delivery provider/backend and privacy notice; the form currently downloads a local draft.
- Domain, hosting details, privacy notice, and final content/design approval.

## Hosting

### Vercel

`vercel.json` is configured for the Other framework preset, `npm ci`, build command `npm run build:vercel`, and output directory `dist`. The deployment build generates the normal HTML, then copies only public HTML, `projects/`, and `assets/` into `dist/`. It verifies local resource paths and excludes reference captures, source configuration, development dependencies, and research notes. Apache `.htaccess` is not included because Vercel does not use Apache configuration.

To deploy, publish this project to a GitHub repository using VS Code Source Control, then import that repository as a new project in Vercel. Use the repository root as Root Directory. The configuration file supplies the build settings. No environment variables are required for this static preview. Repository pushes trigger subsequent deployments through the Git integration.

For local deployment preparation, run `npm run build:vercel`. Do not manually upload reference folders or the development workspace as public static files. `.gitignore` and `.vercelignore` exclude the local reference captures, archives, caches, and research folder.

The deployed site remains a review preview: the form does not deliver inquiries, and search-engine indexing is disabled through HTML metadata and Vercel response headers. Enable indexing in both places when preparing the final public launch. No Vercel deployment or account changes were performed by the agent.

Vercel's Hobby plan is for personal, non-commercial use. Use a plan that permits commercial use for the FDC business website. See https://vercel.com/docs/plans/hobby and https://vercel.com/docs/git.

### Other static hosts

Publish only the generated root HTML files, `projects/`, `assets/`, and `.htaccess`. Do not upload `reference/`, `node_modules/`, `.npm-cache/`, `tools/`, `review/`, or source configuration files. No public deployment has been performed.

The supplied `.htaccess` is configured for this XAMPP subdirectory. When deploying at the domain root, change `ErrorDocument 404 /fusion-design/404.html` to `ErrorDocument 404 /404.html`. Other hosts should configure their custom 404 routing accordingly. All website links and assets use relative paths and work under a subdirectory.

The preview includes `noindex, nofollow` HTML metadata and an `X-Robots-Tag` header. Remove both only when the public site is approved. Check optional Apache modules and cache settings on the production host. Enable HTTPS through the host before activating real inquiries.

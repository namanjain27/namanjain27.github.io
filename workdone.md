# Work Done

## Phase 2: Projects Section Complete Redesign

### Changes Made:
- Created separate CSS file (`css/projects.css`) for projects section styling to declutter main HTML file
- Converted horizontal card layout to responsive CSS Grid layout (3 columns on desktop, 2 on tablet, 1 on mobile)
- Added 4 new projects (Portfolio Website, IP Management AI Chatbot, Titanium Alloy Creep Analysis, Vendor Cost Update Module) to reach 6 total projects
- Added tech stack icons/badges for each project using Icons8 CDN links
- Implemented hover effects with smooth transitions and scaling animations
- Enhanced project cards with proper responsive design and dark mode support
- Added multiple project links (View Project, Play Store, Live Demo, etc.) for better user experience
- Removed redundant CSS from main HTML file and organized code better

### Features Added (User Perspective):
- **Responsive Grid Layout**: Projects now display in an organized grid that adapts to screen size (3 columns on desktop, 2 on tablet, 1 on mobile)
- **More Projects**: Expanded from 2 to 6 projects showcasing diverse skills across game development, AI, web development, and enterprise software
- **Tech Stack Visualization**: Each project now shows the technologies used with colorful icons and labels
- **Enhanced Interactivity**: Improved hover effects on project cards and images with smooth animations
- **Better Navigation**: Multiple action buttons per project (View Project, Live Demo, Play Store links where applicable)
- **Improved Visual Appeal**: Consistent card design with proper spacing, shadows, and responsive images

## Phase 2 Debug: Layout Issues Fixed

### Issues Resolved:
- **Desktop Projects Layout**: Removed conflicting CSS rules from main styles.css that were overriding CSS Grid layout with old absolute positioning and float styles
- **Lead Content Visibility**: The existing CSS fix for lead-content visibility on screens >992px was already in place and working correctly
- **Project Card Structure**: Ensured proper vertical layout order (image → title → tech stack → description → buttons) across all screen sizes

### Technical Fixes:
- Removed old project styling rules (.project, .project-image, .project-info) from css/styles.css that used absolute positioning and float layout
- Cleaned up conflicting responsive rules that were hiding project images and altering layout
- Maintained separation of concerns with dedicated projects.css for all project-related styling

## Phase 3: Dark Mode Experience Tiles and Z-Index Fixes

### Changes Made:
- Reverted experience tiles dark mode styling to match education section styling for consistency
- Enhanced experience tiles hover effects to use stronger shadow effects 
- Ensured social widgets maintain consistent light mode appearance in dark mode across all screen sizes

## Phase 4: Timeline Animations Implementation

### Changes Made:
- Added scroll-triggered animations for experience timeline section with smooth reveal effects
- Implemented staggered animation delays (0.1s-0.6s) for timeline items to create sequential appearance
- Created enhanced hover interactions for all timeline elements (icons, dates, content)
- Added timeline line animation that scales from top to bottom when section comes into view
- Implemented icon pulse animations and enhanced visual feedback on hover

### Features Added (User Perspective):
- **Smooth Timeline Reveals**: Timeline items now animate into view smoothly as user scrolls down
- **Staggered Animations**: Each timeline item appears with a slight delay creating a flowing effect
- **Interactive Timeline Icons**: Icons pulse with neon glow and react to hover with scale and rotation effects  
- **Enhanced Hover Effects**: Dates change color and lift up, content slides right with shimmer effect
- **Animated Timeline Line**: The vertical timeline line draws itself from top to bottom when visible
## Redesign: minimal Astro site
- Replaced the Bootstrap/gulp template with Astro + Tailwind; single-column minimal layout with profile photo, intro, links, and dotted-rail lists for projects, work and campus roles.
- All content now lives in `src/data/site.ts`; added light/dark toggle and a GitHub Actions build via `withastro/action`.

## Work descriptions, new photo, cursor, theme transition
- Work and campus entries show their full original descriptions under each role; profile photo swapped for the closer crop.
- Added Figma-style arrow cursors (inverted in dark mode) and a diagonal strip-flip light/dark transition via the View Transitions API (`src/scripts/theme-transition.ts`).

## Expandable work rows, contact logos
- Work and campus rows are now click-to-expand toggles with a rotating chevron and a smooth height animation.
- Contact links show their logos (simple-icons + inline LinkedIn/mail paths); the Resume link is hidden but the PDF is still served.

## Sarvam role copy
- Reworded the intro, Sarvam work description and meta description to cover the full FDE scope (client's single technical point of contact, end-to-end builds on Sarvam's stack), not just voice agents.

## Voice Note Interpreter project
- Added the Voice Note Interpreter (Sarvam-powered PWA) to the top of the projects list, linking to the live app.

## Page mascot (mini cartoon of Naman)
- Added an SVG chibi of Naman (`src/components/Mascot.astro`) with moods: happy, wink, surprised, dizzy, sleep, plus blinking and cursor-following eyes.
- `src/scripts/mascot.ts` makes him sit on text lines, the photo, list rows and window edges, hop to a visible spot on scroll, wander/wave/doze when idle, and react to click, drag, throw (bounce, wall-cling, dizzy landings).

## Mascot + cursor tweaks
- Mascot no longer clings to the window sides; hard throws just bounce off them.
- Site cursors are 1.5x bigger with rounded corners; hovering the mascot shows an open hand, dragging shows a closed hand.

## Mascot colours in mobile dark mode
- Added `<meta name="color-scheme" content="light dark">` so mobile browsers (Chrome/Samsung auto dark) stop force-inverting the page.
- Mascot opts out of browser dark mode/forced colours (`color-scheme: only light`), so his colours stay the same in every theme.

## AEO: structured data + llms.txt
- Added JSON-LD (`src/components/StructuredData.astro`): Person linked to Sarvam AI (Organization) and IIT Kanpur, plus WebSite and ProfilePage, built from `site.ts`.
- `/llms.txt` is generated from `site.ts` (`src/pages/llms.txt.ts`) with a summary, profiles, projects and experience.
- Page title/description now name Sarvam AI, IIT Kanpur and game dev.

## Egg Jump game hosted at /egg-jump/
- Added the Egg Jump browser game build (`public/egg-jump/index.html` + `game.js`), served as-is at https://namanjain27.github.io/egg-jump/.
- Source lives in the private `egg-jump-game` repo; update by copying its `dist/` output here.

## AEO round 2: sitemap, H1, FAQ
- Added generated `/robots.txt` (welcomes AI crawlers, lists the sitemap) and `/sitemap.xml`; one visible H1 with name and role.
- New FAQ section with question H3s (`src/components/Faq.astro`) mirrored as FAQPage JSON-LD, plus a "Written by / Last updated" footer.
- JSON-LD gains Sarvam logo/sameAs, dateModified and author; og:image and profile meta added.

## Egg Jump update: special nests, wardrobe, zones, hazards
- Updated `public/egg-jump/` to the build with special nests, egg skins/nest themes, height zones and hazards, plus reachable feathers and regrowing crumbly nests.

## Egg Jump update: restart, cracked shell, low birds
- Updated `public/egg-jump/` to the build with a Restart button, per-run feature unlocks, egg damage, low birds, up to 5 lives and slower crumbly nests.

## Egg Jump update: difficulty, start zones, zone nests
- Updated `public/egg-jump/` to the build with Easy/Normal/Hard difficulty and aim assist, start-from-zone, zone-matched nests, gentler wind and longer popups.

## Egg Jump update: zone hazards, Mama bird, stomps
- Updated `public/egg-jump/` to the build with per-zone hazards (rocks, eagles, satellites, black holes), Mama bird, bird stomps, gentler crumbly/squeezy nests and an unlocked-features list in Settings.

## Egg Jump update: field guide, start zone dropdown
- Updated `public/egg-jump/` to the build with spaced-out feature intros, a Field guide in Settings, a start zone dropdown, always-moving nests, side-flying rocks and a 7-feather Mama bird.

## FAQ moved to /faq
- FAQ removed from the homepage and served on its own page (`src/pages/faq.astro`); FAQPage JSON-LD now lives only there, the homepage keeps ProfilePage.
- `/faq/` added to the sitemap and llms.txt; byline footer moved into a shared `Footer.astro`.

## Egg Jump in projects, itch.io relabelled
- Added Egg Jump (/egg-jump/) to "Things I've Built" and the game-dev FAQ answer.
- The itch.io contact link now reads "Published games".

## Egg Jump update: new look, six zones, discoveries
- Updated `public/egg-jump/` to the build with the new UI theme, six zones (Snowy Peaks and Starry Night added), in-play discovery toasts, pre-cracked nests, zone-dressed Mama bird and a Reset all progress option.

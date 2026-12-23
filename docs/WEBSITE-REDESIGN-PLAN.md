# Monarch Marketing — Complete Website Redesign Plan

## Objective
Deliver a coherent, premium, responsive real-estate and home-building website for Monarch Marketing. Every public route must have a distinct visual story, page-specific hero image, useful content, and working interactions. Preserve existing Supabase, enquiry, account, and demo-safety functionality while redesigning the presentation.

## Brand system
- Palette: Midnight Navy #263448, Monarch Slate Blue #506880, Soft Steel Blue #6890B0, Cool Silver #E9EEF2, White #FFFFFF, Charcoal #20252B.
- Balance: 45% white/cool silver, 30% navy/charcoal, 20% slate blue, 5% steel blue.
- Tone: confident, warm, clear, editorial, locally relevant; avoid generic AI marketing copy.
- Use the client's original logo asset only. Do not replace it with initials or a newly invented mark.
- Typography: refined editorial serif for display headings, highly readable sans-serif for body and controls.
- Motion: subtle, purposeful transitions; respect reduced-motion preferences.

## Page-by-page experience and unique visual story
| Route | Story / purpose | Dedicated image direction |
|---|---|---|
| / | The Monarch introduction; property, place and home-building journeys | Signature Islamabad-area contemporary residence / distinctive wide exterior |
| /properties/ | Property discovery and filters | Property-search editorial hero; individual listing photos must be unique |
| /rentals/ | Rental discovery | Warm, lived-in apartment or rental home, distinct from sales imagery |
| /locations/faisal-hills/ | Faisal Hills area guide | Verified or clearly illustrative aerial/community context |
| /locations/b-17/ | B-17 community guide | Separate B-17 streetscape / aerial context |
| /locations/multi-gardens/ | Multi Gardens guide | Separate community/green-space context |
| /construction/ | From plot and brief to construction process | Real residential construction site / architectural detail |
| /design/ | Interior, exterior and spatial design | Distinct luxury interior / material palette |
| /imagine/ | Preliminary home-concept studio | Architectural sketch, floor-plan or 3D concept visual |
| /reviews/ | Client feedback, only when genuine and approved | Human-scale property handover / client-service image; no fabricated testimonials |
| /about/ | Company approach, people and principles | Approved team/office image; do not invent staff |
| /blog/ | Editorial journal landing page | Dedicated editorial cover, not reused from home hero |
| /blog/[slug]/ | Four complete articles | Unique lead image for each article plus relevant in-article imagery |
| /contact/ | Invitation to start a conversation | Distinct welcoming architectural/interior photograph |
| /privacy/ | Clear, readable privacy information | Restrained branded layout; no generic property hero required |
| /admin/ | Protected management interface | Functional dashboard; not part of public marketing navigation |

## Image rules
1. No image is reused as a hero on another route.
2. Each article gets its own lead image; supporting images must match the section.
3. Prioritise client-owned project photography. Until supplied, use clearly illustrative, appropriately sourced imagery.
4. Never imply a stock/illustrative image is a Monarch completed project or a specific society development.
5. Use descriptive alt text, responsive sizes, lazy loading below the fold, and sensible fallbacks.
6. Keep image sources/licensing and attribution notes in the media manifest.

## Content and trust rules
- Do not invent listings, prices, availability, amenities, approvals, staff, testimonials, or project results.
- Preserve demo labels wherever illustrative listings are displayed.
- Preserve client-provided company milestones only with their existing attribution/verification context.
- Explain that legal, approval, pricing and construction details must be independently confirmed where appropriate.
- Every page needs a distinct headline, opening story, useful body sections, and a relevant next action.

## Functionality checklist
- Responsive desktop/tablet/mobile navigation and accessible focus states.
- Search and filters connected to published property data; no false inventory.
- Property and rental detail flows with clear enquiry actions.
- Enquiry form validation, honeypot/duplicate-submit guard, Supabase persistence when configured, and review-before-send WhatsApp fallback.
- Customer account remains authenticated through Supabase; admin remains role-protected.
- Imagine Your Home remains a preliminary concept tool, not construction-ready technical drawings.
- Location maps and pins must be accurately labelled; distinguish general area maps from exact property pins.
- Blog cards, article routes, contents links, related articles and CTAs all work.
- Footer, privacy page, metadata, social/share links and 404 handling.
- No broken links, console errors, failed image requests, or horizontal overflow.

## Delivery sequence
1. Audit and consolidate existing demo, brand-refresh and editorial work without losing functionality.
2. Lock brand assets and create a media manifest with unique image assignment per route.
3. Redesign shared header, footer, navigation, typography, buttons, cards and responsive system.
4. Complete the homepage.
5. Complete property search, rentals and three location guides.
6. Complete construction, design and Imagine Your Home.
7. Complete About, Reviews, Contact and Privacy.
8. Complete the journal landing page and all article pages.
9. Verify account/admin flows, Supabase-backed data, forms and all links.
10. Run lint, TypeScript checks, production export/build, route checks and desktop/mobile visual QA before merging or publishing.

## Release policy
Work on a dedicated feature branch. Keep the live main branch untouched until the full experience passes functional and visual QA. Do not merge or deploy unfinished work.
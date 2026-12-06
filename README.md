# HackCWRU 2027

A TypeScript and Vite site with a vector-laptop opening, a blue Cleveland skyline poster, a landmark track gallery, a highway schedule, a vector catacombs backdrop behind FAQs and layered underground soil behind Sponsors, and a team footer with member profiles.

## Run and build

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. To type-check and build the production site, then preview it:

```sh
npm run build
npm run preview
```

Build output goes to `dist/`; edit the source files, not generated output. For a type-check without building, run `npx tsc --noEmit`.

| Route | Purpose |
| --- | --- |
| `/` | Current homepage and all sections |
| `/homepage-backup.html` | Preserved white title-and-trinkets homepage with shared section components |
| `/tracks.html` | Legacy address that redirects to `/#tracks` |

The section IDs are `#main`, `#info`, `#tracks`, `#schedule`, `#faq`, and `#sponsors`. The `#team` footer follows the main element. All three HTML entry points are registered in [vite.config.ts](vite.config.ts).

## Project layout

```text
src/data/         Editable event, schedule, FAQ, track, sponsor, and team content
src/elements/     UI components and their paired stylesheets
src/shared/       Page entries, shared styles, and pure artwork/scroll helpers
public/           Fonts, images, SVG artwork, and music
```

[src/shared/main.ts](src/shared/main.ts) assembles the current page. Components return `destroy()` handlers for listeners, observers, media, and DOM cleanup. The backup entry is [src/shared/homepage-backup.ts](src/shared/homepage-backup.ts), styled by [src/shared/homepage-backup.css](src/shared/homepage-backup.css).

## Common content edits

| Change | Source | Edit |
| --- | --- | --- |
| Event name/year, homepage date and venue, About paragraph | [src/data/site-data.ts](src/data/site-data.ts) | `siteContent` |
| Apply destination | [src/data/site-data.ts](src/data/site-data.ts) | `registrationUrl` |
| Billboard schedule dates, events, and labels | [src/data/schedule-data.ts](src/data/schedule-data.ts) | `scheduleDays`, `scheduleContent` |
| FAQ questions and answers | [src/data/faq-data.ts](src/data/faq-data.ts) | `faqContent.items` |
| Track descriptions, prizes, and landmarks | [src/data/tracks-data.ts](src/data/tracks-data.ts) | `hackTracks` |
| Sponsor logos, sizes, and website links | [src/data/sponsors-data.ts](src/data/sponsors-data.ts) | `sponsors` |
| Team members, bios, photos, and organization links | [src/data/team-data.ts](src/data/team-data.ts) | `teamMembers`, `teamContact` |
| Browser title and search description | [index.html](index.html) | `<title>`, `name="description"` |

`siteContent` contains `eventName`, `eventYear`, `heroDateLabel`, `venueName`, `venueLocation`, and `aboutCopy`. `siteTitle` is derived from the event name and year. `registrationUrl` supplies the navigation and poster Apply links, which open the Tally form in a new tab.

### Change the Apply URL

Open `src/data/site-data.ts` and replace the value of this single export:

```ts
export const registrationUrl = 'https://tally.so/r/WJJjpe'
```

Use the complete destination URL. This updates the current page's navigation and poster button, plus the backup page's navigation; no component files need editing.

### Dates to review

The homepage and schedule share the current event dates. The retained FAQ introduction still contains an older date:

| Location | Current date | Source |
| --- | --- | --- |
| Homepage poster | Jan 21–24, 2027 | `siteContent.heroDateLabel` |
| Billboard schedule | Jan 21–24, 2027 | `scheduleDays`, `scheduleContent` |
| Retained FAQ introduction (currently not displayed) | February 13–15, 2026 | `faqContent.introduction` |

Changing the homepage date does not change the schedule or FAQ. Update the corresponding records together when event dates change.

1. Set `siteContent.heroDateLabel` in `src/data/site-data.ts` for the poster. Change `eventYear` there when changing years.
2. In `src/data/schedule-data.ts`, update `scheduleContent.dateRangeLabel`, `monthShort`, `monthName`, and `year`. Update each `scheduleDays` entry's `date` (`YYYY-MM-DD`), `day`, and `weekday` to match.
3. Review date references in `faqContent.items` and the retained `introduction` in `src/data/faq-data.ts`.
4. When changing the event year, update the static `<title>` and metadata in `index.html`, `homepage-backup.html`, and `tracks.html` as applicable.

### Schedule highway, calendar data, and FAQ

The active Schedule section shows the three `scheduleDays` groups on independent HTML billboards along a perspective highway: Sunday, January 24 on the near-left sign; Friday and Saturday, January 22–23 on the middle-right sign; and Thursday, January 21 on the far-left sign. Each sign displays the day's events, times, and details. Edit the schedule data to update the displayed agenda on both the active homepage and backup route.

`src/elements/schedule-billboard.ts` exposes each independent `surface` plus `setContent(node)` and `destroy()`. `schedule-highway.ts` composes the scene and returns the three billboard handles. Billboard faces are not part of either highway SVG. The original desktop calendar-window component remains in `schedule-calendars.ts/css` but is not mounted.

Each `scheduleDays` entry has `date`, `day`, `weekday`, and an `events` array. Keep the machine-readable date, visible day, and weekday consistent. Events have `title`, `detail`, and a `color` of `amber`, `green`, `blue`, or `purple`; optional `time` and `timeZone` override the defaults.

`scheduleContent` holds `title`, `dateRangeLabel`, `monthShort`, `monthName`, `year`, `agendaLabel`, `defaultEventTime`, `timeZoneLabel`, and `timeZoneNote`. The current defaults are `TBA` and `EST`.

FAQ answers are plain text. Keep item IDs unique; blank lines separate paragraphs. Each question is a native disclosure styled as a slate utility access hatch with slotted corner bolts. Opening a hatch reveals an inset answer panel, lights its amber indicator, and changes its plus indicator to a minus; the first hatch starts open, and opening another closes the previous one.

### Tracks and sponsors

Each track provides `id`, `title`, `landmarkName`, `image`, `bullets`, and `prizes`. The gallery uses the first `bullets` string as its description and any remaining strings as a semantic bullet list. Decorative `✦` prefixes are removed only when rendering list items; the source copy remains editable. An empty prizes array hides the Prizes heading; populated entries render their award names and details.

| Track | Landmark | Artwork |
| --- | --- | --- |
| Software | Rock & Roll Hall of Fame | `/landmarks/rock-and-roll-hall-of-fame.svg` |
| Hardware | West Side Market | `/landmarks/west-side-market.svg` |
| Challenges | Cleveland Museum of Art | `/landmarks/cleveland-museum-of-art.svg` |

`mountTracksLandmarks` in `src/elements/tracks-landmarks.ts` builds the three landmark cards from `hackTracks`. Hover over a landmark, focus it with the keyboard, or tap it to reveal its track description, bullets, and any prizes. The same gallery appears on the active homepage and the backup route; `/tracks.html` continues to redirect to `/#tracks`. The landmark SVGs in `public/landmarks/` share a transparent background and a simple front-view illustration style.

Sponsors appear in reusable display plaques over a layered underground soil cutaway. Each logo is placed in a pale stone frame with a white center, cloned from one HTML plaque template. Each entry requires `id`, `name`, `image`, and `size` (`small`, `medium`, or `large`); optional `url` makes the logo a link. Size controls the logo footprint within its plaque, not a sponsorship tier. TekSafari currently uses `/sponsors/teksafari.png`; the other entries use `/sponsors/placeholder.svg`. A failed image displays the sponsor name. The plaques form three columns on desktop and stack on mobile.

### Team members

The current array contains nine members. Each record has `id`, numeric `order`, `name`, `position`, `description`, and `imagePath`. Smaller order values appear first, from the top left across each row, independently of array positions. Keep IDs unique.

Write longer bios as multiline template strings:

```ts
description: `
First paragraph about the member.

Another paragraph, with as many sentences as needed.
`.trim(),
```

Optional `linkedinUrl`, `websiteUrl`, and `githubUrl` values should be complete `https://` URLs; omit unavailable links. They appear as icons below the position and above the bio. Clicking a card opens the member dialog; Close, Escape, or a backdrop click dismisses it and returns focus to that card.

`imagePath` points to a portrait such as `/team/zelan.png`. Missing images fall back to `/team/placeholder.svg`. `teamContact` controls the organization email, LinkedIn, and Instagram links in the footer.

## Layout, artwork, and motion

UI code and matching CSS live together in `src/elements/`:

| Area | Files |
| --- | --- |
| Laptop opening, loader, and event poster | `scroll-hero.ts`, `scroll-hero.css`; pure calculations in `src/shared/scroll-hero-state.ts` |
| About Lake Erie boardwalk | `about.ts`, `info.css`; statistics in `src/data/site-data.ts` |
| Landmark track gallery | `tracks-landmarks.ts`, `tracks-landmarks.css` |
| Schedule highway and billboards | `schedule-highway.ts`, `schedule-highway.css`, `schedule-billboard.ts`; original calendar component retained in `schedule-calendars.ts/css` |
| Road-to-underground transition | `road-to-catacombs.ts/css`; artwork in `public/backgrounds/road-to-catacombs.svg` |
| Tunnel-to-soil transition | `catacombs-to-soil.ts/css`; artwork in `public/backgrounds/catacombs-to-soil.svg` |
| FAQ access hatches and vector catacombs | `faq.ts`, `faq.css`; backdrop in `public/backgrounds/faq-catacombs.svg` |
| Sponsor plaques and soil layers | `sponsors-grid.ts/css`; artwork in `public/backgrounds/sponsors-underground.svg`, with `soil-edge-footer.svg` below |
| Team footer and dialog | `team-footer.ts`, `team-footer.css` |
| Navigation and cursor | `floating-nav.ts/css`, `pixel-cursor.ts/css` |
| Legacy backdrop and footer transition | `bliss-motion.ts`, `bliss-chapter.css`, `tracks-bliss-transition.css` |

[src/shared/site.css](src/shared/site.css) and [src/shared/retro.css](src/shared/retro.css) contain shared defaults and font declarations. Local fonts live in `public/fonts/`.

The homepage scroll sequence spans `500svh`: laptop, screen zoom/loading, then the blue event poster. Reduced motion displays the poster directly in `100svh`. The active illustrations are `public/hero/vector-laptop.svg` and `public/hero/cleveland-skyline.svg`. The skyline uses Cleveland-inspired Key Tower, 200 Public Square, and Terminal Tower silhouettes in the existing blue palette. Bold sans-serif title lettering has a beveled navy shadow, with compact sans-serif venue/location text and an uppercase APPLY button. Screen-overlay alignment is controlled in `scroll-hero.css`; keep its opening at x401, y158, width734, height422 within the 1536×1024 laptop illustration.

The About illustration pairs a smooth vector Lake Erie sunset with four illustrated vector boats. One responsive SVG extends behind the About copy so the description and lake share a continuous sunset sky. `about.ts` draws the sunset, reflections, water, and small wooden landing; `about-boats.ts` draws the smooth boat silhouettes carrying hacker, prize, project, and institution statistics. The corner landing holds a curved Lake Erie sign with serif lettering. A ResizeObserver keeps the shared sky aligned as the description wraps or fonts load. Edit `aboutStats` in `src/data/site-data.ts` to update totals; unconfirmed values can remain TBA. The enlarged sailboat holds the prize total, and the rowboat carries the institution total. Boat values and lowercase labels use the same italic serif font as the Lake Erie sign. Boats and subtle water lines animate only while visible and motion is allowed. The scene rearranges for mobile. Its lake ends in the same deep blue as `public/landmarks/waterfront-transition.svg`, which draws a full-width foamy wave into Tracks. The highway has separate landscape and portrait SVGs in `public/backgrounds/` to preserve natural perspective on phones. A vector road cutaway and exposed pipes connect the highway to FAQ, with a slight overlap at the road edge and a matching slate ceiling below. FAQ has a static vector catacombs backdrop with receding concrete portals, pipes, and floor rails. A fractured concrete lining and exposed pipe lead from the FAQ tunnels into Sponsors, matching the warm brown soil at the lower edge. Sponsors has a static soil cutaway with broad brown strata, sparse fossils, and stones. The legacy Bliss wrapper remains mounted behind the opaque FAQ and Sponsors backgrounds; its motion is not visible in those sections. Tracks fades into the highway through a shared pale mint background; the smooth white edge in `soil-edge-footer.svg` joins the soil layers to the team footer.

## Assets and URLs

A file at `public/team/zelan.png` is served as `/team/zelan.png`. Use the URL form in data and HTML; do not include `public/`. Paths and filename casing must match, including names such as `khang.PNG`. Fonts use the same rule, with `/fonts/...` URLs.

The active laptop, Cleveland skyline, track illustrations, and transition edges are code-native SVG artwork. The retained `public/hero/pixel-laptop.png` and `public/backgrounds/pixel-bliss-clear.png`, `public/backgrounds/pixel-clouds.png`, and `public/backgrounds/pixel-grass.png` were generated with the built-in imagegen tool from the user's earlier visual direction. The active vector laptop contains a blank display for the live HTML screen.

After visual or content changes, run the build and check a narrow mobile viewport, keyboard navigation, the intro in both scroll directions, landmark hover/focus/tap reveals, member dialogs, and the backup route.

---
name: ShiroNeko_99
description: Personal homepage drawn as one train line, the ShiroNeko Line; sections are stops, projects are transfer lines.
colors:
  line-sakura: "#cc3d67"
  line-sakura-soft: "#fbe9ee"
  transfer-mint: "#23856f"
  transfer-tale: "#1f4fc4"
  transfer-crafty: "#6f55c9"
  sign-ink: "#16191d"
  sign-ink-secondary: "#4a525c"
  on-ink: "#ffffff"
  platform-white: "#f6f7f9"
  enamel-board: "#ffffff"
  board-rule: "#dde1e6"
  night-line-sakura: "#ec6a8d"
  night-line-sakura-soft: "#3a1f2a"
  night-ink: "#eef1f4"
  night-ink-secondary: "#a3acb7"
  night-on-ink: "#16191d"
  night-platform: "#0e1013"
  night-board: "#171a1f"
  night-rule: "#2b3038"
  night-transfer-tale: "#3d6ee6"
  lit-sign-board: "#e9ecf0"
typography:
  display:
    fontFamily: "Overpass Variable, Overpass, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 7.4vw, 5.25rem)"
    fontWeight: 900
    lineHeight: 0.98
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Overpass Variable, Overpass, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 900
    lineHeight: "1.75rem"
    letterSpacing: "0.08em"
  title:
    fontFamily: "Overpass Variable, Overpass, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 800
    lineHeight: "1.75rem"
  body:
    fontFamily: "Overpass Variable, Overpass, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Overpass Variable, Overpass, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 800
    lineHeight: "1.25rem"
    letterSpacing: "0.1em"
  data:
    fontFamily: "Overpass Mono Variable, Overpass Mono, ui-monospace, monospace"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: "1.25rem"
    letterSpacing: "0.05em"
rounded:
  button: "4px"
  board: "6px"
  pill: "9999px"
spacing:
  gutter: "20px"
  gutter-md: "32px"
  board-pad: "24px"
  board-pad-md: "48px"
  stop-gap: "56px"
  stop-gap-md: "80px"
components:
  button-primary:
    backgroundColor: "{colors.sign-ink}"
    textColor: "{colors.on-ink}"
    typography: "{typography.title}"
    rounded: "{rounded.button}"
    padding: "12px 20px"
  button-primary-hover:
    backgroundColor: "{colors.line-sakura}"
  button-transfer:
    backgroundColor: "{colors.transfer-tale}"
    textColor: "{colors.enamel-board}"
    typography: "{typography.title}"
    rounded: "{rounded.button}"
    padding: "12px 20px"
  button-secondary:
    backgroundColor: "{colors.enamel-board}"
    textColor: "{colors.sign-ink}"
    rounded: "{rounded.button}"
    padding: "12px 20px"
  chip:
    backgroundColor: "{colors.platform-white}"
    textColor: "{colors.sign-ink}"
    rounded: "{rounded.pill}"
    padding: "4px 12px"
  board:
    backgroundColor: "{colors.enamel-board}"
    rounded: "{rounded.board}"
    padding: "{spacing.board-pad}"
  line-stripe:
    backgroundColor: "{colors.line-sakura}"
    textColor: "{colors.on-ink}"
    typography: "{typography.label}"
    height: "32px"
  stop-plate:
    backgroundColor: "{colors.sign-ink}"
    textColor: "{colors.on-ink}"
    typography: "{typography.headline}"
    rounded: "{rounded.button}"
    padding: "2px 14px"
  station-code:
    backgroundColor: "{colors.enamel-board}"
    textColor: "{colors.sign-ink}"
    rounded: "{rounded.pill}"
    size: "36px"
  theme-toggle:
    textColor: "{colors.sign-ink}"
    typography: "{typography.label}"
    height: "18px"
  theme-toggle-stop:
    backgroundColor: "{colors.line-sakura}"
    rounded: "{rounded.pill}"
    size: "18px"
  theme-toggle-track:
    backgroundColor: "{colors.board-rule}"
    rounded: "{rounded.pill}"
    width: "52px"
    height: "4px"
  lit-sign:
    backgroundColor: "{colors.lit-sign-board}"
    textColor: "{colors.sign-ink}"
    rounded: "{rounded.board}"
---

# Design System: ShiroNeko_99

## Overview

**Creative North Star: "The ShiroNeko Line"**

The whole site is one train line read as station signage. Each page section is a stop on the line, each project is a transfer line with its own colour, and the visitor reads the page the way a rider reads a platform: a big station-name board first, then the rail, then the next stop. By day the ground is cool platform white, content sits on white enamel boards with hairline edges, and the only loud surface is the solid sakura line stripe. By night ("Night Line") the platform goes dark: near-black ground, charcoal content panels, light ink and a brighter sakura. The signs themselves stay lit: the station-name board, the station-code rings and the badge keep their daytime face and give off a soft light, the way backlit station signage reads after dark. The layout, shapes and type never change between the two; only the colour tokens swap.

Density is calm and legible, not editorial: wide 72rem column, generous stop spacing, one type family doing everything, hierarchy carried by weight and case rather than by a ladder of sizes. Personality comes from the line itself (the badge logo with cat ears, the rail and station dots, the map that fills as you scroll), never from decoration layered on top. Motion has one grammar: things travel along the line. Stripes wipe in like an arriving train, transfer bars draw out from their start, one continuous rail fills as you scroll, the lights come on along the line when night falls, and the badge's sakura charm swings on its stem.

The world replaced an earlier dark pink-and-mint look; it rejects dark bento grids with a neon accent and a centred hero floating over cards. Night Line is the same signage world at night, not a return to that look.

**Key Characteristics:**
- Flat enamel boards with 1px rule edges and a 6px corner; no drop shadows in either theme, and at night only the lit station sign glows.
- One line colour (sakura) for the rail, stripe, station dots and hover; transfer colours belong only to their project.
- Two themes from one token set: Day (light) and Night Line (dark), switched on `<html data-theme>`; at night the signs stay lit while the platform goes dark.
- Overpass for every word, Overpass Mono only for dates, live state and codes.
- Two text sizes outside the station name (18px and 14px), ranked by weight and case.
- Round station-number badges (coloured ring, ink code) mark projects and the brand; section names sit on ink station plates.
- Motion travels along the line, uses one expo-out easing, and plays only when the visitor allows motion; content is always visible without it.

## Colors

Signage palette: near-neutral cool grounds and ink, one saturated line colour, and a small set of transfer colours that each belong to exactly one project. Every colour role has a Day and a Night value under the same CSS variable; components reference the role, never a theme.

### Primary
- **ShiroNeko Line Sakura** (`line-sakura`, Night: `night-line-sakura`, `--color-line`): the line itself. The page rail and its scroll fill, station dots and rings, the full-width line stripe on the station board, the filled portion of the nav line map, logo ring, ears and blossom, the Day/Night line and its stops, link and button hover, text selection, caret. Day value passes 4.7:1 with white; the brighter Night value passes 5.8:1 on the night board and carries dark text at 5.9:1.
- **Sakura Wash** (`line-sakura-soft`, Night: `night-line-sakura-soft`, `--color-line-soft`): hover fill inside an unvisited station dot on the desktop line map. Nowhere else.

### Secondary (transfer lines)
- **Furnish Mint** (`transfer-mint`): the Furnish Master transfer line; also the copied-to-clipboard checkmark.
- **Tale Blue** (`transfer-tale`): the Tale Town Crafting Calculator line, including its featured-work header band, cover backdrop and CTA.
- **Crafty Violet** (`transfer-crafty`): the Crafty Controller line.

Transfer colours are assigned per project in `src/data/site.js` and appear as the project's top bar, station-code ring, and (for the featured project) header band and button fill. They keep their hue in both themes; Tale Blue is relit at night to #3d6ee6 (4.1:1 on the night ground, white text on it 4.6:1). Text on transfer colours stays white in both themes.

### Neutral
- **Sign Ink** (`sign-ink`, Night: `night-ink`, `--color-ink`): primary text, station plates behind section names, dark button fill, focus outline. At night it becomes light ink (15.6:1 on the board), so plates and ink buttons turn into light plates.
- **Secondary Ink** (`sign-ink-secondary`, Night: `night-ink-secondary`, `--color-ink-2`): body paragraphs, labels, inactive nav stops, footer text, the inactive Day/Night label (7.9:1 Day, 7.4:1 Night).
- **On Ink** (`on-ink`, Night: `night-on-ink`, `--color-on-ink`): text and icons set on an ink plate, an ink button, the sakura stripe, and selected text. White by day, Sign Ink by night, so it always contrasts with the plate it sits on.
- **Platform White** (`platform-white`, Night: `night-platform`, `--color-ground`): page ground, chip fill, translucent sticky header (92% with blur), browser `theme-color`.
- **Enamel Board** (`enamel-board`, Night: `night-board`, `--color-board`): every content board, footer, station-code fill, logo face.
- **Board Rule** (`board-rule`, Night: `night-rule`, `--color-rule`): board edges, row dividers, unfilled rail track, the Day/Night track, scrollbar thumb.
- **Lit Sign Board** (`lit-sign-board`, `.sign-lit`): at night only, the face of a lit sign. Inside `.sign-lit` the Day tokens are re-scoped (ink, ink-2, on-ink, rule, line and line wash take their Day values) and the board becomes this cool light grey, a touch dimmer than the day board so night stays easy on the eyes, so a sign reads exactly as it does by day.

### Named Rules
**The One Line Rule.** Sakura is the line, not a highlight colour. It marks the rail, stops, stripe and interaction states; it never fills a content board or tints body text.

**The Transfer Ownership Rule.** A transfer colour appears only on the project it belongs to. A new project gets a new transfer colour token; it never borrows sakura or another project's colour.

**The Lit Sign Rule.** At night only signs stay lit: the station-name board, station-code rings and the badge carry `.sign-lit`. Content boards, chips, buttons and the footer are never lit; they are the dark platform.

**The Role Not Theme Rule.** Components use role tokens (`ink`, `ink-2`, `on-ink`, `ground`, `board`, `rule`, `line`) and never hardcode a Day or Night value. Text on an ink plate, ink button or sakura is `on-ink`, never literal white; only text on a transfer band is literal white.

## Typography

**Display Font:** Overpass Variable (with Overpass, system-ui)
**Body Font:** Overpass Variable
**Label/Mono Font:** Overpass Mono Variable (with ui-monospace), data only

**Character:** Overpass descends from highway signage, so one family carries the name board, the headings and the paragraphs; the mono cut reads as timetable data.

### Hierarchy
- **Display** (900, clamp 28px to 84px, 0.98, -0.03em): the station name on the home board only. Archive uses a smaller 36px black title as its own board name.
- **Headline** (900, 18px, 0.08em, uppercase, on-ink on an ink plate): section stop names, set on a station plate beside their station dot.
- **Title** (800, 18px): project names, dark-button labels, brand wordmark in the nav.
- **Body** (400, 18px, 1.625): the document base size is 18px, so unsized text is body. Paragraphs in Secondary Ink, capped at 65ch (60ch in the featured project, 52ch in Contact).
- **Label** (800, 14px, 0.1 to 0.14em, uppercase): line stripe text, row headers in Tools, "Next" and "Or find me" cues, the word parts of status bands.
- **Data** (Overpass Mono 600, 14px, uppercase): the year and LIVE parts of status bands, and the year inline in About.
- Chips and nav stop names use 14px semibold (600).

### Named Rules
**The Two Sizes Rule.** Outside the station name, text is 18px or 14px. Rank comes from weight (400 / 600 / 700 / 800 / 900) and from uppercase tracking, never from a third size.

**The Timetable Rule.** Mono is for data: dates, live state, codes. Words, roles and labels stay in Overpass, even inside the same status line.

## Layout

A single centred column, max 72rem, with a 20px gutter (32px from 768px). The home board sits directly under the sticky header; below it a three-column grid of transfer lines (one column under 768px). Each later section is a stop: 56px vertical padding (80px from 768px), and from 1024px an 80px left indent holds a 22px ring-shaped station dot aligned to the heading. One continuous 4px rail (rule-coloured track with a single sakura fill) runs through those dots, measured from the first stop dot's centre to the last, so the line visibly runs About to Contact without a break between sections.

Boards pad 24px (48px on the home board and 40px elsewhere from 768px). Rows inside a board divide with 1px rules and pad 20px by 20px (32px horizontal from 768px). Tools rows use a 140px label column from 640px. Anchored sections keep 5.5rem scroll margin for the 72px sticky header.

Breakpoints are Tailwind defaults: 640px (rows go horizontal), 768px (desktop line map, wider gutters), 1024px (rail column, featured work splits into image and text).

## Elevation & Depth

Flat by day: no shadows, and depth is a two-tone layer of ground and board separated by a 1px rule edge. At night content boards stay flat dark panels (night board on night platform, 1px night rule). The one exception is emitted light: the lit station-name board (`.sign-glow`) drops its rule and gives off a soft glow, a 1px white edge at 8%, a 36px cool-white bloom at 22% and a long sakura wash below at 35%, so it reads as a backlit sign. Exact values live in the sidecar. The only translucency is the sticky header (ground at 92% with a small backdrop blur). Two state halos exist and neither is elevation: the current nav stop carries a 4px sakura ring at 20%, and a station dot lights to solid sakura with a 5px sakura ring at 22% once the rail reaches it.

### Named Rules
**The Enamel Rule.** Surfaces are flat enamel: board, 1px rule, 6px corner. If something needs to stand out, give it the line stripe or a transfer band, not a shadow.

**The Emitted Light Rule.** Night depth for a sign comes from the light it gives off (`.sign-glow`), never from a drop shadow. Content boards stay dark panels without glow; only the station-name board glows.

## Shapes

Three corners only: 4px on buttons and station plates, 6px on boards, fully round on chips, station dots, station codes, the Day/Night stops and the rail ends. Boards clip their contents (`overflow: hidden`) so stripes and colour bands run edge to edge. Recurring geometry is the circle-on-a-line: rings with a 3 to 4px stroke threaded on a 4px rail. Transfer lines on the home page are marked by an 8px bar in the project colour that grows to 12px on hover or focus.

## Components

### Buttons
Solid, square-shouldered signage buttons.
- **Shape:** gently squared (4px).
- **Primary (ink):** Sign Ink fill, On Ink 18px extrabold label with a trailing arrow, 12px by 20px. Used for the home "Next" CTA and the email CTA. At night it reads as a light plate with dark text.
- **Hover / Focus:** fill shifts to sakura over 200ms and the arrow nudges 4px toward where it goes; focus is a 2px ink outline at 3px offset site-wide.
- **Transfer variant:** the featured project's CTA takes its transfer colour as fill with a white label; on hover it brightens (110%) and its up-right arrow nudges 3px up and right.
- **Secondary (light):** board fill, ink 18px bold label, 1px ink border at 25% that firms to full ink on hover. Used for copy-email.

### Chips
- **Style:** ground fill, 1px rule border, fully round, 14px semibold ink, 4px by 12px; tech-stack chips lead with a 16px brand icon in Secondary Ink.
- **State:** static; no selected state.

### Cards / Containers (Boards)
- **Corner Style:** 6px.
- **Background:** board on ground.
- **Shadow Strategy:** none (see Elevation).
- **Border:** 1px rule; internal rows divide with the same rule.
- **Internal Padding:** 24px, 40 to 48px from 768px.

### Navigation
Sticky 72px header on translucent ground with a bottom rule. Left: 34px badge mark plus "ShiroNeko_99" in 18px extrabold. Desktop right: a horizontal line map of five stops 88px apart, a 4px rule-coloured track and a sakura fill that scales to the current stop (700ms, expo-out); passed stops fill solid, the current one adds a soft ring, labels are 14px semibold (ink when current, Secondary Ink otherwise). The Day/Night line sits after the line map from 768px; below that it sits at the foot of the mobile menu under a rule. Mobile: a compact 10px-high line map under the header bar with the same sakura fill, plus a menu button that opens the line vertically (20px dots, 18px bold labels) with a 500ms grid-row reveal. Reduced motion removes both transitions.

### Day/Night Switch
The theme switch is a two-stop line, read as DAY ●━━○ NIGHT. Two 18px stop dots (3px sakura ring) sit 48px apart (centre to centre, in a 66px box) on a 4px rule track; the sakura fill scales from 0 to the full track at night (500ms, expo-out). The current stop is solid sakura with a 4px sakura ring at 20%; the other is hollow ground, filling with sakura wash on hover. "Day" and "Night" labels always flank it in 14px extrabold uppercase, the current one in ink and the other in Secondary Ink. It is a `role="switch"` button whose checked state means Night. The theme lives on `<html data-theme>`: a boot script in `index.html` sets it before first paint from the saved choice (`localStorage` key `shironeko-theme`), falling back to `prefers-color-scheme`, and updates `theme-color` (ground value of each theme). Until the visitor picks, the site follows the device setting live. Switching runs a View Transition when motion is allowed and swaps instantly otherwise. Its state is pure CSS (`dark:` variant) so prerendered HTML hydrates cleanly.

### Stop Heading
A ring-shaped 22px station dot (4px sakura stroke, board fill) beside an ink station plate: Sign Ink fill, 4px corner, 2px by 14px padding, On Ink 18px black uppercase name at 0.08em. From 1024px the dot sits on the page rail in the left indent and lights solid once the rail's fill reaches it.

### Featured Transfer Card
A board headed by a band in the project's transfer colour (station code, title, white status band). The cover runs full width beneath it at its native 1200:630 aspect, never cropped. Details follow in a padded area: description and chips on the left, and from 1024px the transfer CTA sits at the bottom right in a `1fr auto` grid. Other projects follow in a separate ruled list board: title with station code, description and status, then a Visit link with a nudging arrow.

### Station Board (signature)
The home hero as a platform name sign, lit and glowing at night (`.sign-lit`, `.sign-glow`): board with the large badge (84px mobile, 140px desktop) beside the display name and a meta line (kana, handle, role, focus) separated by small sakura dots; a full-width 32px (36px desktop) sakura stripe reading the line name and "SN 99" in On Ink uppercase label type, which wipes in left to right on load; a bottom row with the previous stop as a back-arrow link and the next stop as the ink CTA. Archive reuses the board at smaller scale with an 8px stripe.

### Station Code
A 36px circle, board fill (a lit sign at night), 3px ring in the transfer colour, ink 14px black two-letter code. Prefixes every project title.

### Status Band
Uppercase 14px line of facts separated by drawn 4px dots in the current text colour (8px either side). Each part is set on its own: years and LIVE in mono semibold, words in Overpass extrabold (e.g. 2022 · TRANSLATION · WEBSITE). Secondary Ink, or white on a transfer band.

### Badge Logo
Sakura ring with cat ears and a cherry blossom drawn as five separate notched petals around a small centre; the face fills with board and the code with ink, and the badge is a lit sign, so at night it keeps its daytime face. Above 40px the badge is 64:80: "SN / 99" in live Overpass black inside the ring, and the blossom hangs below the ring on a short stem as a charm. At 40px and below the code is dropped and a larger blossom fills the face (same mark as the favicon and the OG image). On hover the small mark's blossom turns one petal (72deg) and the large badge's charm swings on its stem; both fire on keyboard focus too.

### Motion Grammar
One grammar: things travel along the line. One easing, expo-out (`--ease-out-expo`), for every move except the pendulum swing. All of it sits inside `prefers-reduced-motion: no-preference`; content is fully visible with motion off.
- **Arrive (load):** the hero stripe wipes in by clip-path (900ms, 150ms delay); then, once it has landed, the transfer bars draw out from their left end in order (900ms; 700ms + 160ms per line). That is the only load motion: one arrival along the line.
- **Ride (scroll):** one continuous rail from the first stop dot to the last; its single sakura fill scales down the rail to the middle of the viewport as you scroll, and each stop dot it reaches lights (300ms fade, motion allowed). The fill tracks the scroll position directly rather than animating. The nav line map fill slides to the current stop (700ms).
- **Respond (hover and keyboard focus alike):** arrows nudge toward their destination (300ms; 4px right, or 3px up-right for external links; back arrows move 4px left); the badge's charm swings (1.6s); the small blossom turns 72deg (700ms); transfer bars grow from 8 to 12px by scaleY from their bottom edge inside a fixed 12px slot, so nothing reflows (300ms); colour shifts take 200ms (station dots 300ms).
- **Switch:** night falls, or day breaks, along the line. The old page holds still and the new one is revealed by the stripe wipe, left to right, over 750ms expo-out, so the lights come on in the direction the line runs.

## Do's and Don'ts

### Do:
- **Do** put every content block on an Enamel Board: board fill, 1px Board Rule edge, 6px corner, no shadow.
- **Do** keep text to 18px and 14px outside the station name, and rank by weight and uppercase tracking.
- **Do** use Overpass Mono only for dates, live state and codes, and split mixed status lines so words stay in Overpass.
- **Do** give each new project its own transfer colour token, a station code, and a status band.
- **Do** use the text-free sakura-face mark whenever the logo renders at 40px or smaller.
- **Do** carry the line-map fill on both desktop and mobile headers, and drop its transition under reduced motion.
- **Do** style through role tokens so every surface works in Day and Night Line, and use `on-ink` for text on ink plates, ink buttons and sakura.
- **Do** make new motion travel along the line with expo-out easing, keep it inside `prefers-reduced-motion: no-preference`, and leave content visible when it does not run; every hover response also fires on keyboard focus.

### Don't:
- **Don't** add drop shadows to anything, or glows to content boards, buttons or chips; the only glow is a lit sign's at night.
- **Don't** use sakura as a fill for content boards or as body text colour; it is the line.
- **Don't** reuse a project's transfer colour for anything outside that project.
- **Don't** return to the old pink-and-mint look, a bento grid or a neon accent, or float a centred hero over cards; Night Line keeps the signage layout and only swaps tokens.
- **Don't** introduce a second typeface or a third body text size.
- **Don't** hardcode white or a hex value for themed text; literal white belongs only on transfer bands.
- **Don't** hide content behind an entrance animation; motion decorates content that is already there.

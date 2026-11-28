---
version: 1
slug: "src-app-jsx"
primary_target: "src/App.jsx"
related_targets: []
---

# Homepage (/)

Scope: the single-page homepage (Home, About, Tools, Works, Contact) plus /archive chrome. Visitor mode: Experience (portfolio; the work leads).

Audience and action: recruiters skim who/what/contact; collaborators and players arrive from projects. Primary action: go to Works (Tale Town Crafting Calculator); secondary: contact.

Proof on hand: Tale Town Crafting Calculator (live), Furnish Master translation + website, Crafty Controller translation, KU SKE studies. No portrait, no testimonials.

Constraints: English only; prerendered; keep motion/react; reduced motion respected; no UI kit (hand-built tokens on Tailwind v4).

Memorable moment: the line map in the nav fills station by station as you scroll; the hero is a station-name board for SN 99.

## Direction contract

THESIS: The site is one train line, the ShiroNeko Line. Sections are stops, projects are transfer lines with their own colours. It refuses the dark bento grid with a neon accent and a centred hero over cards.

OWN-WORLD: Station signage. Cool platform-sign white ground #F6F7F9, ink #16191D, ShiroNeko Line sakura #E5577A (darker #C23A5E for text on white), transfer mint #2FA58A, project line colours (Tale #1F4FC4). White enamel boards with 1px #DDE1E6 edges and 6px radius, a solid line-colour stripe, round station-number badges (ring + code). Overpass for everything, Overpass Mono for codes and dates. Two text sizes outside the station name; rank by weight and case.

STORY: Visitors read the board (who, role, school), see the next stop (Works) and the transfer lines (projects), ride the line down to Contact, and leave with one click to email or socials.

FIRST VIEWPORT: Nav: SN 99 badge logo + "ShiroNeko_99" left, line map of five stops right. Board centred under it: big badge left, name at 88px, kana/handle/role line under; full-width sakura stripe "SHIRONEKO LINE · SN 99"; bottom row: previous stop (Kasetsart University · SKE) left, "NEXT" + dark button "Works: Tale Town Crafting Calculator →" right. Below: three transfer-line columns with dated status bands.

FORM: The ShiroNeko Line, own grounded list position 4 (assigned by roll). seed:d96dbb305e3cd8d7. Signature interaction: the nav line map fills in sakura up to the current stop as you scroll; motion is the fill sliding along the rail.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
- **Recruiters and internship hirers** skimming for who this is, what they've built, their stack, and how to reach them.
- **Collaborators**: developers or game teams looking for a development partner.
- **Players and community** arriving from projects (Tale Town Crafting Calculator, Furnish Master, Crafty Controller) who want to know who made them.
- **Personal**: the site is also ShiroNeko_99's own corner of the internet; showing who they are matters, not just conversion.

## Product Purpose
Personal homepage and portfolio of Kanatsanan Kritrattanachot (ShiroNeko_99), a Software and Knowledge Engineering student at Kasetsart University. It introduces them, shows their stack and featured work, and gets people to make contact. Success: a visitor understands who they are and what they build within one screen, and can reach them in one click.

## Positioning
A software engineer who works across web, games and AI, ships real public tools for game communities (Tale Town Crafting Calculator), and volunteers on translation and web work for Furnish Master and Crafty Controller.

## Capabilities and Constraints
- Single page (Home, About, Tools, Works, Contact) plus a placeholder `/archive` (noindex).
- English only (Thai removed 2026-11-28).
- Stack: Vite + React 19 + Tailwind CSS v4 + motion; build-time prerender for SEO. Stack stays; adopting a UI kit is delegated to design judgement.
- Projects are data-driven (`src/data/site.js`); text lives in `src/locales/en_EN.json`.

## Brand Commitments
- Name/handle **ShiroNeko_99** (including `_99`) is the identity.
- The logo should build on the meaning of "ShiroNeko" (white cat) and keep the **cherry blossom**.

## Evidence on Hand
- Featured project: Tale Town Crafting Calculator (https://talecrafting.shironeko99.com/), cover at `src/assets/tale-crafting-cover.webp`.
- Volunteer work: Furnish Master game translation and website, Crafty Controller translation (linked in About).
- Contact: email, GitHub, Instagram, Discord (`src/data/site.js`).
- No portrait photo, testimonials or employment history on hand; do not invent them.

## Product Principles
1. One screen to know who they are: name, role, best work, contact.
2. The work is the proof: real shipped projects over claims.
3. Personal, not corporate: the site may carry personality as long as it stays easy to skim.
4. Fast and accessible: static, prerendered, readable on any phone.

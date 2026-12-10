# Changelog

All notable changes to Leafwise are documented here. The format is based on
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project
aims to follow [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added

- Marketing pages: About, Technology, Roadmap, Responsible Use, Privacy
  Policy, Terms of Use, Accessibility, and a Legal hub — all sharing the
  app's design register.
- Persistent dark mode for the workspace (system-preference aware, no flash).
- Production deployment guide ([`docs/deployment.md`](docs/deployment.md))
  and a production `Dockerfile` for the FastAPI service.
- Leaf favicon set (SVG, ICO, Apple touch icon) matching the brand mark.
- Scroll-reveal animations and shared hover system (lift + soft shadow;
  borders never recolour on hover) across marketing and app cards.

### Changed

- Home page restyled in the illustrated Farmvest register (serif headings,
  orange pill tags/CTAs, soil/night artwork sections) with the supplied
  laptop/phone mockups; Supported Classes now mirrors the app gallery cards.
- Auth pages redesigned around supplied artwork with a frosted-glass
  feature panel; forms use the shared app inputs/buttons.
- Consolidated duplicate images (single farm banner, WebP crops) and
  removed unused assets — roughly 7 MB lighter `public/` + `images/`.

### Fixed

- Buttons across the site no longer inherit underlines from body-link styles.
- Mobile header/popover/filter overflow fixes at small widths; history
  rows are fully clickable with simplified filters.
- Footer links now point at real destinations (in-app scanner after
  sign-up, Photo Guide, Technology stack anchors) with no duplicates.

## [0.1.0] — initial full-stack release

- Next.js 16 frontend (marketing site + auth + workspace on two hostnames),
  FastAPI EfficientNetB3 inference over 38 Plant Village classes, Supabase
  Auth/Postgres/Storage, 60 backend tests, CI on every pull request.

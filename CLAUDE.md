# Notes for Claude

## Shared context: claude-hub

Eyad keeps his memory, project index and where-we-left-off notes in the private repo `EyadOraby/claude-hub`, shared by both his Claude accounts and all his devices. On his PC it is at `X:\Projects\claude-hub`, and its memory loads in every Claude Code session there.

- **Start:** in a cloud session, add `EyadOraby/claude-hub` as a second repository (or clone it). Read its `memory/MEMORY.md`, `projects/NOW.md` (where we left off), the Tabkha row in `projects/INDEX.md`. This app's brand guide is `docs/BRAND.md`; the portfolio's `docs/PLAN.md` and `docs/STATUS.md` cover all the showcase apps.
- **Stop:** update this project's thread in the hub's `projects/NOW.md` (last step, next step, branch or PR), save decisions as the hub's `CLAUDE.md` says, and push the hub to `main`.

## This app

- Flutter, current stable. English and Arabic with right-to-left layouts; every screen is checked on phone, tablet and desktop in both languages by the screen tests.
- Keep `flutter analyze` at zero findings and the tests green; CI runs both on every pull request, builds the web app, deploys GitHub Pages from `main` and publishes the Android APK.
- Dependency updates arrive weekly from Dependabot; merge them when CI is green, and handle major updates one at a time.

## Git

- Work on a branch, open a pull request, and merge it once CI passes.
- Plain, clean commit messages. Never add Claude attribution: no "Co-Authored-By: Claude" trailer and no "Generated with Claude Code" line in commits or pull requests.

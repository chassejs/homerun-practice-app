# Changelog

`changelog.js` is the source of truth for what the app displays. This file is a hand-maintained mirror and must be updated alongside it.

Numbering scheme: a minor update adds 0.1; a major update adds 1.0 and resets the minor to 0.

## v1.11 — 2026-12-28 (minor) — Field layout, in-app dialogs, and print dates

- On a phone, the drill library starts higher: filters scroll in one row and age/level stay side by side.
- Save, clear, delete, and import now use in-app dialogs instead of the browser prompt boxes.
- Status messages appear under the header so they no longer cover the practice plan.
- Printed plans show a readable date, and drill detail badges use distinct age and duration colours.

## v1.10 — 2026-12-28 (minor) — Stations layout, modal access, and dugout tap targets

- Stations mode now hides the sequential drill list, so the plan panel shows one layout at a time.
- Load, drill detail, feedback, and What's New dialogs close with Escape, keep keyboard focus inside, and lock background scrolling.
- Buttons, filters, and plan controls are larger for phone and dugout use, durations use aligned figures, and motion is reduced when the device asks for it.
- Offline install now includes the drill video list and app icons.

## v1.9 — 2026-12-27 (minor) — Phone layout and drill count

- On a phone, adding a drill with a long name no longer makes the whole page scroll sideways.
- The drill count in the introduction and in Help now matches the library: 391 drills.
- Screen readers announce the plan list and the skill filters correctly.

## v1.8 — 2026-11-02 (minor) — Admin portal and last-updated date

- The footer shows the date this version was last updated, next to the version number.
- Admin opens a portal for this browser. Sign in with username admin and password admin, then add other admins or change any admin's password. Passwords are stored only as hashes on this device.
- The portal lists feedback comments sent from this browser so an admin can mark each one new, reviewed, or resolved. Sending feedback still opens the email as before.

## v1.7 — 2026-08-23 (minor) — More demo videos (191 drills)

- Demo video coverage expanded from 85 to 191 drills — more than doubled. No feature changes; this is a content-only update to the video library.

## v1.6 — 2026-08-22 (minor) — "Has video" filter + suggest a drill

- New "🎥 Has video only" checkbox in Browse Drills narrows the library to just the drills with a demo video.
- The feedback form now has a "Suggest a drill to add" option, with a drill name field and an optional YouTube link field.

## v1.5 — 2026-08-22 (minor) — Demo video links for drills

- 85 drills in the library now show a red camera icon — click it to watch a demonstration video (opens in a new tab). More drills will get videos in follow-up updates.

## v1.4 — 2026-08-21 (minor) — Fix: updates could fail to reach you

- The offline cache now changes with every release. Previously the cache name never changed between deploys, so you could keep seeing an old version even after a new one shipped.

## v1.3 — 2026-08-21 (minor) — Fix mobile layout overflow

- Fixed a horizontal scrolling/overflow bug on narrow phone screens (≤375px) that cut off the right edge of the Practice Planner.

## v1.2 — 2026-08-21 (minor) — Drill library navigation redesign

- Browse Drills, Skill Plans, and Roadmap are now tabs instead of stacked sections — no more scrolling past the entire drill library to find a pre-built plan or the skill roadmap.
- Session Configuration now starts collapsed to get out of the way once you've filled it in.
- Undo Last and Clear Plan moved next to Save/Load/Export/Import/Print, where the rest of the plan controls live.

## v1.1 — 2026-08-20 (minor) — Drill library Roadmap + Level filter, new app icon

- New Roadmap view in the drill library — browse drills organized by skill progression.
- New Level filter to narrow the drill library to a specific skill level.
- Refreshed app icon.

## v1.0 — 2026-08-19 (major) — First release — split from Homerun Lineup

- The Practice Planner is now its own app, split out of Homerun Lineup v2.2 so it can grow independently.
- Browse a searchable library of 368 drills sourced from the Youth Baseball Canada knowledge base.
- Build a timed practice plan — Sequential drills or multi-station mode — with a live time budget bar.
- Skill-focused pre-built plans you can load with one click.
- Save plans to this browser, print a clean practice sheet, and export/import your saved plans as a JSON file.
- Send feedback straight from the app, and get notified in-app when a new version is published.

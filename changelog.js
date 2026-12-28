/* ===================================================================
   Homerun Practice — changelog.js
   Single source of truth for the What's-New modal and changelog.html.
   CHANGELOG.md is a hand-maintained mirror that must be updated
   alongside this array.
   =================================================================== */

window.HRP_CHANGELOG = (function () {
  'use strict';

  return [
    {
      version: '1.11',
      date: '2026-12-28',
      type: 'minor',
      title: 'Field layout, in-app dialogs, and print dates',
      highlights: [
        'On a phone, the drill library starts higher: filters scroll in one row and age/level stay side by side.',
        'Save, clear, delete, and import now use in-app dialogs instead of the browser prompt boxes.',
        'Status messages appear under the header so they no longer cover the practice plan.',
        'Printed plans show a readable date, and drill detail badges use distinct age and duration colours.'
      ]
    },
    {
      version: '1.10',
      date: '2026-12-28',
      type: 'minor',
      title: 'Stations layout, modal access, and dugout tap targets',
      highlights: [
        'Stations mode now hides the sequential drill list, so the plan panel shows one layout at a time.',
        'Load, drill detail, feedback, and What\'s New dialogs close with Escape, keep keyboard focus inside, and lock background scrolling.',
        'Buttons, filters, and plan controls are larger for phone and dugout use, durations use aligned figures, and motion is reduced when the device asks for it.',
        'Offline install now includes the drill video list and app icons.'
      ]
    },
    {
      version: '1.9',
      date: '2026-12-27',
      type: 'minor',
      title: 'Phone layout and drill count',
      highlights: [
        'On a phone, adding a drill with a long name no longer makes the whole page scroll sideways.',
        'The drill count in the introduction and in Help now matches the library: 391 drills.',
        'Screen readers announce the plan list and the skill filters correctly.'
      ]
    },
    {
      version: '1.8',
      date: '2026-11-02',
      type: 'minor',
      title: 'Admin portal and last-updated date',
      highlights: [
        'The footer shows the date this version was last updated, next to the version number.',
        'Admin opens a portal for this browser. Sign in with username admin and password admin, then add other admins or change any admin\'s password. Passwords are stored only as hashes on this device.',
        'The portal lists feedback comments sent from this browser so an admin can mark each one new, reviewed, or resolved. Sending feedback still opens the email as before.'
      ]
    },
    {
      version: '1.7',
      date: '2026-08-23',
      type: 'minor',
      title: 'More demo videos (191 drills)',
      highlights: [
        'Demo video coverage expanded from 85 to 191 drills — more than doubled. No feature changes; this is a content-only update to the video library.'
      ]
    },
    {
      version: '1.6',
      date: '2026-08-22',
      type: 'minor',
      title: '"Has video" filter + suggest a drill',
      highlights: [
        'New "🎥 Has video only" checkbox in Browse Drills narrows the library to just the drills with a demo video.',
        'The feedback form now has a "Suggest a drill to add" option, with a drill name field and an optional YouTube link field.'
      ]
    },
    {
      version: '1.5',
      date: '2026-08-22',
      type: 'minor',
      title: 'Demo video links for drills',
      highlights: [
        '85 drills in the library now show a red camera icon — click it to watch a demonstration video, which opens in a new tab. More drills will get videos in follow-up updates.'
      ]
    },
    {
      version: '1.4',
      date: '2026-08-21',
      type: 'minor',
      title: 'Fix: updates could fail to reach you',
      highlights: [
        'The offline cache now changes with every release. Previously the cache name never changed between deploys, so once installed as an app (or just left open a while), you could keep seeing an old version even after a new one shipped — the "update available" prompt still worked, but silently reopening the app did not always pick up the fix underneath it.'
      ]
    },
    {
      version: '1.3',
      date: '2026-08-21',
      type: 'minor',
      title: 'Fix mobile layout overflow',
      highlights: [
        'Fixed a horizontal scrolling/overflow bug on narrow phone screens (≤375px) that cut off the right edge of the Practice Planner.'
      ]
    },
    {
      version: '1.2',
      date: '2026-08-21',
      type: 'minor',
      title: 'Drill library navigation redesign',
      highlights: [
        'Browse Drills, Skill Plans, and Roadmap are now tabs instead of stacked sections — no more scrolling past the entire drill library to find a pre-built plan or the skill roadmap.',
        'Session Configuration now starts collapsed to get out of the way once you\'ve filled it in.',
        'Undo Last and Clear Plan moved next to Save/Load/Export/Import/Print, where the rest of the plan controls live.'
      ]
    },
    {
      version: '1.1',
      date: '2026-08-20',
      type: 'minor',
      title: 'Drill library Roadmap + Level filter, new app icon',
      highlights: [
        'New Roadmap view in the drill library — browse drills organized by skill progression.',
        'New Level filter to narrow the drill library to a specific skill level.',
        'Refreshed app icon.'
      ]
    },
    {
      version: '1.0',
      date: '2026-08-19',
      type: 'major',
      title: 'First release — split from Homerun Lineup',
      highlights: [
        'The Practice Planner is now its own app, split out of Homerun Lineup v2.2 so it can grow independently.',
        'Browse a searchable library of 368 drills sourced from the Youth Baseball Canada knowledge base.',
        'Build a timed practice plan — Sequential drills or multi-station mode — with a live time budget bar.',
        'Skill-focused pre-built plans you can load with one click.',
        'Save plans to this browser, print a clean practice sheet, and export/import your saved plans as a JSON file.',
        'Send feedback straight from the app, and get notified in-app when a new version is published.'
      ]
    }
  ];
}());

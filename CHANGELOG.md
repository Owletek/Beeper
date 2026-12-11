# Changelog

Every push to `main` bumps the patch version and publishes a GitHub Release. The newest version is at the top.

## v1.1.5 – 2026-12-11

- Refresh README to match the current app and release process

## v1.1.4 – 2026-12-11

- Move CSS out of index.html into style.css

## v1.1.3 – 2026-12-11

- Move JavaScript out of index.html into app.js

## v1.1.2 – 2026-12-11

- Publish GitHub Releases with version history

## v1.1.1 – 2026-12-11

- The name Owletek in the footer links to GitHub, with the GitHub logo.
- The version number now goes up automatically on every push to `main`.

## v1.1.0 – 2026-12-11

- The running timer survives a page reload, a closed and reopened tab, or a tab the browser discarded. It continues within the same day; a new day starts switched off. A reminder that was due while the page was closed fires once, with no backlog. (Thanks to @Swejzi, #1)
- After a reload the page shows a **Turn sound on** button, because browsers keep sound muted until the first click.
- A second tab no longer starts a parallel timer; it says the beeper is already running elsewhere.
- **Stop** clears the saved timer state.
- The footer shows the version number and copyright.

## v1.0.0 – 2026-12-04

First public version.

- Your own list of activities with daily targets (e.g. squats 3×, hang 2×, stretch 1×).
- Smart picking: every activity is offered once before any repeats, then the rest at random or in list order.
- Three-tone beep, full-screen card, flashing tab title and an optional system notification; optional repeat every 20 s until confirmed.
- An activity counts only after **Done**; **In 5 minutes** snoozes it.
- Lunch break window with no reminders, and a one-click pause for calls and meetings (15–90 minutes).
- The day resets at 8:00.
- Reality check of the daily plan against your office hours.
- Statistics: 14-day chart, 7-day average, streak of 100 % days and a per-activity breakdown.
- Czech and English, light and dark mode.

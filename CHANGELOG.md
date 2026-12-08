# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.2] - 2026-12-08

Adds **Undo** to the one-click **Complete** action.

### Added

- Completing a memo now offers **撤销 / Undo** in the success notice for 8 seconds. Undoing
  restores the memo with its original id, text, timestamps, and position in the day's list
  (or in the long-term list), so nothing about the memo changes.
- Two same-origin routes back this: `POST /dsh-memo/api/restore` (`{ date, item, index }`)
  and `POST /dsh-memo/api/longterm/restore` (`{ item, index }`). Restoring a memo that is
  already back returns `409`, and the UI treats that as success instead of duplicating it.
- The undo offer is cleared when the day or the tab changes, and the notice expires after the
  window with a "the undo window has passed" message.

### Notes

- **HTTP surface grows from 12 to 14 routes.** `test/repo-check.mjs` and both READMEs are
  updated accordingly.
- **Data schema stays at version 4.** No migration is needed; the data file is unchanged.
- Completing still deletes immediately through the existing `delete` / `longterm/delete`
  routes. Add, edit, delete (with its two-step confirmation), drag reorder, drag to another
  day, clear day, calendar display, and long-term behaviors are unchanged.

## [1.1.1] - 2026-12-07

Removes the **Move to today** (移至今天) action.

### Removed

- The per-memo **Move to today** button that appended a memo from another date to today's
  list, together with its two UI strings (`moveToToday`, `moving`) in both the Simplified
  Chinese and English dictionaries, its button-only callback, and the `.dcm-text-btn.is-move`
  style. Dragging a memo onto a day in the calendar still moves it to that date, so
  `moveMemoToDate`, the `movedToToday` / `movedToDate` notices, `movingId`, and the
  `/dsh-memo/api/move` route are unchanged.

### Notes

- **No HTTP surface change.** The route count stays at 12.
- **Data schema stays at version 4.** No migration is needed.
- Add, edit, complete, delete (with its two-step confirmation), drag reorder, drag to another
  day, clear day, calendar display, and long-term behaviors are unchanged.

## [1.1.0] - 2026-12-06

Adds a one-click **Complete** action that immediately deletes the finished memo.

### Added

- A **Complete** (完成) action on every daily memo card and every long-term memo card, next to
  the existing **Edit** and **Delete** actions. One click marks the memo complete and removes
  it from the list immediately — no second confirmation — and the deletion is persisted
  through the existing `delete` / `longterm/delete` routes, so it survives a page reload.
- A short success notice after completing (`已完成，备忘录已删除` /
  `Completed — memo deleted`), a busy label while the request is in flight (`完成中…` /
  `Completing…`), and updated day counts, latest-memo previews, and month/total summaries as
  soon as the memo is gone.
- Localized strings for the new action in both the Simplified Chinese and English dictionaries.

### Notes

- **No HTTP surface change.** Completion reuses the existing delete routes; the route count
  stays at 12.
- **Data schema stays at version 4.** No migration or data-file change is needed.
- The existing add, edit, delete (with its two-step confirmation), drag reorder, move, clear
  day, calendar display, and long-term behaviors are unchanged.
- Verified against DSH `0.2.2-rc.1` (Desktop / Web GUI).

## [1.0.0] - 2026-12-04

First public release of the DSH memo calendar plugin, installable from GitHub as
`ZSj925/dsh-plugin-memo-calendar`.

### Added

- A full month calendar in the DSH main panel, opened from the sidebar panel list
  (`sidebar.panellist`, order 20); weeks start on Monday, with previous / next month
  navigation and a Today shortcut.
- Any number of independent memos per day, added one at a time; selecting a date shows
  that day's list and composer.
- A composer at the bottom of the day panel: add with the **Add** button or
  `Ctrl`/`Cmd` + `Enter`.
- Inline editing (**Edit** / **Save** / **Cancel**, with `Ctrl`/`Cmd` + `Enter` to save and
  `Esc` to cancel), deletion behind a second-click confirmation, and a two-step
  **Clear day** action.
- Drag the grip handle to reorder a day's memos immediately; the order is persisted and
  survives restarts.
- On any day other than today, **Move to today** appends a memo to today's list; dragging a
  dated memo onto another calendar day moves it to that date.
- A separate **Long-term** tab (no dates) with its own add / edit / delete, drag reorder and
  persisted order; long-term memos are independent of any date and do not count toward
  daily entries.
- Calendar cells show the day's memo count and a preview of the latest memo; month and total
  summaries report day/memo totals.
- Today is marked with a tinted cell, a subtle ring, and a small dot beside the date, while
  the date itself looks like every other day.
- Light and dark themes following the host's `--dsw-*` tokens; UI copy localized in English
  and Simplified Chinese through the client locale service, with the current DSH interface
  language selected automatically.
- Local-first storage in `<DSH_HOME>/memo-calendar/entries.json` (default
  `~/.dsh/memo-calendar/entries.json`), data schema version 4: serialized writes landed with
  write-temp + rename, corrupt files preserved as `entries.json.corrupt-<timestamp>`, and
  automatic normalization of older data (single-text day entries, the old `longTerm` flag,
  and the notebook-era `notes.json`).
- No network requests and no telemetry: all reads and writes are same-origin requests from
  the Web UI to the local host routes.
- 12 same-origin JSON routes under `/dsh-memo/api/` — `ping`, `list`, `add`, `update`,
  `delete`, `reorder`, `move`, `longterm/add`, `longterm/update`, `longterm/delete`,
  `longterm/reorder`, `clear` — guarded against explicit cross-site requests and
  `Origin`/`Host` mismatches.
- DSH client integration: a `main` panel named `memo-calendar` and the matching
  `sidebar.panellist` icon registration; plugin metadata in `locale/{zh,en}.json` and an
  original SVG icon.
- Zero-dependency repository checks: `npm run check` (syntax checks for both halves plus
  `test/repo-check.mjs`), `npm test`, and a GitHub Actions workflow running both on pushes to
  `main`, tags, and pull requests.
- Documentation: bilingual README with screenshots, this changelog, a contributing guide, and
  issue / pull-request templates.

### Notes

- **First public release.** Version 1.0.0 is the first published version of the plugin.
- **Version line restarts at 1.0.0.** Pre-public iterations used internal 4.x version
  numbers; the public version line starts fresh at 1.0.0.
- **Data schema stays at version 4.** The `entries.json` format did not change in this
  release, so existing data files keep working and are read without migration.
- Verified against DSH `0.2.2-rc.1` (Desktop / Web GUI). There is no build step: the
  repository itself is the installable bundle.

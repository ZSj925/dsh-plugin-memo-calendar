# dsh-plugin-memo-calendar · Calendar memos

> [简体中文](README.md) · English

[![CI](https://github.com/ZSj925/dsh-plugin-memo-calendar/actions/workflows/ci.yml/badge.svg)](https://github.com/ZSj925/dsh-plugin-memo-calendar/actions/workflows/ci.yml)
[![Latest release](https://img.shields.io/github/v/release/ZSj925/dsh-plugin-memo-calendar?color=blue)](https://github.com/ZSj925/dsh-plugin-memo-calendar/releases)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![DSH](https://img.shields.io/badge/DSH-0.2.2--rc.1-blueviolet.svg)](https://github.com/deepseek-ai)

Turn a month calendar in **DeepSeek Harness (DSH)** into a collection of daily memos:
pick a day, add memos one at a time, and edit, reorder, move, complete, or delete each of
them independently. A separate **long-term list** holds memos that have no date. Everything is
stored on this machine; the plugin has no build step and no runtime dependencies, its UI
is bilingual, and it follows the host's light/dark theme.

> Compatible with DSH `0.2.2-rc.1` (Desktop / Web GUI). Reload the Web UI after installing.

---

## 📸 Screenshots

| Month overview: pick a day, its memos show on the right | Day memos: list, timestamps, and the composer at the bottom |
| --- | --- |
| ![Month overview](docs/images/01-calendar.png) | ![Day memos](docs/images/02-day-memos.png) |

![Long-term tab: an independent list that is not tied to any date](docs/images/03-long-term.png)

## ✨ Features

### 📅 Calendar and daily memos

- A full month calendar in the main panel, opened from the sidebar panel list; weeks start
  on Monday, with previous / next month navigation and a Today shortcut.
- Any number of independent memos per day, added one at a time; click a date to view or
  add memos for that day.
- Composer at the bottom of the day panel: add with **Add** or press `Ctrl`/`Cmd` + `Enter`.
- Every memo is saved on its own with an update time; edit, delete, or complete it
  independently at any time.
- Calendar cells show the day's memo count and a preview of the latest memo; below the
  calendar you get day/memo totals for the month and for all dates.
- Today is marked with a tinted cell, a subtle ring, and a small dot beside the date, while
  the date itself looks like every other day.

### 🗂 Organizing

- **Edit**: click **Edit** to modify in place; `Ctrl`/`Cmd` + `Enter` saves, `Esc` cancels.
- **Delete**: click **Delete**, then **Confirm delete**, to avoid accidental removal.
- **Complete**: every memo has a **Complete** action. One click marks it done and deletes it
  immediately, with no second confirmation; day counts, previews, summaries, and the
  long-term tab update at once. For 8 seconds the notice offers **Undo**, which restores the
  memo with its original id, timestamps, and list position.
- **Reorder**: drag the grip handle on the left of a memo to reorder the day's list; the
  new order is saved immediately and survives restarts.
- **Drop on another day**: drag a memo by its handle onto another calendar day to move it
  to that date.
- **Clear day**: needs a second confirmation; the day is then removed from the calendar.

### 🗒 Long-term memos

- The **Long-term** tab is an independent list with no dates: add, edit, complete, and delete
  long-term memos there, or drag the left handle to reorder them; the order is saved.
- Long-term memos live in the top-level `longTerm` array of the data file, independent of
  any date, and do not count toward daily calendar entries.
- Memos marked long-term by older versions are migrated into this independent list
  automatically when read.

### 🎨 Look and feel

- Light and dark themes follow the host's `--dsw-*` tokens, so the panel matches the rest of
  the DSH UI.
- All UI copy is available in Simplified Chinese and English, following the DSH interface
  language.
- Today marker, per-day counts, latest-memo previews, and summary totals make the
  distribution of records easy to scan.

### 🔒 Data

- The data lives in a single local JSON file: no external network requests, no uploads, no
  telemetry.
- Writes are serialized and landed with write-temp + rename; a corrupt file is preserved as
  a backup instead of being overwritten.

## 🚀 Install

Requirements:

- DSH `0.2.x` (verified against `0.2.2-rc.1`, Desktop / Web GUI).
- No build step: the repository is itself an installable DSH bundle — `package.json` declares
  `dsh.bundle.patch` pointing at `cordis.patch.yml`, the host half is `lib/index.js`, and the
  browser half is `lib/client.js`; no dependencies, no bundler.

From GitHub:

```bash
dsh plugin add github:ZSj925/dsh-plugin-memo-calendar
```

Or install the checked-out directory:

```bash
dsh plugin add link:/absolute/path/to/dsh-plugin-memo-calendar
```

Reload the Web UI after installation. The calendar icon appears in the sidebar's panel list;
selecting it opens the calendar. If the entry is missing, check that
`dsh-plugin-memo-calendar` is enabled under **Settings → Plugins**, then refresh the page.

## 📖 Usage

1. **Open the panel**: reload the Web UI after installing, then select **Memos** (calendar
   icon) in the sidebar panel list; the panel starts on today.
2. **Pick a date**: click any day in the month calendar to view its memos; use the arrows
   in the header to switch months and **Today** to jump back.
3. **Add**: write a memo in the composer at the bottom of the panel, then click **Add** or
   press `Ctrl`/`Cmd` + `Enter`. Add another one right after — each is separate.
4. **Edit / complete / delete**: every memo has **Edit**, **Complete**, and **Delete**
   actions. Deletion needs a second confirmation; **Complete** marks the memo done and
   deletes it immediately — **clicked by mistake? hit Undo in the notice within 8 seconds**
   and the memo comes back as it was; while editing `Ctrl`/`Cmd` + `Enter` saves and
   `Esc` cancels.
5. **Reorder**: drag the grip handle on the left of a memo to reorder the day's list; the
   order is saved when you drop it.
6. **Move**: drag a memo by its handle onto another calendar day to move it to that date.
7. **Clear a day**: click **Clear day** in the top-right corner, then confirm.
8. **Long-term memos**: switch to the **Long-term** tab and add entries with no date; drag
   reordering there is saved as well.

## 🔒 Data and privacy

The data lives in a single local JSON file:

```text
<DSH_HOME>/memo-calendar/entries.json      # default: ~/.dsh/memo-calendar/entries.json
```

```json
{
  "version": 4,
  "entries": {
    "2026-11-16": {
      "items": [
        {
          "id": "6f0d0e1a-…",
          "text": "First memo for the day.",
          "createdAt": "2026-11-16T10:00:00.000Z",
          "updatedAt": "2026-11-16T10:00:00.000Z"
        }
      ]
    }
  },
  "longTerm": [
    {
      "id": "88d1c5b2-…",
      "text": "A long-term memo with no date.",
      "createdAt": "2026-11-16T10:05:00.000Z",
      "updatedAt": "2026-11-16T10:05:00.000Z"
    }
  ]
}
```

- The top-level `version` is the **data format version** (currently `4`), not the plugin
  version.
- Long-term memos live in the top-level `longTerm` array; deleting the last daily memo of a
  day removes that day from the calendar.
- Every change is written immediately: writes are serialized and landed with write-temp +
  rename, so an interrupted save cannot leave a half-written file.
- A file that cannot be parsed is preserved as `entries.json.corrupt-<timestamp>` instead of
  being overwritten; the next save creates a fresh `entries.json`.
- To back up the calendar, copy that one file. To restore, quit DSH and put the backup back
  at the same path.
- Limits: 200,000 characters per memo, 200 memos per day, 5,000 days, and 1,000 long-term
  memos.

Earlier data is normalized on read without losing existing text:

- the previous single-text day entry becomes one memo item for that day;
- memos carrying the old `longTerm` flag are moved into the top-level `longTerm` array;
- the notebook-era `notes.json` is imported one item per note (title and body merged).

**Privacy**: the plugin makes no external network requests — no account, no cloud, no
telemetry. All reads and writes are same-origin requests from the Web UI to the local
`/dsh-memo/api/` routes. Your memos never leave this machine.

## ❓ FAQ and troubleshooting

### The calendar icon is missing from the sidebar

- Reload the Web UI once after installing; a disabled plugin does not register the entry.
- Under **Settings → Plugins**, confirm `dsh-plugin-memo-calendar` is enabled and reports
  version `1.1.2`.
- Confirm the DSH version is supported (verified baseline `0.2.2-rc.1`); restart DSH if
  necessary and refresh the page.

If the panel opens but reports that the local storage service did not answer, the host half
routes are not loaded: confirm the plugin is enabled and the DSH version is supported, then
restart DSH and refresh.

### Where is the data? How do I back it up or reset it?

- The file is always `<DSH_HOME>/memo-calendar/entries.json` (default
  `~/.dsh/memo-calendar/entries.json`); the `DSH_HOME` environment variable can relocate
  that default location.
- Backup: copy `entries.json`. Restore: quit DSH, put the backup back at the same path, then
  start DSH again.
- Reset: quit DSH and delete `entries.json`; the next start begins with empty data. To clear
  a single day, use **Clear day** in the panel instead.

### Why does the data file say `"version": 4`?

That is the **data format version** of entries.json, not the plugin version. The plugin uses
it to normalize older data on read; 1.0.0, 1.1.0, and 1.1.2 did not change the data format,
so it stays at `4`, and updating the plugin does not touch your memos.

### What is the difference between the plugin version and the data version?

The plugin version (`1.1.2` in `package.json` / GitHub Releases) is the release version:
`1.0.0` was the first public release, `1.1.0` added the one-click **Complete** action, and
`1.1.2` adds **Undo** for it. The data version (`"version": 4` inside entries.json) is the storage format version. The
two evolve independently: `version` only increases when the data format changes, and the
plugin then migrates old data automatically on read.

### Why is there no cloud sync / multi-device sync?

By design: the plugin only reads and writes a local file — no network requests, no account,
no uploads. To use it on multiple devices, copy `entries.json` manually.

### How do I uninstall it?

Remove the plugin in DSH (matching the way it was installed):

```bash
dsh plugin remove dsh-plugin-memo-calendar
```

Refresh the page and the entry and styles are gone; you can also disable it in the plugin
manager before removing it. Uninstalling does not delete the data file — delete
`<DSH_HOME>/memo-calendar/entries.json` manually if you want to clean that up as well.

## 🧑‍💻 Development and testing

No bundler is needed: the host half is a plain ESM module (`lib/index.js`), and the browser
half is a lazy `window.__ModuleLoader__` factory (`lib/client.js`). No build step, no runtime
dependencies.

The repository ships zero-dependency checks (Node.js ≥ 20):

```bash
npm run check   # syntax checks for both halves + repository consistency (manifest / links / changelog / CI)
npm test        # repository consistency checks
```

`test/repo-check.mjs` validates the manifest fields, the 12 routes against the READMEs, the
locale files, relative documentation links, screenshot PNGs, the CHANGELOG version, and the
CI wiring. CI (`.github/workflows/ci.yml`) runs the same two commands on pushes to `main`, on
`v*` tags, and on pull requests.

Directory layout:

```text
dsh-plugin-memo-calendar/
├─ lib/index.js          # host half: 12 same-origin HTTP routes, entries.json I/O and legacy migration
├─ lib/client.js         # browser half: main panel + sidebar.panellist icon (React, no build)
├─ cordis.patch.yml      # DSH bundle patch row
├─ locale/{zh,en}.json   # plugin metadata strings (zh / en)
├─ icon.svg              # original icon
├─ docs/images/          # README screenshots
├─ test/repo-check.mjs   # zero-dependency repository consistency checks
├─ .github/workflows/ci.yml
├─ package.json          # bundle manifest: dsh.bundle.patch + dsh.client(web)
├─ CHANGELOG.md
├─ CONTRIBUTING.md       # dev setup, check commands, commit and PR conventions
├─ README.md / README.en.md
└─ LICENSE
```

Released under the [MIT](LICENSE) license; read [CONTRIBUTING.md](CONTRIBUTING.md) before
sending changes.

## 🔌 HTTP surface

<details>
<summary>14 same-origin JSON routes (click to expand)</summary>

The host registers 14 same-origin JSON routes under `/dsh-memo/api/`, accepting only
same-origin requests from the DSH Web UI:

| Method | Path | Body | Result (key fields) |
| --- | --- | --- | --- |
| GET | `/dsh-memo/api/ping` | — | `{ ok, name, version, days, memos, longTermMemos, dataFile }` |
| GET | `/dsh-memo/api/list` | — | `{ version, entries, longTerm, days, memos, longTermMemos }` |
| POST | `/dsh-memo/api/add` | `{ date, text }` | `{ item, items, days, memos }` |
| POST | `/dsh-memo/api/update` | `{ date, id, text }` | `{ item, items, days, memos }` |
| POST | `/dsh-memo/api/delete` | `{ date, id }` | `{ ok, removed, items, days, memos }` |
| POST | `/dsh-memo/api/reorder` | `{ date, ids }` | `{ items, days, memos }` |
| POST | `/dsh-memo/api/move` | `{ fromDate, toDate, id }` | `{ item, fromItems, toItems, days, memos }` |
| POST | `/dsh-memo/api/longterm/add` | `{ text }` | `{ item, longTerm, longTermMemos }` |
| POST | `/dsh-memo/api/longterm/update` | `{ id, text }` | `{ item, longTerm, longTermMemos }` |
| POST | `/dsh-memo/api/longterm/delete` | `{ id }` | `{ ok, removed, longTerm, longTermMemos }` |
| POST | `/dsh-memo/api/longterm/reorder` | `{ ids }` | `{ longTerm, longTermMemos }` |
| POST | `/dsh-memo/api/restore` | `{ date, item, index }` | `{ item, items, days, memos }` |
| POST | `/dsh-memo/api/longterm/restore` | `{ item, index }` | `{ item, longTerm, longTermMemos }` |
| POST | `/dsh-memo/api/clear` | `{ date }` | `{ ok, removed, days, memos }` |

Dates are local calendar dates in `YYYY-MM-DD` form. Routes refuse explicit cross-site
requests (`Sec-Fetch-Site: cross-site`) and an `Origin` that does not match `Host`. `days` is
the number of days with memos, `memos` is the combined count of daily and long-term memos,
and `longTermMemos` reports the long-term count separately; `dataFile` in `ping` is the data
file name without the directory.

</details>

## 🔗 Links

- [Changelog](CHANGELOG.md)
- [Contributing guide](CONTRIBUTING.md)
- [Issues](https://github.com/ZSj925/dsh-plugin-memo-calendar/issues)
- [简体中文 README](README.md)
- [MIT License](LICENSE)

If this plugin is useful to you, a ⭐ Star is appreciated.

---

[MIT](LICENSE) © 2026 ZSj925

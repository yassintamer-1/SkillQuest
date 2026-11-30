# ⚡ SkillQuest — Turn Your Life Into a Game

A dark, neon-styled RPG dashboard for your daily habits. Complete quests, earn XP, level up, build streaks, unlock achievements and climb the leaderboard.

## Run it

Just open `index.html` in a browser — no install, no build step, no backend.

Or serve the folder locally:

```bash
python -m http.server 3000
# then visit http://localhost:3000
```

## Deploy to GitHub Pages

This is a plain HTML/CSS/JS site — there is no Vite/React build and no `base` setting to configure.

**Option A (recommended, deployment-proof): single file**

```bash
node build.js
```

This generates `dist/index.html` with the CSS and JavaScript inlined, plus `dist/.nojekyll`. Upload the contents of `dist/` to your repo (or point GitHub Pages → *Deploy from a branch* at the branch/folder containing that file). With no separate asset URLs, styling cannot break from path or folder mistakes.

**Option B: keep source files separate**

Commit `index.html`, `css/styles.css` and `js/app.js` together to the branch/folder GitHub Pages serves (repo root or `/docs`). The paths are relative, so they work at `username.github.io/repo-name/` as well as at the domain root. Don't upload `index.html` by itself.

After deploying, hard-reload with **Ctrl + Shift + R** to bypass cached files.

## Sign in & saved progress

Each player signs in with a username and a 4–6 digit PIN. Every account gets its own save, so quests, XP, streaks, achievements, stats and profile settings are kept separately and restored automatically on your next visit. Use the account button at the bottom of the sidebar to switch accounts, export/import a backup file, or sign out.

These are **local accounts**: data lives in this browser's `localStorage`, not on a server. The PIN is only a lightweight local gate, not real security — don't reuse an important password, and use **Export save** to back up progress or move it to another browser.

## Features

- **Local sign-in** — separate saves per username, PIN gate, account switching and JSON backup/restore
- **Daily quests** — create, edit and delete quests; they reset automatically at midnight.
- **XP & levels** — Easy 10 XP, Medium 25 XP, Hard 50 XP, Epic 100 XP. Level threshold grows with every level.
- **Streaks** — complete at least one quest a day to keep your streak alive; break it and it resets.
- **12 achievements** — from first quest to 1000 XP, perfect days, early bird and night owl.
- **Statistics** — lifetime totals, 7-day XP chart, category distribution and quest history.
- **Leaderboard** — compete against built-in rivals; your live rank updates as you earn XP.
- **Profile** — name, title, character class, avatar and five neon accent themes.
- **Extras** — confetti bursts, level-up celebrations, optional sound effects, responsive mobile layout and local save via `localStorage`.

## Files

```
index.html        markup + SVG icon sprite
css/styles.css    theme, layout, animations, responsive rules
js/app.js         state, game logic, rendering, interactions
```

All progress is stored in the browser under the `skillquest.save.v1` localStorage key. Use **Profile → Reset all progress** to start over.

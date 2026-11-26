# duke-web

The site of [duke-engine](https://github.com/Duke-Engine/duke-engine): what the engine is, the games made with it, and a
download button for each game's latest release. Next.js (App Router), deployed on Vercel.

Live at https://duke-web-eight.vercel.app.

A game's page reads its latest GitHub release (version, date, files) and offers the installer that fits the visitor's
system. Downloads go straight from GitHub: `/download/<game>/<platform>` answers with a redirect to a short-lived signed
link, so it works for a private repository too and no file passes through the site.

## Running

```
cp .env.example .env.local   # and fill it in
npm run dev
```

Without `.env.local`, with the GitHub CLI signed in: `GITHUB_TOKEN=$(gh auth token) npm run dev`.

```
npm test        # node --test
npm run build
```

## Environment

| Name | What |
| --- | --- |
| `GITHUB_TOKEN` | Reads the releases. Fine-grained, owner `Duke-Engine`, only the private game repositories, `Contents: Read-only`. The one on Vercel expires on 2027-11-27: replace it before then, or the private games' pages show no release. |
| `REVALIDATE_SECRET` | The key a game's CI sends to `/api/revalidate` after a release. |

## Adding a game

Add an entry to [`games.json`](games.json): `slug`, `name`, `repo` (`owner/name`), `tagline`, `description`, `cover` and
`shots` (paths under `public/games/<slug>/`; `cover` may be `null` and `shots` empty). The page finds the installers in
the repository's latest release by extension: `.msi`, `.dmg`, `.deb`, `.rpm`.

## A new release

The release is cached for an hour. To show a new one at once, the game's CI calls:

```
curl -fsS -X POST -H "Authorization: Bearer $REVALIDATE_SECRET" "https://<site>/api/revalidate?game=<slug>"
```

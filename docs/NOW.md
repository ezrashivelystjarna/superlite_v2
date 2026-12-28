# Now

Last updated 2026-12-28. Read this first, then `CLAUDE.md`. Why things are the way they are: `docs/look-decisions.md`.

## Not done

- **The site moved from GitHub Pages to Cloudflare on 2026-12-28.** GitHub Pages still gets every build as the way back. Switch it off a week later: remove the `deploy` job and the upload step from `.github/workflows/deploy.yml`. Not before 2027-01-04. The look admin online reads the Cloudflare site itself since 2026-12-28 (the `SITE` binding in `admin/wrangler.jsonc`), so it no longer needs GitHub Pages. Still to see on the real address: the owner signed in, with the panel open.
- **Branch `docs/handoff-2026-12-21` not merged on purpose:** `docs/NOW.md` replaces it, and its `npm ci` advice conflicts with main. Delete it when convenient.
- **CI still runs `npm install`, not `npm ci`** (`.github/workflows/deploy.yml`), because `npm ci` fails on the current lock file.

## Where things stand

- The rebuilt site is **live** since 2026-12-24 (`30403cd` on `main`): colour and type come from one saved look (Fournee), with the approved post fixes and picture descriptions. Every live page and file was compared with a build of the same commit: identical.
- The admin page is online behind its login. Its panel, a publish and an undo were tried on the real address, on the practice branch.
- The admin publishes to `main`, the live site. The owner has published a look there and gone back to the starting one; the live site was checked after both.
- The admin online now is the one from `b50a8d0` (reads the site from Cloudflare). Strangers are asked to sign in; signed in it is not checked yet. It names a draft's changes to pages out of sight, and asks before publishing them.
- Fournée 1.9.1 is live since 2026-12-25 (`0d30057`). To put later changes on `main` live, run `_for-ezra/01-go-live.cmd`.
- Fournée 1.9.0 came first. Public pages are the same as before it. The admin panel has "build a look from a picture". The "web address" box is switched off there, because the admin page may only talk to itself.
- The site before the rebuild is `e5a2b8b`.

## Next, in order

1. Fix the open bugs below.

If the live site ever looks wrong, put the previous version back first and look into it second.

Post dates come from the build's time zone. GitHub builds in UTC; a build on a computer in another zone can show some dates a day earlier. Compare with `TZ=UTC npm run build`.

## Open asks for the owner

- Possible typos in approved wording, not changed:
  - Riser feet post: "these will not been visible"
  - Mondrian post: "utilized tweezer and Xacto", "Different height color panels enhances"
  - Fan array post: "Final print files secures fans", and "brain cover design..." starts in lowercase
  - Weyland-Yutani post: a picture described as "optimized_IMG_1154"
  - "Mu-so Qb 2" in the text, "Mu-so Qb2" in the picture descriptions
  - Some picture descriptions repeat ("Templates", "Iterations", "Fitting", "Pendant sketches")

## Open bugs

| Id | What | Note |
|---|---|---|
| `superlitev2-6a92a7.18` | A light look prints the About page without the logo | Not seen with today's dark look |

## Known limits

- The look check says DIFFERENT for about 1037 pixels in the see-through gray letters; 4 of them are unexplained. See "The look check" in `CLAUDE.md`. Do not loosen it.
- While the admin panel is open, gray words look slightly thinner than they will when published. Read from the code, not watched in a browser.
- Work With Me sets its own text sizes, so single size steps in the panel do not move that page. Overall size and weight controls do.
- Changing the border colour does not move the box edges on the About phone box and the Pugs page, or post links. They follow the text colour.
- On a light background the Army of Me logo on About switches to the all-red version.
- The keyboard focus ring is the browser's own and does not follow the look.
- The look check does not record the Work With Me intro while it plays, how fast fades run, other browsers or printing.
- Text that is hard to read today is kept as it is. Nearest passing colours: `docs/look-audit.md`, section 7.

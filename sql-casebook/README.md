# Lion Coffee SQL casebook

A PostgreSQL practice app for data science mentees. Four business scenarios, 16 auto-checked SQL tasks, and a memo to write for each scenario. Postgres 19 (PGlite) runs entirely in the learner's browser, so there's no server or database to run.

Made by Leoson Hoay. [LinkedIn](https://www.linkedin.com/in/leoson-hoay/) · [MentorCruise](https://mentorcruise.com/mentor/leosonhoay/)

## Host it

The folder is plain static files. Serve it from any static host:

- **GitHub Pages:** push this folder to a repo, then go to Settings → Pages → Deploy from branch (root).
- **Netlify or Cloudflare Pages:** drag the folder onto the deploy page.
- **Locally:** `python3 -m http.server 8000` in this folder, then open http://localhost:8000. Opening index.html straight from disk won't work, because browsers block module scripts on file:// URLs.

## Files

- `index.html`: the app
- `cases.js`: scenarios, tasks, hints, reference solutions and model memos. Edit this to add scenarios.
- `check.js`: answer checker. It compares the learner's last result with the reference query.
- `seed.txt`: SQL that generates the Lion Coffee dataset. It's deterministic, so everyone gets the same numbers.
- `pglite/`: PGlite 0.6.3 (Postgres compiled to WebAssembly, Apache-2.0). The filesystem bundle is stored gzipped and base64-encoded as `pglite-data.gz.b64.txt`.

Lion Coffee Co., its people and all data are fictional.

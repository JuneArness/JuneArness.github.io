# JuneArness GitHub Pages Portfolio Refresh

This package refreshes the existing GitHub Pages home page for `JuneArness`.

## Where this goes

Upload the **contents of this `site` folder** to the root of the existing repository:

`https://github.com/JuneArness/JuneArness.github.io`

The live address is:

`https://junearness.github.io/`

This is a static HTML, CSS and JavaScript website. There is no build step, npm install, backend or database.

## Before uploading

1. Download this ZIP and choose **Extract All**.
2. Open the extracted `site` folder.
3. Keep the files together: `index.html`, `style.css`, `app.js`, and this README.
4. The project screenshots and SAP logo are referenced from the existing `sap-development-solutions-portfolio` repository using raw GitHub URLs. Keep that source repository public and do not rename those image files unless you also update `app.js` and `index.html`.

## Preview locally

With Python 3.11 installed, open a terminal in this folder and run:

```bash
python -m http.server 8000
```

Open `http://localhost:8000` in your browser. Stop the server with `Ctrl + C`.

You can also open `index.html` directly for a basic preview, but the local server is recommended.

## Upload to the existing GitHub Pages repository

1. Open `https://github.com/JuneArness/JuneArness.github.io`.
2. Confirm you are on the `main` branch.
3. Choose **Add file → Upload files**.
4. Drag in the files from this `site` folder (not the `site` folder itself).
5. GitHub will ask whether to replace the existing `index.html`; confirm the replacement.
6. Add `style.css` and `app.js` as new files.
7. Commit the changes with a message such as `Refresh developer portfolio homepage`.

Do not delete the existing `css/`, `images/` or `js/` folders during this upload. The refreshed home page no longer depends on them, but leaving them in place preserves the previous site files until you have reviewed the new page.

## Publish

The repository already uses GitHub Pages. After committing, wait for GitHub Pages to deploy, then visit `https://junearness.github.io/` and hard-refresh with `Ctrl + Shift + R`.

## Update project cards

All project cards are defined near the top of `app.js` in the `projects` array. Each item has:
- `name`
- `category`
- `type`
- `desc`
- `image`
- optional `site` (only used when a live site is available)
- `repo`

The project list distinguishes live deployments from repository-only links. Do not add a live-site URL until it has been checked.

## Contact details

The contact button uses `sapdevelopmentsolutions@gmail.com`. Update the email and LinkedIn URL in `index.html` if those change.

## Profile README is separate

The `profile-readme/README.md` file is intended for the special profile repository:

`https://github.com/JuneArness/JuneArness`

It is **not** uploaded to `JuneArness.github.io`. Follow the package instructions in the top-level `PACKAGE-README.md`.

# JuneArness GitHub Refresh — Upload Package

This package contains two coordinated updates based on the connected `JuneArness` GitHub account.

## Package contents

```text
junearness-github-refresh/
├── site/
│   ├── index.html
│   ├── style.css
│   ├── app.js
│   └── README.md
└── profile-readme/
    └── README.md
```

## Part 1 — Portfolio website

Target repository:

`https://github.com/JuneArness/JuneArness.github.io`

Upload the contents of the `site` folder to the repository root. This refreshes:

`https://junearness.github.io/`

The new page is a static website and does not require a build system.

## Part 2 — GitHub profile README

Target repository:

`https://github.com/JuneArness/JuneArness`

Open the `profile-readme/README.md` file from this package. Copy its complete contents into the existing `README.md` in the `JuneArness/JuneArness` repository, replacing the old profile introduction.

The special profile README repository must remain public and retain the exact name `JuneArness` for GitHub to display it on the profile.

## Important notes

- This package does not make changes to GitHub automatically. You control when files are uploaded and committed.
- The portfolio references screenshots and the SAP logo from the existing public `sap-development-solutions-portfolio` repository.
- Existing files in the old `JuneArness.github.io` repository should be left in place during the first upload. The new page uses `index.html`, `style.css` and `app.js`.
- The project list includes live-site links only where a deployed URL was already documented. Repository-only links are labeled as code/project links.
- Review all project names and links before publishing, especially if any project status or URL has changed.

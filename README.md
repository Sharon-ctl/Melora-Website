# Melora website

The static website for [Melora](https://github.com/Sharon-ctl/Melora-Desk), a native Windows taskbar music player.

## Develop

Open `index.html` in a browser to preview the page. Download links use the `/api/latest-release` endpoint, so run the site through Vercel to preview the release lookup. The page itself uses plain HTML, CSS, and JavaScript and has no build step or third-party runtime dependencies.

## Publish

Import this repository into Vercel and deploy it with the **Other** framework preset, no build command, and `.` as the output directory. Vercel serves the static page and deploys `api/latest-release.js` as a serverless function. Connect the GitHub repository in Vercel to deploy future pushes automatically; this project does not use GitHub Pages or a GitHub Actions deploy workflow.

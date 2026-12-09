# Study Clock

A lightweight, responsive study timer and live local clock. It uses plain HTML, CSS, and JavaScript, with no build tools or dependencies. The site is also an installable Progressive Web App (PWA).

## Run it

Open `index.html` in a modern web browser. No installation or build step is needed for local use. PWA installation and offline caching are available when the site is served over HTTPS, including on GitHub Pages.

## Install on a phone

Visit the [Study Clock site](https://ayushverma-1017.github.io/study-clock/) in your phone's browser and install or add it to your home screen:

- **Android:** Open the site in Chrome, then choose **Install app** or **Add to Home screen** from the browser menu.
- **iPhone:** Open the site in Safari, tap **Share**, then choose **Add to Home Screen**.

The installed app opens without browser controls. Its clock and study timer work offline after the first successful visit. Study time is saved locally in each browser and is not synchronized between devices.

## Features

- Live local time, date, and time zone display
- Study session timer with pause, resume, and restart controls
- Session state saved in the browser's `localStorage`, so it survives reloads on the same device and browser
- Responsive layout for desktop and mobile screens

## Project files

- `index.html` — GitHub Pages home page and app structure
- `clock.css` — layout, colors, and responsive styles
- `clock.js` — live clock, timer controls, session persistence, and service worker registration
- `manifest.webmanifest` — install name, launch path, display mode, and app icons
- `sw.js` — caches the app shell for offline use
- `icons/` — app and browser icons
- `clock.html` — compatibility redirect to `index.html`

The saved session is stored under the `study-clock-session-v1` key in your browser. Clearing this site's browser data removes the saved session.

# Study Clock

A lightweight, responsive study timer and live local clock that runs directly in your browser. It uses plain HTML, CSS, and JavaScript, with no build tools or dependencies.

## Run it

Open `clock.html` in a modern web browser. No installation or server is required.

## Features

- Live local time, date, and time zone display
- Study session timer with pause, resume, and restart controls
- Session state saved in the browser's `localStorage`, so it survives reloads on the same device and browser
- Responsive layout for desktop and mobile screens

## Project files

- `clock.html` — page structure and links to the stylesheet and script
- `clock.css` — layout, colors, and responsive styles
- `clock.js` — live clock, timer controls, and session persistence

The saved session is stored under the `study-clock-session-v1` key in your browser. Clearing this site's browser data removes the saved session.

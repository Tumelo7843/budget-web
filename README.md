# Ledger Budget Tracker

A lightweight personal budget tracker built with plain HTML, CSS, and JavaScript. It uses South African rand (ZAR) and stores transactions in the current browser.

## Run locally

No package installation or build step is needed. Open `index.html` in a browser, or serve this folder with any static file server.

## Features

- Track income and expenses, with totals and an available balance.
- Search transactions and filter by income or expense.
- Delete individual transactions or clear the list.
- Save entries in browser `localStorage`, so they remain after a refresh in the same browser.
- Responsive layout with red and yellow styling and reduced-motion support.

## Data and privacy

Entries stay in the browser where they were created. They are not synced between browsers or devices. Clearing the browser's site data also removes saved entries.

## Project files

- `index.html` — page structure and form.
- `style.css` — layout, responsive styles, colors, and animations.
- `script.js` — transaction handling, totals, filtering, and local storage.

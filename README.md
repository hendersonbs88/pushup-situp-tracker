# Push Up Sit Up Tracker

A one page web app for iPhone that tracks a daily goal of 100 push ups and 100 sit ups. Logging is done by voice or by one tap buttons, so there is no typing.

Live app: https://hendersonbs88.github.io/pushup-situp-tracker/

## How to use it

1. Open the live link in Safari on the iPhone.
2. Tap Share, then Add to Home Screen.
3. Tap the mic and say a count, for example "25 push ups", "20 sit ups and 15 push ups", "25 each", or "undo".

The +5, +10, +20 and +25 buttons do the same thing without voice. If iOS blocks the mic, a text box appears and the keyboard mic works there.

## How it works

1. `index.html` is the whole app: layout, styles and script in one file. No build step and no dependencies.
2. `icon.png` is the home screen icon.
3. Voice uses the browser speech recognition built into Safari. Spoken replies use the browser speech voice and can be turned off at the bottom of the screen.
4. All data stays on the phone in browser storage. Nothing is sent to a server, and this repo holds no personal data.
5. The daily goal is the `GOAL` value near the top of the main script in `index.html`.

## Hosting

Served by GitHub Pages from the `main` branch root. Pushing a change to `main` updates the live app within a minute or two.

## Local copy

The working folder is `Desktop\Push-Up Sit-Up Tracker` on Brandon's PC (inside OneDrive).

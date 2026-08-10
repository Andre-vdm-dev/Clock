# Neon Digital Clock

A small digital clock built with plain HTML, CSS, and JavaScript. It displays the live time, current date, and provides a 12/24-hour format switch and a light/dark theme toggle.

## Features

- Live time display with hours, minutes, and seconds
- Current date under the main clock
- 12-hour format with AM/PM support by default
- Toggle for 12-hour and 24-hour display modes
- Light/dark visual mode switch
- Responsive styling for narrower screens
- Neon-style UI with glowing panels and text

## Project Structure

```text
index.html   # Page markup
style.css    # Layout and neon visual styling
script.js    # Clock update logic and UI behavior
README.md    # Project documentation
```

## Run Locally

1. Ensure the project files are in the same folder.
2. Open `index.html` in a modern web browser.

The page uses Bootstrap from a CDN for styling support, so an internet connection may be needed on first load.

## Notes

The clock refreshes once per second using `setInterval()`, reading the current time from the JavaScript `Date` object and updating the DOM directly.
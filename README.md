# AI Hair Studio Website

Premium multilingual website for a men's grooming studio in Hurghada, Egypt.

- Languages: English, German, Russian, Italian, Arabic (RTL)
- Stack: HTML, CSS and vanilla JavaScript (no frameworks, no backend)
- Booking: a 4-step request that opens WhatsApp with a ready message (the studio confirms there)

## Run locally
Open the folder in VS Code and use Live Server.

## Structure
- `index.html` the page
- `css/` styles, numbered by loading order
- `js/` i18n, render, gallery, booking, main
- `data/site-data.js` ALL business data (prices, hours, images, `devMode`)
- `data/translations.js` all texts in 5 languages
- `images/` brand, studio, gallery
- `docs/` photo shot list and content checklist

## Before going live
Set `mode: "live"` in `data/site-data.js` (modes: dev, demo, live), replace the stock photos with real ones (`status: "real"`), confirm every `confirmed` flag, and have each translation reviewed by a native speaker.

## Author
Reem Haggar
